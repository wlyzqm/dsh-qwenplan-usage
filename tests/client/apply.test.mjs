import assert from 'node:assert/strict';
import fs from 'node:fs';
import test from 'node:test';
import vm from 'node:vm';

function loadClient() {
  const code = fs.readFileSync(new URL('../../lib/client.js', import.meta.url), 'utf8');
  let factory;
  const styles = [];
  const document = {
    querySelector: () => null,
    getElementById: () => null,
    createElement: () => ({ dataset: {}, textContent: '', remove() {} }),
    head: { appendChild: (tag) => styles.push(tag) },
  };
  const sandbox = {
    console,
    document,
    window: { __ModuleLoader__: { load: (entry) => { factory = entry.factory; } } },
    navigator: { language: 'zh-CN' },
    fetch: async () => ({ ok: true, json: async () => ({}) }),
    setTimeout,
    clearTimeout,
    setInterval,
    clearInterval,
    URL,
    AbortSignal,
  };
  sandbox.globalThis = sandbox;
  vm.runInNewContext(code, sandbox);
  return { module: factory((name) => (name === 'react'
    ? { createElement() {}, useState: (value) => [value, () => {}], useEffect() {}, useRef: (value) => ({ current: value }), useCallback: (fn) => fn }
    : { createPortal() {} })), styles };
}

test('client activation registers the provider-card key card and page styles', () => {
  const { module: client } = loadClient();
  const slots = [];
  const ctx = {
    effect: (fn) => fn(),
    locale: { register: () => () => {}, bind: () => (key) => key },
    slots: {
      inject: (_name, callback) => callback(),
      register: (spec, component) => {
        slots.push([spec, component]);
        return () => {};
      },
    },
    remote: { settings: {}, credentials: {}, $on: () => () => {} },
    layout: {},
    get: () => undefined,
  };
  client.apply(ctx);
  assert.deepEqual([...client.inject], [
    'slots', 'locale', 'layout', 'remote', 'remote.settings', 'remote.credentials',
  ]);
  const card = slots.find(([spec]) => spec.name === 'settings.models.provider-card');
  assert.equal(card?.[0]?.key, 'qwenplan-usage');
  assert.equal(card?.[1]?.name, 'ProviderKeyCard');
  assert.equal(slots.filter(([spec]) => spec.name === 'settings.models.provider-card').length, 1);
});
