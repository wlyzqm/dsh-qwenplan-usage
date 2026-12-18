import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { createLlmModule } from '../../../lib/host/llm/module.js';

/**
 * A minimal Host context: the llm registrations the module needs, plus a
 * credentials stand-in holding the given references.
 */
function hostContext(values, registerDiscovery = () => {}) {
  const noop = () => {};
  const handle = Object.assign(() => {}, { replace: noop });
  const llm = {
    registerAdapter: () => handle,
    registerConfigurableProviders: () => handle,
    registerModelDiscovery: (_ns, discover) => { registerDiscovery(discover); return noop; },
  };
  const credentials = {
    async resolve(ref) {
      const value = values[ref];
      return value === undefined ? undefined : { value, source: 'stored' };
    },
    async set() {},
    async unset() {},
  };
  return {
    get(name) {
      if (name === 'llm') return llm;
      if (name === 'credentials') return credentials;
      return undefined;
    },
    on() {},
    effect(callback) {
      return callback();
    },
    settings: { configure() {} },
    inject(_names, callback) {
      callback(this);
    },
  };
}

/** Apply the module to a one-route configuration. */
function boot(values, profile = {}) {
  const module = createLlmModule({});
  module.apply(hostContext(values), { providers: { get: () => ({ 'qwenai-cloud-cn': profile }) } });
  return module;
}

describe('credential adoption', () => {
  it('uses the official host when its own key is present', async () => {
    const module = boot({ QWENCLOUD_TOKEN_PLAN_API_KEY: 'sk-sp-plan' });
    const profile = module.profiles().get('qwenai-cloud-cn');
    const credential = await module.resolveCredential('qwenai-cloud-cn', profile);
    assert.equal(credential.baseURL, 'https://token-plan.maas.qianwenaiapi.com/compatible-mode/v1');
    assert.equal(credential.apiKey, 'sk-sp-plan');
  });

  it('uses the Beijing host with the same key reference when that endpoint is selected', async () => {
    const module = boot({ QWENCLOUD_TOKEN_PLAN_API_KEY: 'sk-sp-plan' }, { tokenPlanEndpoint: 'bailian-cn' });
    const profile = module.profiles().get('qwenai-cloud-cn');
    const credential = await module.resolveCredential('qwenai-cloud-cn', profile);
    assert.equal(credential.baseURL, 'https://token-plan.cn-beijing.maas.aliyuncs.com/compatible-mode/v1');
    assert.equal(credential.apiKey, 'sk-sp-plan');
  });

  it('never adopts another host reference on its own', async () => {
    const module = boot({ QWEN_TOKEN_PLAN_CN_API_KEY: 'sk-sp-bailian' });
    const profile = module.profiles().get('qwenai-cloud-cn');
    await assert.rejects(
      module.resolveCredential('qwenai-cloud-cn', profile),
      (error) => error.code === 'MISSING_CREDENTIAL',
    );
  });

  it('prefers the profile reference over the Settings-derived reference', async () => {
    const module = boot({
      QWENCLOUD_TOKEN_PLAN_API_KEY: 'sk-sp-plan',
      QWENAI_CLOUD_CN_API_KEY: 'sk-sp-derived',
    });
    const profile = module.profiles().get('qwenai-cloud-cn');
    const credential = await module.resolveCredential('qwenai-cloud-cn', profile);
    assert.equal(credential.apiKey, 'sk-sp-plan');
    assert.equal(credential.ref, 'QWENCLOUD_TOKEN_PLAN_API_KEY');
  });

  it('refuses a non Token Plan key on the plan host instead of falling through', async () => {
    const module = boot({ QWENCLOUD_TOKEN_PLAN_API_KEY: 'sk-plain', QWEN_TOKEN_PLAN_CN_API_KEY: 'sk-sp-bailian' });
    const profile = module.profiles().get('qwenai-cloud-cn');
    await assert.rejects(
      module.resolveCredential('qwenai-cloud-cn', profile),
      (error) => error.code === 'INVALID_CREDENTIAL',
    );
  });

  it('names every reference it tried when nothing is configured', async () => {
    const module = boot({});
    const profile = module.profiles().get('qwenai-cloud-cn');
    await assert.rejects(
      module.resolveCredential('qwenai-cloud-cn', profile),
      (error) => error.code === 'MISSING_CREDENTIAL'
        && error.message.includes('QWENCLOUD_TOKEN_PLAN_API_KEY')
        && error.message.includes('QWENAI_CLOUD_CN_API_KEY'),
    );
  });
});
it('native discovery cannot send a stored key to a stale or unrelated endpoint', async () => {
  const requests = [];
  let nativeDiscover;
  const module = createLlmModule({ fetch: async (url, init) => {
    requests.push({ url, init });
    return Response.json({ data: [{ id: 'fixture-model' }] });
  } });
  module.apply(hostContext({ QWENCLOUD_TOKEN_PLAN_API_KEY: 'sk-sp-fixture' },
    (discover) => { nativeDiscover = discover; }),
    { providers: { get: () => ({ 'qwenai-cloud-cn': { tokenPlanEndpoint: 'official' } }) } });
  const provider = 'qwenai-cloud-cn';
  for (const baseURL of ['https://token-plan.cn-beijing.maas.aliyuncs.com/compatible-mode/v1', 'https://unrelated.invalid/v1']) {
    await assert.rejects(nativeDiscover({ provider, baseURL }), { code: 'MISSING_CREDENTIAL' });
  }
  assert.deepEqual(requests, []);
  const baseURL = 'https://token-plan.maas.qianwenaiapi.com/compatible-mode/v1';
  assert.deepEqual(await nativeDiscover({ provider, baseURL }), [{ id: 'fixture-model' }]);
  assert.equal(requests[0].url, `${baseURL}/models`);
  assert.equal(requests[0].init.headers.authorization, 'Bearer sk-sp-fixture');
  assert.equal(requests[0].init.redirect, 'error');
  module.handle.dispose();
});
