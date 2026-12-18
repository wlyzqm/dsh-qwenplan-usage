import assert from 'node:assert/strict';
import test from 'node:test';
import QwenModelNames from '../../lib/shared/qwen-model-names.js';

const { suggest, diff, resolve } = QwenModelNames;

const examples = [
  ['auto', 'Auto'],
  ['qwen4-max', 'Qwen4 Max'],
  ['qwen3.8-max', 'Qwen3.8 Max'],
  ['qwen3.8-flash', 'Qwen3.8 Flash'],
  ['qwen3.7-plus', 'Qwen3.7 Plus'],
  ['qwen3.7-max', 'Qwen3.7 Max'],
  ['qwen3.6-flash', 'Qwen3.6 Flash'],
  ['deepseek-v4.1-flash-1214', 'DeepSeek-V4.1-Flash', '1214'],
  ['deepseek-v4.1-flash-1017', 'DeepSeek-V4.1-Flash', '1017'],
  ['deepseek-v4.1-flash', 'DeepSeek-V4.1-Flash'],
  ['deepseek-v4-pro-0813', 'DeepSeek-V4-Pro', '0813'],
  ['deepseek-v4-pro', 'DeepSeek-V4-Pro'],
  ['deepseek-v4-flash-0731', 'DeepSeek-V4-Flash', '0731'],
  ['glm-5.4', 'GLM-5.4'],
  ['glm-5.3', 'GLM-5.3'],
  ['glm-5.2', 'GLM-5.2'],
  ['glm-5.6-flash', 'GLM-5.6-Flash'],
  ['glm-5.6-flash-1214', 'GLM-5.6-Flash', '1214'],
  ['qwen5.12-nano-0731', 'Qwen5.12 Nano', '0731'],
  ['deepseek-v5.2-flash-2026-12-14', 'DeepSeek-V5.2-Flash', '2026-12-14'],
  ['deepseek-r2-pro-20261214', 'DeepSeek-R2-Pro', '20261214'],
  ['glm-5.4-0231', 'GLM-5.4-0231'],
  ['unclassified', ''],
  ['', ''],
  ['not_a_known_schema', ''],
  ['nova-5.6-flash', 'Nova-5.6-Flash'],
];

test('recommended names preserve versions and fall back to blank', () => {
  for (const [id, name, version = ''] of examples) {
    assert.deepEqual(suggest(id), { name, version }, id);
  }
});

test('manual overrides store only fields that differ from the recommendation', () => {
  const model = 'deepseek-v4.1-flash-1214';
  assert.deepEqual(resolve(model, diff(model, '常用模型', '0731')), { id: model, name: '常用模型', version: '0731' });
  assert.equal(resolve(model, { displayVersion: '' }).version, '');
  assert.deepEqual(diff(model, 'DeepSeek-V4.1-Flash', '1214'), {});
});

test('custom brand rules are matched by longest prefix and ignore case', () => {
  const custom = [{ prefix: 'nova', label: 'Nova AI', style: 'space' }];
  assert.deepEqual(suggest('nova-5.6-flash-0731', custom), { name: 'Nova AI 5.6 Flash', version: '0731' });
  assert.equal(suggest('novax-5.6-flash', custom).name, 'Novax-5.6-Flash');
  assert.equal(suggest('nova-pro', custom).name, 'Nova AI Pro');
  assert.equal(resolve('nova-5.6-flash-0731', { displayName: '我的模型' }, custom).name, '我的模型');
});
