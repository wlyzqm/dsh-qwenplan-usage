import assert from 'node:assert/strict';
import test from 'node:test';
import { resolveProfiles } from '../../../lib/host/llm/config.js';
import {
  DEFAULT_BASE_URL, OFFICIAL_BASE_URL, BAILIAN_CN_BASE_URL, BAILIAN_INTL_BASE_URL,
} from '../../../lib/host/llm/constants.js';

const resolve = (config) => resolveProfiles({ 'qwenai-cloud-cn': config }).get('qwenai-cloud-cn');

test('both explicit Token Plan choices keep all credential candidates on the selected host', () => {
  for (const [tokenPlanEndpoint, target] of [['split', DEFAULT_BASE_URL], ['official', OFFICIAL_BASE_URL]]) {
    const profile = resolve({ tokenPlanEndpoint });
    assert.equal(profile.baseURL, target);
    assert.equal(profile.endpointManaged, true);
    assert.ok(profile.sources.length > 0);
    for (const item of profile.sources) {
      assert.equal(item.baseURL, target);
      assert.equal(item.requiresTokenPlanKey, true);
    }
  }
});

test('legacy automatic and explicitly custom endpoints never repurpose a Bailian credential', () => {
  const legacy = resolve({});
  assert.ok(legacy.sources.some(({ baseURL }) => baseURL === BAILIAN_CN_BASE_URL));
  assert.ok(legacy.sources.some(({ baseURL }) => baseURL === BAILIAN_INTL_BASE_URL));
  const custom = resolve({ tokenPlanEndpoint: 'official', baseURL: BAILIAN_CN_BASE_URL, apiKeyEnv: 'BAILIAN_API_KEY' });
  assert.equal(custom.endpointManaged, false);
  assert.deepEqual(custom.sources, [{ baseURL: BAILIAN_CN_BASE_URL, apiKeyEnv: 'BAILIAN_API_KEY', requiresTokenPlanKey: false }]);
  const pinned = resolve({ tokenPlanEndpoint: 'official', baseURL: DEFAULT_BASE_URL });
  assert.equal(pinned.baseURL, OFFICIAL_BASE_URL);
  assert.equal(pinned.sources[0].requiresTokenPlanKey, true);
});
