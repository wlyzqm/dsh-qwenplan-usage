import assert from 'node:assert/strict';
import test from 'node:test';
import { canSaveEndpoint } from '../../src/client/provider.js';

test('canSaveEndpoint requires a managed, changed endpoint draft', () => {
  const base = { configured: true, endpoint: 'official', endpointManaged: true };
  assert.equal(canSaveEndpoint(null, 'official'), false);
  assert.equal(canSaveEndpoint(base, ''), false);
  assert.equal(canSaveEndpoint(base, 'official'), false);
  assert.equal(canSaveEndpoint(base, 'bailian-cn'), true);
  assert.equal(canSaveEndpoint({ ...base, endpointManaged: false }, 'bailian-cn'), false);
  assert.equal(canSaveEndpoint({ configured: false, endpoint: null, endpointManaged: true }, 'official'), true);
});
