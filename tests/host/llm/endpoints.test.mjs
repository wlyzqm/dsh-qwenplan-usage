import assert from 'node:assert/strict';
import test from 'node:test';
import { resolveProfiles } from '../../../lib/host/llm/config.js';
import {
  BAILIAN_CN_BASE_URL,
  DEFAULT_API_KEY_ENV,
  DERIVED_API_KEY_ENV,
  OFFICIAL_BASE_URL,
} from '../../../lib/host/llm/constants.js';
import {
  DEFAULT_ENDPOINT_ID,
  endpointById,
  endpointByBaseURL,
  isTokenPlanEndpoint,
  LEGACY_SPLIT_BASE_URL,
  TOKEN_PLAN_ENDPOINT_IDS,
  TOKEN_PLAN_ENDPOINTS,
} from '../../../lib/host/llm/endpoints.js';

const resolve = (config) => resolveProfiles({ 'qwenai-cloud-cn': config }).get('qwenai-cloud-cn');

test('built-in endpoints are the official host and Beijing, both using the same key reference', () => {
  assert.deepEqual(TOKEN_PLAN_ENDPOINT_IDS, ['official', 'bailian-cn']);
  assert.equal(DEFAULT_ENDPOINT_ID, 'official');
  assert.equal(endpointById('official').baseURL, OFFICIAL_BASE_URL);
  assert.equal(endpointById('bailian-cn').baseURL, BAILIAN_CN_BASE_URL);
  for (const endpoint of TOKEN_PLAN_ENDPOINTS) {
    assert.equal(endpoint.defaultApiKeyEnv, DEFAULT_API_KEY_ENV);
    assert.equal(endpoint.requiresTokenPlanKey, true);
  }
  assert.equal(isTokenPlanEndpoint(OFFICIAL_BASE_URL), true);
  assert.equal(isTokenPlanEndpoint(BAILIAN_CN_BASE_URL), true);
  assert.equal(isTokenPlanEndpoint(LEGACY_SPLIT_BASE_URL), false);
  assert.equal(isTokenPlanEndpoint('https://token-plan.maas.qwencloudapi.com/compatible-mode/v1'), false);
});

test('an empty profile resolves the official host with the shared key reference', () => {
  const profile = resolve({});
  assert.equal(profile.tokenPlanEndpoint, 'official');
  assert.equal(profile.baseURL, OFFICIAL_BASE_URL);
  assert.equal(profile.apiKeyEnv, DEFAULT_API_KEY_ENV);
  assert.equal(profile.endpointManaged, true);
  assert.equal(profile.endpointExplicit, false);
  assert.equal(profile.endpointCustom, false);
  assert.deepEqual(
    profile.sources.map((source) => [source.apiKeyEnv, source.baseURL, source.requiresTokenPlanKey]),
    [
      [DEFAULT_API_KEY_ENV, OFFICIAL_BASE_URL, true],
      [DERIVED_API_KEY_ENV, OFFICIAL_BASE_URL, true],
    ],
  );
});

test('selecting the Beijing endpoint pins every credential candidate to Beijing', () => {
  const profile = resolve({ tokenPlanEndpoint: 'bailian-cn' });
  assert.equal(profile.tokenPlanEndpoint, 'bailian-cn');
  assert.equal(profile.baseURL, BAILIAN_CN_BASE_URL);
  assert.equal(profile.apiKeyEnv, DEFAULT_API_KEY_ENV);
  assert.equal(profile.endpointManaged, true);
  assert.equal(profile.endpointExplicit, true);
  for (const source of profile.sources) {
    assert.equal(source.baseURL, BAILIAN_CN_BASE_URL);
    assert.equal(source.requiresTokenPlanKey, true);
  }
});

test('a legacy native baseURL selects its built-in endpoint card', () => {
  const profile = resolve({ baseURL: BAILIAN_CN_BASE_URL });
  assert.equal(profile.tokenPlanEndpoint, 'bailian-cn');
  assert.equal(profile.baseURL, BAILIAN_CN_BASE_URL);
  assert.equal(profile.endpointManaged, true);
  assert.equal(profile.endpointExplicit, true);
  assert.equal(profile.endpointCustom, false);
  assert.equal(endpointByBaseURL(BAILIAN_CN_BASE_URL).id, 'bailian-cn');
});

