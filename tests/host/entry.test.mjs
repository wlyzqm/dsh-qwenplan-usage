import test from 'node:test';
import assert from 'node:assert/strict';
import { apply, Config } from '../../lib/index.js';

test('Config resolves usage defaults and provider settings together', () => {
  const config = Config({ authUrl: 'http://127.0.0.1:1' });
  assert.equal(config.authUrl, 'http://127.0.0.1:1');
  assert.equal(config.pollMs, 15_000);
  assert.equal(config.webSearch.get().model, 'qwen3.8-flash');
  assert.deepEqual(config.providers.get(), {});
});

test('apply wires the provider module, settings namespace, and same-origin routes', () => {
  const routes = new Map();
  const registrations = [];
  const settingsCalls = [];
  const disposers = [];
  const handle = Object.assign(() => {}, { replace() {} });
  const llm = {
    registerAdapter(names) {
      registrations.push(['adapter', names]);
      return handle;
    },
    registerConfigurableProviders(entries) {
      registrations.push(['directory', entries]);
      return handle;
    },
    registerModelDiscovery(ns) {
      registrations.push(['discovery', ns]);
      return () => {};
    },
  };
  const web = {
    registerSearchProvider(provider) {
      registrations.push(['search', provider.id]);
      return () => {};
    },
  };
  const settings = {
    configure(options, fiber) {
      settingsCalls.push([options, fiber]);
    },
    describe: () => [{ ns: 'qwenplan-usage', revision: 1 }],
    async mutate() {},
  };
  const ctx = {
    logger: { info() {}, warn() {}, debug() {} },
    fiber: { entry: { options: { id: 'qwenplan-usage' } } },
    get(name) {
      return { settings, llm, web, agents: { currentInitiator: () => undefined } }[name];
    },
    inject(names, callback) {
      const services = { settings, llm, web };
      if (names.every((name) => services[name] !== undefined)) callback(ctx);
    },
    effect(fn) {
      const dispose = fn();
      if (typeof dispose === 'function') disposers.push(dispose);
      return dispose;
    },
    on() {},
    webServer: {
      register(route) {
        routes.set(route.path, route.handler);
        return () => routes.delete(route.path);
      },
    },
    credentials: {
      async readRecord() {
        return undefined;
      },
      async modifyRecord() {},
    },
    settings,
    llm,
    web,
    agents: { currentInitiator: () => undefined },
  };

  apply(ctx, {
    providers: { 'qwenai-cloud-cn': { tokenPlanEndpoint: 'official' } },
  });

  assert.deepEqual([...routes.keys()].sort(), [
    '/qwenplan-usage/cancel',
    '/qwenplan-usage/connect',
    '/qwenplan-usage/provider/endpoint-test',
    '/qwenplan-usage/provider/models',
    '/qwenplan-usage/provider/review-check',
    '/qwenplan-usage/provider/settings',
    '/qwenplan-usage/sign-out',
    '/qwenplan-usage/status',
  ]);
  assert.equal(settingsCalls.length, 1);
  assert.deepEqual(settingsCalls[0][0], { auto: false });
  assert.deepEqual(registrations.find(([kind]) => kind === 'adapter'), ['adapter', ['qwenai-cloud-cn']]);
  assert.deepEqual(registrations.find(([kind]) => kind === 'discovery'), ['discovery', 'qwenplan-usage']);
  assert.deepEqual(registrations.find(([kind]) => kind === 'search'), ['search', 'qwenai-cloud-cn']);
  const directory = registrations.find(([kind]) => kind === 'directory')[1];
  assert.equal(directory.length, 1);
  assert.equal(directory[0].provider, 'qwenai-cloud-cn');
  assert.equal(directory[0].settingsNs, 'qwenplan-usage');
  assert.equal(directory[0].defaultBaseURL, 'https://token-plan.maas.qianwenaiapi.com/compatible-mode/v1');

  for (const dispose of disposers.reverse()) dispose();
  assert.equal(routes.size, 0);
});
