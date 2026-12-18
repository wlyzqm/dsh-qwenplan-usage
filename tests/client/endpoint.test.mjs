import assert from 'node:assert/strict';
import test from 'node:test';
import { canSaveEndpoint, validateEndpointURL } from '../../src/client/provider.js';

test('canSaveEndpoint requires a managed, changed endpoint draft', () => {
  const base = { configured: true, endpoint: 'official', endpointManaged: true };
  assert.equal(canSaveEndpoint(null, 'official'), false);
  assert.equal(canSaveEndpoint(base, ''), false);
  assert.equal(canSaveEndpoint(base, 'official'), false);
  assert.equal(canSaveEndpoint(base, 'bailian-cn'), true);
  assert.equal(canSaveEndpoint({ ...base, endpointManaged: false }, 'bailian-cn'), false);
  assert.equal(canSaveEndpoint({ configured: false, endpoint: null, endpointManaged: true }, 'official'), true);
});

test('validateEndpointURL accepts only absolute HTTP(S) endpoints', () => {
  assert.equal(validateEndpointURL('https://token-plan.maas.qianwenaiapi.com/compatible-mode/v1/'), 'https://token-plan.maas.qianwenaiapi.com/compatible-mode/v1');
  assert.equal(validateEndpointURL(' http://127.0.0.1:8080/v1 '), 'http://127.0.0.1:8080/v1');
  assert.equal(validateEndpointURL('ftp://example.test/v1'), null);
  assert.equal(validateEndpointURL('not-a-url'), null);
  assert.equal(validateEndpointURL(''), null);
});