test('a saved custom endpoint card is selectable and uses its own URL', () => {
  const profile = resolve({
    tokenPlanEndpoint: 'mirror-1',
    customEndpoints: [{ id: 'mirror-1', name: 'Mirror', baseURL: 'https://mirror.example/v1/', apiKeyEnv: 'MIRROR_KEY' }],
  });
  assert.equal(profile.tokenPlanEndpoint, 'mirror-1');
  assert.equal(profile.baseURL, 'https://mirror.example/v1');
  assert.equal(profile.endpointCustom, true);
  assert.equal(profile.endpointManaged, true);
  assert.equal(profile.endpointLegacy, false);
  assert.equal(profile.apiKeyEnv, 'MIRROR_KEY');
  assert.equal(profile.sources[0].requiresTokenPlanKey, false);
  assert.equal(profile.customEndpoints[0].name, 'Mirror');
});

test('a legacy custom baseURL stays pinned and is never overridden by an endpoint id', () => {
  const profile = resolve({
    tokenPlanEndpoint: 'official',
    baseURL: 'https://legacy.example/v1',
    apiKeyEnv: 'LEGACY_KEY',
  });
  assert.equal(profile.baseURL, 'https://legacy.example/v1');
  assert.equal(profile.endpointManaged, false);
  assert.equal(profile.endpointCustom, true);
  assert.equal(profile.endpointLegacy, true);
  assert.deepEqual(profile.sources.map((source) => [source.apiKeyEnv, source.baseURL]), [
    ['LEGACY_KEY', 'https://legacy.example/v1'],
    [DERIVED_API_KEY_ENV, 'https://legacy.example/v1'],
  ]);
});

test('a legacy split endpoint id resolves its old host without joining the card list', () => {
  const profile = resolve({ tokenPlanEndpoint: 'split' });
  assert.equal(profile.tokenPlanEndpoint, 'split');
  assert.equal(profile.baseURL, LEGACY_SPLIT_BASE_URL);
  assert.equal(profile.endpointLegacy, true);
  assert.equal(profile.endpointCustom, false);
  assert.equal(profile.endpointManaged, true);
});

test('explicit credential sources pin a route and keep declared hosts', () => {
  const profile = resolve({
    credentialSources: [{ apiKeyEnv: 'CUSTOM_KEY', baseURL: 'https://source.example/v1/' }],
  });
  assert.equal(profile.endpointManaged, false);
  assert.equal(profile.endpointExplicit, true);
  assert.equal(profile.baseURL, 'https://source.example/v1');
  assert.deepEqual(profile.sources, [{
    apiKeyEnv: 'CUSTOM_KEY',
    baseURL: 'https://source.example/v1',
    requiresTokenPlanKey: false,
  }]);
});

test('unknown endpoint ids and invalid custom endpoint cards are rejected', () => {
  assert.throws(() => resolve({ tokenPlanEndpoint: 'missing' }), /unknown tokenPlanEndpoint "missing"/);
  assert.throws(
    () => resolve({ customEndpoints: [{ id: 'official', baseURL: 'https://mirror.example/v1' }] }),
    /collides with a built-in endpoint/,
  );
  assert.throws(
    () => resolve({ customEndpoints: [
      { id: 'a', baseURL: 'https://mirror.example/v1' },
      { id: 'a', baseURL: 'https://mirror2.example/v1' },
    ] }),
    /duplicate endpoint id/,
  );
  assert.throws(
    () => resolve({ customEndpoints: [{ id: 'a', baseURL: OFFICIAL_BASE_URL }] }),
    /duplicates a built-in endpoint/,
  );
  assert.throws(
    () => resolve({ customEndpoints: [{ id: 'a', baseURL: 'not-a-url' }] }),
    /absolute HTTP\(S\) URL/,
  );
});
