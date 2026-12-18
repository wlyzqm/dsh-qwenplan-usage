import assert from 'node:assert/strict';
import test from 'node:test';
import { parseLimits } from '../../src/client/provider.js';

test('capacity drafts round-trip numeric values and clear blank overrides', () => {
  assert.deepEqual(parseLimits({
    'glm-5.4': { contextWindow: '64000', maxTokens: '' },
    other: { contextWindow: '', maxTokens: '' },
    unchanged: { maxTokens: 4096 },
  }), { 'glm-5.4': { contextWindow: 64000 }, unchanged: { maxTokens: 4096 } });
  for (const n of [0, -1, 2.5, 'invalid', Number.MAX_SAFE_INTEGER + 1]) {
    assert.throws(() => parseLimits({ model: { contextWindow: n } }), RangeError);
  }
  assert.throws(() => parseLimits({ model: { contextWindow: 1024, maxTokens: 2048 } }), RangeError);
});
