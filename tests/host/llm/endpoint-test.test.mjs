import assert from 'node:assert/strict';
import test from 'node:test';
import { createLlmModule } from '../../../lib/host/llm/module.js';

/** Minimal Host context for exercising the endpoint latency probe. */
function hostContext(values) {
  const noop = () => {};
  const handle = Object.assign(() => {}, { replace: noop });
  const llm = {
    registerAdapter: () => handle,
    registerConfigurableProviders: () => handle,
    registerModelDiscovery: () => noop,
  };
  const credentials = {
    async resolve(ref) {
      const value = values[ref];
      return value === undefined ? undefined : { value, source: 'stored' };
    },
  };
  return {
    get(name) {
      if (name === 'llm') return llm;
      if (name === 'credentials') return credentials;
      return undefined;
    },
    on() {},
    effect(callback) { return callback(); },
    inject(_names, callback) { callback(this); },
  };
}

function boot(fetchImpl, values = { QWENCLOUD_TOKEN_PLAN_API_KEY: 'sk-sp-test' }) {
  const module = createLlmModule({ fetch: fetchImpl });
  module.apply(hostContext(values), { providers: { get: () => ({ 'qwenai-cloud-cn': {} }) } });
  return module;
}

test('testEndpoint measures the selected endpoint with the shared key reference', async () => {
  const requests = [];
  const module = boot(async (url, init) => {
    requests.push({ url, init });
    return Response.json({ data: [] });
  });
  const result = await module.testEndpoint({
    baseURL: 'https://token-plan.cn-beijing.maas.aliyuncs.com/compatible-mode/v1/',
    apiKeyEnv: 'QWENCLOUD_TOKEN_PLAN_API_KEY',
  });
  assert.equal(result.ok, true);
  assert.equal(result.status, 200);
  assert.ok(result.latencyMs >= 0);
  assert.equal(requests[0].url, 'https://token-plan.cn-beijing.maas.aliyuncs.com/compatible-mode/v1/models');
  assert.equal(requests[0].init.redirect, 'error');
  assert.equal(requests[0].init.headers.authorization, 'Bearer sk-sp-test');
});

test('testEndpoint reports an HTTP failure with its latency', async () => {
  const module = boot(async () => new Response('denied', { status: 401 }));
  const result = await module.testEndpoint({ baseURL: 'https://token-plan.maas.qianwenaiapi.com/compatible-mode/v1' });
  assert.equal(result.ok, false);
  assert.equal(result.status, 401);
  assert.equal(result.error, 'HTTP 401');
  assert.ok(result.latencyMs >= 0);
});

test('testEndpoint reports network and timeout failures', async () => {
  const unreachable = boot(async () => { throw new Error('ECONNREFUSED'); });
  assert.deepEqual(
    { ...(await unreachable.testEndpoint({ baseURL: 'https://example.test/v1' })), latencyMs: 0 },
    { ok: false, latencyMs: 0, error: 'ECONNREFUSED' },
  );
  const timeout = boot(async () => { const error = new Error('timed out'); error.name = 'TimeoutError'; throw error; });
  const result = await timeout.testEndpoint({ baseURL: 'https://example.test/v1' });
  assert.equal(result.ok, false);
  assert.equal(result.error, 'timeout');
});

test('testEndpoint still probes without a stored credential', async () => {
  let authorization;
  const module = boot(async (_url, init) => {
    authorization = init.headers.authorization;
    return Response.json({ data: [] });
  }, {});
  await module.testEndpoint({ baseURL: 'https://example.test/v1' });
  assert.equal(authorization, undefined);
});
