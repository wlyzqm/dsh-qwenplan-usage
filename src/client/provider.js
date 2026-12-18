/**
 * Provider UI of dsh-qwenplan-usage.
 *
 * Adds the endpoint selector and model picker to the sidebar usage page's
 * settings tab, plus the composer model-selector styling. The picker lists
 * the route's full offer in a scrolling grid with per-model Auto review
 * checks, a forced listing refresh, and the save that writes `visibleModels`.
 */

const PACKAGE = 'dsh-qwenplan-usage';
/** Settings namespace this plugin exposes; also the provider-card slot key. */
const NS = 'qwenplan-usage';
const LOCALE = 'dsh-qwenplan-provider';
/** Provider route id. */
const ROUTE = 'qwenai-cloud-cn';

const DICT = {
  zh: {
    endpoint: '模型端点',
    'endpoint.official': '官方域名',
    'endpoint.officialHint': '千问 AI 平台官方 Token Plan 端点。',
    'endpoint.bailian': '北京',
    'endpoint.bailianHint': '阿里云百炼北京 Token Plan 端点，使用同一个密钥。',
    'endpoint.split': '旧分流域名',
    'endpoint.splitHint': '旧版分流域名端点，仅保留给现有配置。',
    endpointCustom: '自定义端点',
    endpointCustomHint: '手动添加的兼容端点。',
    endpointHint: '模型请求使用的端点；额度和设备授权不受影响，密钥仍由 DSH 凭证管理。',
    endpointPinned: '当前端点由高级配置固定，无法在这里切换。',
    endpointFailed: '读取端点设置失败',
    endpointRetry: '重试',
    endpointSelect: '选择此端点',
    endpointTesting: '测速中…',
    endpointTest: '测速',
    endpointTestFail: '不可达：{{error}}',
    endpointAdd: '添加自定义端点',
    endpointName: '名称',
    endpointNamePlaceholder: '例如：公司中转',
    endpointURL: '端点地址',
    endpointURLPlaceholder: 'https://…/compatible-mode/v1',
    endpointAddConfirm: '添加并选用',
    endpointCancel: '取消',
    endpointRemove: '移除',
    endpointInvalidURL: '请输入 http:// 或 https:// 开头的端点地址',
    endpointSave: '保存端点',
    endpointLoading: '读取端点设置中…',
    'key.title': 'API 密钥',
    'key.description': '填写千问 Token Plan 的 sk-sp- 密钥；保存在 DSH 凭证库中，用于模型请求。',
    'key.label': 'Token Plan API Key',
    'key.placeholder': 'sk-sp-…',
    'key.configured': '已配置',
    'key.missing': '未配置',
    'key.loading': '读取中…',
    'key.save': '保存密钥',
    'key.saving': '保存中…',
    'key.saved': '密钥已保存',
    'key.failed': '保存密钥失败',
    'key.empty': '请输入 API 密钥',
    'key.unavailable': '当前宿主不支持凭证读写',
    'key.hint': '端点与模型选择请在侧边栏「千问 Token Plan → 设置」中修改。',
    unconfigured: '尚未配置供应商。请先保存一个模型端点。',
    title: '对话里可选的模型',
    summaryPrefix: '已选',
    hint: '只会把勾选的模型放进对话选择器。',
    selectAll: '全选',
    clearAll: '清空',
    collapse: '收起',
    expand: '展开',
    refresh: '刷新列表',
    refreshBusy: '刷新中…',
    testPicked: '检测已选',
    testingPrefix: '检测中',
    save: '保存',
    saving: '保存中…',
    saved: '已保存',
    savedEndpoint: '端点已保存',
    addedEndpoint: '端点已添加',
    removedEndpoint: '端点已移除',
    failed: '保存失败',
    loadFailed: '读取模型列表失败',
    loadingModels: '读取模型列表中…',
    loadFailedHint: '请确认插件宿主已重载，且模型端点可以访问。',
    empty: '端点没有返回可选的对话模型。',
    check: '检测',
    checking: '检测中…',
    pass: '审查通过',
    fail: '未通过',
    idle: '未检测',
    badgeOk: '可自动审查',
    badgeWarn: '未适配自动审查',
    refreshedPrefix: '已刷新，共',
  },
  en: {
    endpoint: 'Model endpoint',
    'endpoint.official': 'Official domain',
    'endpoint.officialHint': 'The official Qwen AI Platform Token Plan endpoint.',
    'endpoint.bailian': 'Beijing',
    'endpoint.bailianHint': 'Alibaba Cloud Bailian Beijing Token Plan endpoint, using the same key.',
    'endpoint.split': 'Legacy split domain',
    'endpoint.splitHint': 'Retired split-domain endpoint kept for existing configurations.',
    endpointCustom: 'Custom endpoint',
    endpointCustomHint: 'A manually added compatible endpoint.',
    endpointHint: 'Endpoint used for model requests; quota and authorization are unchanged. DSH manages the key.',
    endpointPinned: 'This profile pins its endpoint with advanced configuration; it cannot be changed here.',
    endpointFailed: 'Could not read endpoint settings',
    endpointRetry: 'Retry',
    endpointSelect: 'Select endpoint',
    endpointTesting: 'Testing…',
    endpointTest: 'Test latency',
    endpointTestFail: 'Unreachable: {{error}}',
    endpointAdd: 'Add custom endpoint',
    endpointName: 'Name',
    endpointNamePlaceholder: 'e.g. Company mirror',
    endpointURL: 'Endpoint URL',
    endpointURLPlaceholder: 'https://…/compatible-mode/v1',
    endpointAddConfirm: 'Add and use',
    endpointCancel: 'Cancel',
    endpointRemove: 'Remove',
    endpointInvalidURL: 'Enter an endpoint URL starting with http:// or https://',
    endpointSave: 'Save endpoint',
    endpointLoading: 'Reading endpoint settings…',
    'key.title': 'API key',
    'key.description': 'Enter the Qwen Token Plan sk-sp- key; it is stored in the DSH credential store for model requests.',
    'key.label': 'Token Plan API key',
    'key.placeholder': 'sk-sp-…',
    'key.configured': 'Configured',
    'key.missing': 'Not configured',
    'key.loading': 'Reading…',
    'key.save': 'Save key',
    'key.saving': 'Saving…',
    'key.saved': 'Key saved',
    'key.failed': 'Could not save key',
    'key.empty': 'Enter an API key',
    'key.unavailable': 'Credentials are unavailable on this host',
    'key.hint': 'Endpoint and model selection live in the sidebar under Qwen Token Plan → Settings.',
    unconfigured: 'The provider is not configured. Save a model endpoint first.',
    title: 'Models offered in chat',
    summaryPrefix: 'picked',
    hint: 'Only checked models appear in the chat selector.',
    selectAll: 'Select all',
    clearAll: 'Clear',
    collapse: 'Collapse',
    expand: 'Expand',
    refresh: 'Refresh list',
    refreshBusy: 'Refreshing…',
    testPicked: 'Check picked',
    testingPrefix: 'Checking',
    save: 'Save',
    saving: 'Saving…',
    saved: 'Saved',
    savedEndpoint: 'Endpoint saved',
    addedEndpoint: 'Endpoint added',
    removedEndpoint: 'Endpoint removed',
    failed: 'Save failed',
    loadFailed: 'Could not load the model list',
    loadingModels: 'Loading model list…',
    loadFailedHint: 'Check that the plugin host was reloaded and the model endpoint is reachable.',
    empty: 'This endpoint returned no chat models.',
    check: 'Check',
    checking: 'Checking…',
    pass: 'review passes',
    fail: 'fails',
    idle: 'not checked',
    badgeOk: 'auto-review ready',
    badgeWarn: 'auto-review unverified',
    refreshedPrefix: 'Refreshed:',
  },
};

/**
 * Accent tint for the composer model selector when a QwenPlan model is active.
 * Derived from #272ef8 at low mix ratios so the chip fits the neutral surfaces;
 * the badge keeps its own readable pill on the tinted background.
 */
const SELECTOR_CSS = `
/* QwenPlan capsule: usage ring + version tag + model + effort share one
   #272ef8-derived surface. Hover changes only outline/text/chevron colors. */
[data-composer-card] div:has(> [data-slot="conversation.input.right"]):has(> [data-slot="conversation.input.model"] [data-provider-id="qwenai-cloud-cn"]) {
  --qwen-plan-capsule-bg: #eeeeff;
  --qwen-plan-capsule-border: #d4d5fe;
  --qwen-plan-capsule-border-hover: #b9bcff;
  --qwen-plan-capsule-border-active: #a3a7ff;
  --qwen-plan-badge-bg: #ffffff;
  --qwen-plan-badge-fg: #3339d5;
  --qwen-plan-text: #282a41;
  --qwen-plan-text-hover: #1a1c31;
  --qwen-plan-muted: #656582;
  --qwen-plan-muted-hover: #585b78;
  --qwen-plan-chevron: #777996;
  --qwen-plan-chevron-hover: #5c60cf;
  box-sizing: border-box;
  height: 30px;
  min-width: 0;
  max-width: 100%;
  padding: 0 10px 0 6px;
  gap: 3px;
  border-radius: 999px;
  background: var(--qwen-plan-capsule-bg);
  box-shadow: inset 0 0 0 1px var(--qwen-plan-capsule-border);
  transition: box-shadow 150ms ease-out;
}
[data-composer-card] div:has(> [data-slot="conversation.input.right"]):has(> [data-slot="conversation.input.model"] [data-provider-id="qwenai-cloud-cn"]):hover {
  --qwen-plan-capsule-border: var(--qwen-plan-capsule-border-hover);
  --qwen-plan-text: var(--qwen-plan-text-hover);
  --qwen-plan-muted: var(--qwen-plan-muted-hover);
  --qwen-plan-chevron: var(--qwen-plan-chevron-hover);
}
[data-composer-card] div:has(> [data-slot="conversation.input.right"]):has(> [data-slot="conversation.input.model"] [data-provider-id="qwenai-cloud-cn"]):has(> [data-slot="conversation.input.model"] button[aria-haspopup="menu"]:active:not(:disabled)) {
  --qwen-plan-capsule-border: var(--qwen-plan-capsule-border-active);
}
[data-composer-card] div:has(> [data-slot="conversation.input.right"]):has(> [data-slot="conversation.input.model"] [data-provider-id="qwenai-cloud-cn"]) > [data-slot="conversation.input.model"] button[aria-haspopup="menu"] {
  display: flex;
  align-items: center;
  gap: 4px;
  box-sizing: border-box;
  height: 30px;
  min-width: 0;
  max-width: min(360px, 100%);
  padding: 0;
  border: none;
  border-radius: 999px;
  background: transparent;
  color: var(--qwen-plan-text);
  font-size: 13px;
  font-weight: 500;
  line-height: 1.2;
  white-space: nowrap;
  transition: color 150ms ease-out;
}
[data-composer-card] div:has(> [data-slot="conversation.input.right"]):has(> [data-slot="conversation.input.model"] [data-provider-id="qwenai-cloud-cn"]) > [data-slot="conversation.input.model"] button[aria-haspopup="menu"]:hover:not(:disabled),
[data-composer-card] div:has(> [data-slot="conversation.input.right"]):has(> [data-slot="conversation.input.model"] [data-provider-id="qwenai-cloud-cn"]) > [data-slot="conversation.input.model"] button[aria-haspopup="menu"]:active:not(:disabled),
[data-composer-card] div:has(> [data-slot="conversation.input.right"]):has(> [data-slot="conversation.input.model"] [data-provider-id="qwenai-cloud-cn"]) > [data-slot="conversation.input.model"] button[aria-haspopup="menu"][aria-expanded="true"] {
  background: transparent;
}
[data-composer-card] div:has(> [data-slot="conversation.input.right"]):has(> [data-slot="conversation.input.model"] [data-provider-id="qwenai-cloud-cn"]) > [data-slot="conversation.input.model"] button[aria-haspopup="menu"] > span:first-of-type {
  /* The trailing group may wrap as a unit. Keep the label until the
     Qwen capsule itself has too little room, not merely because the
     leading tools cannot fit beside it. */
  display: var(--qwen-plan-name-display, block);
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  line-height: 1.2;
}
[data-composer-card] div:has(> [data-slot="conversation.input.right"]):has(> [data-slot="conversation.input.model"] [data-provider-id="qwenai-cloud-cn"]) > [data-slot="conversation.input.model"] button[aria-haspopup="menu"] > span:first-of-type > [data-provider-id="qwenai-cloud-cn"] {
  display: inline-flex;
  align-items: center;
  min-width: 0;
  max-width: 100%;
  font-size: 13px;
  font-weight: 500;
  line-height: 1.2;
  color: var(--qwen-plan-text);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  transition: color 150ms ease-out;
}
[data-composer-card] div:has(> [data-slot="conversation.input.right"]):has(> [data-slot="conversation.input.model"] [data-provider-id="qwenai-cloud-cn"]) [data-provider-id="qwenai-cloud-cn"] > span {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  min-width: 0;
  max-width: 100%;
  overflow: hidden;
}
[data-composer-card] div:has(> [data-slot="conversation.input.right"]):has(> [data-slot="conversation.input.model"] [data-provider-id="qwenai-cloud-cn"]) [data-provider-id="qwenai-cloud-cn"] span:not([data-tone]) {
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
}
[data-composer-card] div:has(> [data-slot="conversation.input.right"]):has(> [data-slot="conversation.input.model"] [data-provider-id="qwenai-cloud-cn"]) [data-provider-id="qwenai-cloud-cn"] [data-tone] {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  box-sizing: border-box;
  flex: none;
  width: 37px;
  height: 18px;
  padding: 0;
  border-radius: 999px;
  background: var(--qwen-plan-badge-bg);
  color: var(--qwen-plan-badge-fg);
  font-size: 10.5px;
  font-weight: 600;
  line-height: 1;
  font-variant-numeric: tabular-nums;
}
[data-composer-card] div:has(> [data-slot="conversation.input.right"]):has(> [data-slot="conversation.input.model"] [data-provider-id="qwenai-cloud-cn"]) > [data-slot="conversation.input.model"] button[aria-haspopup="menu"] > span + span {
  /* Keep the native compact visibility and make effort shrink before name. */
  flex-shrink: 1000;
  margin-left: 0;
  color: var(--qwen-plan-muted);
  font-size: 10.5px;
  font-weight: 450;
  line-height: 1.2;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  transition: color 150ms ease-out;
}
[data-composer-card] div:has(> [data-slot="conversation.input.right"]):has(> [data-slot="conversation.input.model"] [data-provider-id="qwenai-cloud-cn"]) > [data-slot="conversation.input.model"] button[aria-haspopup="menu"] > svg:last-child {
  color: var(--qwen-plan-chevron);
}
body[data-ds-dark-theme] [data-composer-card] div:has(> [data-slot="conversation.input.right"]):has(> [data-slot="conversation.input.model"] [data-provider-id="qwenai-cloud-cn"]) {
  --qwen-plan-capsule-bg: #2b2c56;
  --qwen-plan-capsule-border: #46487b;
  --qwen-plan-capsule-border-hover: #5c5f9c;
  --qwen-plan-capsule-border-active: #6e72b3;
  --qwen-plan-badge-bg: #484988;
  --qwen-plan-badge-fg: #e0e2ff;
  --qwen-plan-text: #f5f5ff;
  --qwen-plan-text-hover: #ffffff;
  --qwen-plan-muted: #bebfdf;
  --qwen-plan-muted-hover: #d0d1ea;
  --qwen-plan-chevron: #bbbfdf;
  --qwen-plan-chevron-hover: #b9bbf4;
}
`;

const RESPONSIVE_CSS = `
/* Bound Qwen's trailing group to the actual flex row. The native send/stop
   remains its own flex item, so only the capsule's model seat shrinks. */
[data-composer-card] div:has(> div > [data-slot="conversation.input.right"]):has(> div > [data-slot="conversation.input.model"] [data-provider-id="qwenai-cloud-cn"]) {
  max-inline-size: 100%;
}
[data-composer-card] div:has(> [data-slot="conversation.input.right"]):has(> [data-slot="conversation.input.model"] [data-provider-id="qwenai-cloud-cn"]) {
  flex: 0 1 auto;
}
[data-composer-card] div:has(> [data-slot="conversation.input.right"]):has(> [data-slot="conversation.input.model"] [data-provider-id="qwenai-cloud-cn"]) > [data-slot="conversation.input.model"] > :has(button[aria-haspopup="menu"]) {
  flex: 0 1 auto;
  min-inline-size: 0;
}
[data-composer-card] div:has(> [data-slot="conversation.input.right"]):has(> [data-slot="conversation.input.model"] [data-provider-id="qwenai-cloud-cn"]) > [data-slot="conversation.input.right"] .qpu-ring-root {
  flex: none;
}
/* DSH's compact Models glyph (triggerIcon) replaces the text in compact rows;
   the Qwen capsule keeps its model name instead, so never show the glyph. */
[data-composer-card] div:has(> [data-slot="conversation.input.right"]):has(> [data-slot="conversation.input.model"] [data-provider-id="qwenai-cloud-cn"]) > [data-slot="conversation.input.model"] button[aria-haspopup="menu"] > svg:first-child {
  display: none;
}
/* This is measured against the actual inline size of DSH's composer row,
   including the effects of split panes and browser zoom. */
@container (max-width: 23rem) {
  [data-composer-card] div:has(> [data-slot="conversation.input.right"]):has(> [data-slot="conversation.input.model"] [data-provider-id="qwenai-cloud-cn"]) > [data-slot="conversation.input.model"] button[aria-haspopup="menu"] > span + span {
    display: none;
  }
}
@container (max-width: 13rem) {
  [data-composer-card] div:has(> div > [data-slot="conversation.input.right"]):has(> div > [data-slot="conversation.input.model"] [data-provider-id="qwenai-cloud-cn"]) {
    flex-wrap: wrap;
    justify-content: flex-end;
  }
  [data-composer-card] div:has(> [data-slot="conversation.input.right"]):has(> [data-slot="conversation.input.model"] [data-provider-id="qwenai-cloud-cn"]) {
    --qwen-plan-name-display: none;
  }
}
[data-composer-card] button[aria-haspopup="menu"]:has([data-provider-id="qwenai-cloud-cn"]):focus-visible,
[data-composer-card] .qpu-ring-button:focus-visible {
  outline: 2px solid var(--dsw-alias-brand-primary, #635cf6);
  outline-offset: 2px;
}
@media (max-width: 560px), (pointer: coarse) {
  [data-composer-card] div:has(> [data-slot="conversation.input.right"]):has(> [data-slot="conversation.input.model"] [data-provider-id="qwenai-cloud-cn"]) {
    height: auto;
    min-height: 44px;
    padding-inline: 3px 6px;
  }
  [data-composer-card] div:has(> [data-slot="conversation.input.right"]):has(> [data-slot="conversation.input.model"] [data-provider-id="qwenai-cloud-cn"]) > [data-slot="conversation.input.model"] button[aria-haspopup="menu"] {
    min-height: 44px;
    min-width: 44px;
    justify-content: center;
  }
  [data-composer-card] [data-provider-id="qwenai-cloud-cn"] [data-tone] {
    width: auto;
    padding-inline: 4px;
  }
}
`;

const STYLE_ID = `${PACKAGE}-selector-accent`;

/** Insert the selector accent stylesheet once; returns its disposer. */
function insertStyles() {
  document.getElementById(STYLE_ID)?.remove();
  const tag = document.createElement('style');
  tag.id = STYLE_ID;
  tag.dataset.plugin = PACKAGE;
  tag.textContent = SELECTOR_CSS + RESPONSIVE_CSS;
  document.head.appendChild(tag);
  return () => {
    tag.remove();
  };
}

/** Badge values the Host publishes, so a check updates the row immediately. */
const OK_BADGE = { text: { en: 'auto-review ready', zh: '可自动审查' }, tone: 'success' };
const WARN_BADGE = { text: { en: 'auto-review unverified', zh: '未适配自动审查' }, tone: 'warning' };

let React;
let ctxRef;
let translate = (key) => key;

/** Resolve a model badge's text for either a literal or a locale map. */
function badgeText(badge) {
  const text = badge?.text;
  if (typeof text === 'string') return text;
  const language = typeof navigator === 'object' && navigator.language?.startsWith('zh') ? 'zh' : 'en';
  return text?.[language] ?? text?.en ?? '';
}

/** Fetch one same-origin JSON payload and surface its error text. */
async function requestJson(path, init) {
  const response = await fetch(path, init);
  const body = await response.json().catch(() => null);
  if (!response.ok) {
    const detail = body?.error?.message ?? body?.message ?? (typeof body?.error === 'string' ? body.error : undefined);
    throw new Error(detail !== undefined && detail !== '' ? detail : `HTTP ${response.status}`);
  }
  if (body === null) throw new Error(`HTTP ${response.status}`);
  return body;
}

/** Read JSON from one same-origin route. */
function getJson(path) {
  return requestJson(path, { credentials: 'same-origin', headers: { accept: 'application/json' }, cache: 'no-store' });
}

/** Post JSON to one same-origin route. */
function postJson(path, body) {
  return requestJson(path, {
    method: 'POST',
    credentials: 'same-origin',
    headers: { accept: 'application/json', 'content-type': 'application/json' },
    body: JSON.stringify(body),
  });
}

/** Whether the endpoint draft differs from the saved configuration. */
export function canSaveEndpoint(remote, draft) {
  if (remote === null || remote === undefined) return false;
  if (remote.endpointManaged === false) return false;
  if (typeof draft !== 'string' || draft === '') return false;
  return remote.configured !== true || remote.endpoint !== draft;
}

/** Normalize one user-entered HTTP(S) endpoint URL, or null when invalid. */
export function validateEndpointURL(value) {
  const text = typeof value === 'string' ? value.trim() : '';
  if (text === '') return null;
  try {
    const url = new URL(text);
    if (url.protocol !== 'http:' && url.protocol !== 'https:') return null;
    return text.replace(/\/+$/u, '');
  } catch {
    return null;
  }
}

/** Read the provider's revision for this namespace, if the view offers one. */
async function readRevision() {
  try {
    const described = await ctxRef.remote.settings.describe();
    const view = described?.ok ? described.value : undefined;
    const namespace = view?.namespaces?.find((entry) => entry.ns === NS);
    return typeof namespace?.revision === 'number' ? namespace.revision : undefined;
  } catch {
    return undefined;
  }
}

async function mutateSettings(operations, revision) {
  const result = await ctxRef.remote.settings.mutate(NS, operations, revision);
  if (result?.ok === false) throw new Error(result.error?.message ?? result.error?.code ?? translate('failed'));
}

/** Subscribe to settings document updates; the callback reads the latest closure. */
function useSettingsSync(handler) {
  const latest = React.useRef(handler);
  latest.current = handler;
  React.useEffect(() => {
    const remote = ctxRef && ctxRef.remote;
    if (remote === null || remote === undefined || typeof remote.$on !== 'function') return undefined;
    let dispose;
    try {
      dispose = remote.$on('settings/document-updated', () => latest.current());
    } catch {
      return undefined;
    }
    return typeof dispose === 'function' ? dispose : undefined;
  }, []);
}

function BoltIcon() {
  return React.createElement('svg', {
    className: 'qpu-bolt',
    viewBox: '0 0 24 24',
    width: '14',
    height: '14',
    'aria-hidden': 'true',
    focusable: 'false',
  }, React.createElement('path', {
    d: 'M13 2 4.5 13.5H11L10 22l8.5-11.5H12L13 2Z',
    fill: 'currentColor',
  }));
}

const ENDPOINT_KEYS = {
  official: ['endpoint.official', 'endpoint.officialHint'],
  'bailian-cn': ['endpoint.bailian', 'endpoint.bailianHint'],
  split: ['endpoint.split', 'endpoint.splitHint'],
};

function endpointTitle(option) {
  if (option.custom === true) return option.name || translate('endpointCustom');
  const keys = ENDPOINT_KEYS[option.id];
  return keys === undefined ? option.id : translate(keys[0]);
}

function endpointHint(option) {
  if (option.custom === true) return translate('endpointCustomHint');
  const keys = ENDPOINT_KEYS[option.id];
  return keys === undefined ? '' : translate(keys[1]);
}

/** One endpoint option card with selection and latency test. */
function EndpointCard({ option, active, locked, busy, test, onSelect, onTest, onRemove }) {
  const title = endpointTitle(option);
  const hint = endpointHint(option);
  const testStatus = test?.status;
  const resultText = testStatus === 'ok'
    ? `${test.latencyMs} ms`
    : testStatus === 'fail'
      ? translate('endpointTestFail').replace('{{error}}', () => String(test.error ?? ''))
      : '';
  return React.createElement('div', {
    className: `qpu-endpoint-option${active ? ' is-selected' : ''}${locked ? ' is-locked' : ''}`,
    role: 'radio',
    'aria-checked': active ? 'true' : 'false',
  },
  React.createElement('button', {
    type: 'button',
    className: 'qpu-endpoint-select',
    disabled: locked || busy,
    title: translate('endpointSelect'),
    onClick: () => onSelect(option.id),
  },
  React.createElement('span', { className: 'qpu-endpoint-radio', 'aria-hidden': 'true' }),
  React.createElement('span', { className: 'qpu-endpoint-copy' },
    React.createElement('span', { className: 'qpu-endpoint-name' }, title),
    React.createElement('span', { className: 'qpu-endpoint-url' }, option.baseURL),
    hint === '' ? null : React.createElement('span', { className: 'qpu-endpoint-hint' }, hint))),
  React.createElement('div', { className: 'qpu-endpoint-side' },
    React.createElement('button', {
      type: 'button',
      className: `qpu-lightning${testStatus === 'ok' ? ' is-ok' : testStatus === 'fail' ? ' is-fail' : ''}`,
      title: translate('endpointTest'),
      'aria-label': `${translate('endpointTest')} ${title}`,
      disabled: testStatus === 'running',
      onClick: () => onTest(option),
    }, testStatus === 'running'
      ? React.createElement('span', { className: 'qpu-lightning-spinner', 'aria-hidden': 'true' })
      : React.createElement(BoltIcon)),
    resultText === '' ? null : React.createElement('span', {
      className: `qpu-latency${testStatus === 'fail' ? ' is-fail' : ' is-ok'}`,
      role: 'status',
    }, resultText),
    option.custom === true && !locked
      ? React.createElement('button', {
        type: 'button',
        className: 'qpu-remove-endpoint',
        title: translate('endpointRemove'),
        'aria-label': translate('endpointRemove'),
        onClick: () => onRemove(option),
      }, '\u00d7')
      : null));
}

/** Fetch the offer (optionally forcing a refetch) and the saved subset. */
async function readPanel(refresh) {
  const body = await getJson(`/qwenplan-usage/provider/models${refresh ? '?refresh=1' : ''}`);
  const models = Array.isArray(body.models) ? body.models : [];
  const offered = new Set(models.map((model) => model.id));
  const saved = Array.isArray(body.visible) ? body.visible.filter((id) => offered.has(id)) : [];
  return {
    models,
    checked: saved.length > 0 ? saved : models.map((model) => model.id),
    revision: await readRevision(),
    configured: body.configured !== false,
  };
}

/** The provider-card picker. */
function ModelPicker() {
  const [phase, setPhase] = React.useState('loading');
  const [error, setError] = React.useState('');
  const [expanded, setExpanded] = React.useState(true);
  const [models, setModels] = React.useState([]);
  const [checked, setChecked] = React.useState([]);
  const [checks, setChecks] = React.useState({});
  const [revision, setRevision] = React.useState(undefined);
  const [busy, setBusy] = React.useState(undefined);
  const [note, setNote] = React.useState(undefined);
  const alive = React.useRef(true);

  React.useEffect(() => {
    alive.current = true;
    return () => { alive.current = false; };
  }, []);

  const apply = React.useCallback((next) => {
    if (!alive.current) return;
    setModels(next.models);
    setChecked(next.checked);
    setRevision(next.revision);
    setError('');
    setPhase(next.configured ? 'ready' : 'unconfigured');
  }, []);

  const load = React.useCallback((force) => {
    setPhase('loading');
    setError('');
    void readPanel(force).then(apply).catch((failure) => {
      if (!alive.current) return;
      setError(String(failure?.message ?? failure));
      setPhase('failed');
    });
  }, [apply]);

  React.useEffect(() => {
    load(false);
  }, [load]);

  const refresh = async () => {
    setBusy('refresh');
    try {
      const next = await readPanel(true);
      apply(next);
      setNote(`${translate('refreshedPrefix')} ${next.models.length}`);
    } catch (failure) {
      setNote(`${translate('failed')}: ${String(failure?.message ?? failure)}`);
    } finally {
      if (alive.current) setBusy(undefined);
    }
  };

  const testOne = async (model) => {
    setChecks((current) => ({ ...current, [model.id]: { status: 'running' } }));
    try {
      const outcome = await postJson('/qwenplan-usage/provider/review-check', { model: model.id });
      if (!alive.current) return;
      setModels((current) => current.map((entry) => (entry.id === model.id
        ? { ...entry, reviewBadge: outcome.ok ? OK_BADGE : WARN_BADGE }
        : entry)));
      setChecks((current) => ({
        ...current,
        [model.id]: {
          status: outcome.ok ? 'pass' : 'fail',
          detail: outcome.ok
            ? `${outcome.verdict} · ${outcome.risk ?? ''} · ${outcome.latencyMs}ms`
            : String(outcome.detail ?? outcome.verdict ?? ''),
        },
      }));
    } catch (failure) {
      if (!alive.current) return;
      setChecks((current) => ({ ...current, [model.id]: { status: 'fail', detail: String(failure?.message ?? failure) } }));
    }
  };

  const testPicked = async () => {
    const targets = models.filter((model) => checked.includes(model.id));
    setBusy('test');
    for (const [index, model] of targets.entries()) {
      if (!alive.current) return;
      setNote(`${translate('testingPrefix')} ${index}/${targets.length}`);
      await testOne(model);
    }
    if (alive.current) {
      setBusy(undefined);
      setNote(`${translate('testingPrefix')} ${targets.length}/${targets.length}`);
    }
  };

  const save = async () => {
    setBusy('save');
    try {
      const expected = revision ?? (await readRevision());
      await mutateSettings([{
        op: 'set',
        path: ['providers', ROUTE, 'visibleModels'],
        value: checked,
      }], expected);
      if (alive.current) {
        setRevision(await readRevision());
        setNote(translate('saved'));
      }
    } catch (failure) {
      if (alive.current) setNote(`${translate('failed')}: ${String(failure?.message ?? failure)}`);
    } finally {
      if (alive.current) setBusy(undefined);
    }
  };

  const toggle = (id) => {
    setChecked((current) => (current.includes(id) ? current.filter((value) => value !== id) : [...current, id]));
    setNote(undefined);
  };

  if (phase === 'loading' && models.length === 0) {
    return React.createElement('div', { className: 'qpu-picker qpu-picker-state' },
      React.createElement('span', { className: 'qpu-picker-spinner', 'aria-hidden': 'true' }),
      React.createElement('span', null, translate('loadingModels')));
  }
  if (phase === 'failed' || phase === 'unconfigured' || models.length === 0) {
    const message = phase === 'failed'
      ? `${translate('loadFailed')}${error === '' ? '' : `（${error}）`}`
      : translate(phase === 'unconfigured' ? 'unconfigured' : 'empty');
    return React.createElement('div', { className: 'qpu-picker qpu-picker-state' },
      React.createElement('div', { className: 'qpu-picker-state-copy' },
        React.createElement('span', { className: `qpu-picker-state-title${phase === 'failed' ? ' is-error' : ''}` }, message),
        phase === 'failed' ? React.createElement('span', { className: 'qpu-picker-state-detail' }, translate('loadFailedHint')) : null),
      React.createElement('button', { type: 'button', className: 'qpu-ghost', disabled: busy !== undefined,
        onClick: () => (phase === 'failed' ? load(true) : void refresh()) },
      busy === 'refresh' ? translate('refreshBusy') : translate('refresh')));
  }

  const picked = checked.length;
  const header = React.createElement('div', { className: 'qpu-picker-head' },
    React.createElement('button', {
      type: 'button',
      className: 'qpu-picker-toggle',
      onClick: () => setExpanded((current) => !current),
      'aria-expanded': expanded,
      title: expanded ? translate('collapse') : translate('expand'),
    },
    React.createElement('span', { className: 'qpu-picker-chevron', 'aria-hidden': 'true' }, expanded ? '▾' : '▸'),
    React.createElement('h2', { className: 'qpu-card-title' }, translate('title'))),
    React.createElement('span', { className: 'qpu-picker-count' }, `${picked} / ${models.length}`));

  if (!expanded) {
    return React.createElement('div', { className: 'qpu-picker' }, header);
  }

  return React.createElement('div', { className: 'qpu-picker' },
    header,
    React.createElement('p', { className: 'qpu-notice qpu-picker-hint' }, translate('hint')),
    React.createElement('div', { className: 'qpu-model-grid' },
      ...models.map((model) => {
        const check = checks[model.id] ?? { status: 'idle' };
        const release = model.badge === undefined ? '' : badgeText(model.badge);
        const isChecked = checked.includes(model.id);
        return React.createElement('div', {
          key: model.id,
          className: `qpu-model-row${isChecked ? ' is-checked' : ''}`,
        },
        React.createElement('label', { className: 'qpu-model-label' },
          React.createElement('input', {
            type: 'checkbox',
            checked: isChecked,
            onChange: () => toggle(model.id),
            'aria-label': model.name ?? model.id,
          }),
          React.createElement('span', { className: 'qpu-model-copy' },
            React.createElement('span', { className: 'qpu-model-name-row' },
              React.createElement('span', { className: 'qpu-model-name', title: model.id }, model.name ?? model.id),
              release === '' ? null : React.createElement('span', { className: 'qpu-version-chip' }, release)),
            React.createElement('span', { className: 'qpu-model-id', title: model.id }, model.id))),
        model.reviewBadge === undefined
          ? null
          : React.createElement('span', {
            className: `qpu-review-badge${model.reviewBadge.tone === 'warning' ? ' is-warn' : ' is-ok'}`,
            title: badgeText(model.reviewBadge),
          }, badgeText(model.reviewBadge)),
        React.createElement('button', {
          type: 'button',
          className: `qpu-model-test${check.status === 'pass' ? ' is-pass' : check.status === 'fail' ? ' is-fail' : ''}`,
          title: check.detail ?? translate('check'),
          disabled: busy === 'test' || check.status === 'running',
          onClick: () => void testOne(model),
        }, check.status === 'running'
          ? '…'
          : check.status === 'pass' ? '✓' : check.status === 'fail' ? '✗' : translate('check')));
      })),
    React.createElement('div', { className: 'qpu-picker-actions' },
      React.createElement('button', {
        type: 'button', className: 'qpu-ghost', disabled: busy !== undefined,
        onClick: () => setChecked(models.map((model) => model.id)),
      }, translate('selectAll')),
      React.createElement('button', {
        type: 'button', className: 'qpu-ghost', disabled: busy !== undefined || picked === 0,
        onClick: () => setChecked([]),
      }, translate('clearAll')),
      React.createElement('button', {
        type: 'button', className: 'qpu-ghost', disabled: busy !== undefined, onClick: () => void refresh(),
      }, busy === 'refresh' ? translate('refreshBusy') : translate('refresh')),
      React.createElement('button', {
        type: 'button', className: 'qpu-ghost', disabled: busy !== undefined || picked === 0, onClick: () => void testPicked(),
      }, busy === 'test' ? `${translate('testingPrefix')}…` : translate('testPicked')),
      note === undefined ? null : React.createElement('span', { className: 'qpu-picker-note', role: 'status' }, note),
      React.createElement('span', { className: 'qpu-picker-spacer' }),
      React.createElement('button', {
        type: 'button', className: 'qpu-button', disabled: busy !== undefined || picked === 0, onClick: () => void save(),
      }, busy === 'save' ? translate('saving') : translate('save'))));
}

/** Endpoint and model settings shared by the sidebar tab and DSH Settings → Models. */
export function ProviderSettings() {
  const [remote, setRemote] = React.useState(null);
  const [draft, setDraft] = React.useState('');
  const [busy, setBusy] = React.useState(false);
  const [status, setStatus] = React.useState({ kind: 'idle', text: '' });
  const [loadError, setLoadError] = React.useState('');
  const [epoch, setEpoch] = React.useState(0);
  const [tests, setTests] = React.useState({});
  const [adding, setAdding] = React.useState(false);
  const [addName, setAddName] = React.useState('');
  const [addURL, setAddURL] = React.useState('');
  const [addBusy, setAddBusy] = React.useState(false);
  const [addError, setAddError] = React.useState('');
  const alive = React.useRef(true);

  React.useEffect(() => {
    alive.current = true;
    return () => { alive.current = false; };
  }, []);

  const loadSettings = React.useCallback(async () => {
    try {
      const body = await getJson('/qwenplan-usage/provider/settings');
      if (!alive.current) return;
      setRemote(body);
      setDraft(body.endpoint ?? '');
      setLoadError('');
    } catch (failure) {
      if (!alive.current) return;
      setLoadError(String(failure?.message ?? failure));
    }
  }, []);

  React.useEffect(() => {
    void loadSettings();
  }, [loadSettings]);

  useSettingsSync(() => {
    setEpoch((value) => value + 1);
    void loadSettings();
  });

  const locked = remote !== null && remote.endpointManaged === false;

  const save = async () => {
    if (!canSaveEndpoint(remote, draft)) return;
    setBusy(true);
    setStatus({ kind: 'idle', text: '' });
    try {
      await mutateSettings([{
        op: 'set',
        path: ['providers', ROUTE, 'tokenPlanEndpoint'],
        value: draft,
      }], await readRevision());
      if (!alive.current) return;
      setStatus({ kind: 'ok', text: translate('savedEndpoint') });
      setEpoch((value) => value + 1);
      await loadSettings();
    } catch (failure) {
      if (alive.current) setStatus({ kind: 'error', text: `${translate('failed')}: ${String(failure?.message ?? failure)}` });
    } finally {
      if (alive.current) setBusy(false);
    }
  };

  const testEndpoint = async (option) => {
    const key = option.id;
    setTests((current) => ({ ...current, [key]: { status: 'running' } }));
    try {
      const outcome = await postJson('/qwenplan-usage/provider/endpoint-test', {
        baseURL: option.baseURL,
        apiKeyEnv: option.apiKeyEnv,
      });
      if (!alive.current) return;
      setTests((current) => ({
        ...current,
        [key]: outcome.ok === true
          ? { status: 'ok', latencyMs: outcome.latencyMs }
          : { status: 'fail', error: outcome.error ?? `HTTP ${outcome.status ?? '?'}` },
      }));
    } catch (failure) {
      if (!alive.current) return;
      setTests((current) => ({ ...current, [key]: { status: 'fail', error: String(failure?.message ?? failure) } }));
    }
  };

  const customList = React.useCallback(() => (remote?.options ?? [])
    .filter((option) => option.custom === true)
    .map((option) => ({
      id: option.id,
      name: option.name ?? '',
      baseURL: option.baseURL,
      ...(option.apiKeyEnv === undefined ? {} : { apiKeyEnv: option.apiKeyEnv }),
    })), [remote]);

  const addEndpoint = async () => {
    const baseURL = validateEndpointURL(addURL);
    if (baseURL === null) {
      setAddError(translate('endpointInvalidURL'));
      return;
    }
    setAddBusy(true);
    setAddError('');
    try {
      const list = customList();
      let id = '';
      do {
        id = `custom-${Math.random().toString(36).slice(2, 8)}`;
      } while (list.some((entry) => entry.id === id));
      const next = [...list, { id, name: addName.trim(), baseURL }];
      await mutateSettings([
        { op: 'set', path: ['providers', ROUTE, 'customEndpoints'], value: next },
        { op: 'set', path: ['providers', ROUTE, 'tokenPlanEndpoint'], value: id },
      ], await readRevision());
      if (!alive.current) return;
      setAdding(false);
      setAddName('');
      setAddURL('');
      setStatus({ kind: 'ok', text: translate('addedEndpoint') });
      setEpoch((value) => value + 1);
      await loadSettings();
    } catch (failure) {
      if (alive.current) setAddError(`${translate('failed')}: ${String(failure?.message ?? failure)}`);
    } finally {
      if (alive.current) setAddBusy(false);
    }
  };

  const removeEndpoint = async (option) => {
    setBusy(true);
    setStatus({ kind: 'idle', text: '' });
    try {
      const list = customList().filter((entry) => entry.id !== option.id);
      const operations = [{ op: 'set', path: ['providers', ROUTE, 'customEndpoints'], value: list }];
      if (remote?.endpoint === option.id) {
        operations.push({ op: 'unset', path: ['providers', ROUTE, 'tokenPlanEndpoint'] });
      }
      await mutateSettings(operations, await readRevision());
      if (!alive.current) return;
      setStatus({ kind: 'ok', text: translate('removedEndpoint') });
      setEpoch((value) => value + 1);
      await loadSettings();
    } catch (failure) {
      if (alive.current) setStatus({ kind: 'error', text: `${translate('failed')}: ${String(failure?.message ?? failure)}` });
    } finally {
      if (alive.current) setBusy(false);
    }
  };

  const options = remote?.options ?? [];
  const statusNode = status.text === '' || status.kind === 'idle'
    ? null
    : React.createElement('span', {
      className: `qpu-inline-status${status.kind === 'error' ? ' is-error' : ' is-ok'}`,
      role: 'status',
    }, status.text);

  const addForm = adding
    ? React.createElement('div', { className: 'qpu-add-endpoint' },
      React.createElement('label', { className: 'qpu-field-row' },
        React.createElement('span', { className: 'qpu-field-label' }, translate('endpointName')),
        React.createElement('input', {
          type: 'text',
          className: 'qpu-input',
          value: addName,
          placeholder: translate('endpointNamePlaceholder'),
          onChange: (event) => { setAddName(event.target.value); setAddError(''); },
        })),
      React.createElement('label', { className: 'qpu-field-row' },
        React.createElement('span', { className: 'qpu-field-label' }, translate('endpointURL')),
        React.createElement('input', {
          type: 'url',
          className: 'qpu-input',
          value: addURL,
          placeholder: translate('endpointURLPlaceholder'),
          onChange: (event) => { setAddURL(event.target.value); setAddError(''); },
        })),
      addError === '' ? null : React.createElement('span', { className: 'qpu-inline-status is-error', role: 'alert' }, addError),
      React.createElement('div', { className: 'qpu-actions' },
        React.createElement('button', {
          type: 'button', className: 'qpu-button', disabled: addBusy, onClick: () => void addEndpoint(),
        }, addBusy ? translate('saving') : translate('endpointAddConfirm')),
        React.createElement('button', {
          type: 'button', className: 'qpu-ghost', disabled: addBusy,
          onClick: () => { setAdding(false); setAddError(''); },
        }, translate('endpointCancel'))))
    : null;

  return React.createElement('div', { className: 'qpu-settings' },
    React.createElement('section', { className: 'qpu-card' },
      React.createElement('div', { className: 'qpu-card-head' },
        React.createElement('div', { className: 'qpu-card-heading' },
          React.createElement('h2', { className: 'qpu-card-title' }, translate('endpoint')),
          React.createElement('p', { className: 'qpu-notice' }, translate(locked ? 'endpointPinned' : 'endpointHint'))),
        locked && remote?.baseURL
          ? React.createElement('code', { className: 'qpu-pinned-url' }, remote.baseURL)
          : null),
      remote === null
        ? React.createElement('div', { className: 'qpu-picker-state' },
          loadError === ''
            ? React.createElement('span', { className: 'qpu-picker-state-title' }, translate('endpointLoading'))
            : React.createElement('div', { className: 'qpu-picker-state-copy' },
              React.createElement('span', { className: 'qpu-picker-state-title is-error' },
                `${translate('endpointFailed')}：${loadError}`),
              React.createElement('button', {
                type: 'button', className: 'qpu-ghost', onClick: () => { void loadSettings(); },
              }, translate('endpointRetry'))))
        : React.createElement('div', { className: 'qpu-endpoint-grid', role: 'radiogroup', 'aria-label': translate('endpoint') },
          ...options.map((option) => React.createElement(EndpointCard, {
            key: option.id,
            option,
            active: draft === option.id,
            locked,
            busy,
            test: tests[option.id],
            onSelect: (id) => { setDraft(id); setStatus({ kind: 'idle', text: '' }); },
            onTest: (item) => void testEndpoint(item),
            onRemove: (item) => void removeEndpoint(item),
          }))),
      addForm,
      React.createElement('div', { className: 'qpu-actions' },
        React.createElement('button', {
          type: 'button', className: 'qpu-ghost',
          disabled: remote === null || locked || adding,
          onClick: () => { setAdding(true); setAddError(''); },
        }, `+ ${translate('endpointAdd')}`),
        statusNode,
        React.createElement('span', { className: 'qpu-picker-spacer' }),
        React.createElement('button', {
          type: 'button', className: 'qpu-button',
          disabled: busy || !canSaveEndpoint(remote, draft),
          onClick: () => void save(),
        }, busy ? translate('saving') : translate('endpointSave')))),
    React.createElement('section', { className: 'qpu-card' },
      React.createElement(ModelPicker, {
        key: `${remote?.endpoint ?? 'none'}:${remote?.configured === true ? 1 : 0}:${epoch}`,
      })));
}

/** Minimal API-key card shown in DSH Settings → Models provider card. */
export function ProviderKeyCard() {
  const [ref, setRef] = React.useState('QWENCLOUD_TOKEN_PLAN_API_KEY');
  const [configured, setConfigured] = React.useState(false);
  const [loading, setLoading] = React.useState(true);
  const [draft, setDraft] = React.useState('');
  const [busy, setBusy] = React.useState(false);
  const [status, setStatus] = React.useState({ kind: 'idle', text: '' });
  const alive = React.useRef(true);

  React.useEffect(() => {
    alive.current = true;
    return () => { alive.current = false; };
  }, []);

  const refresh = React.useCallback(async () => {
    let resolvedRef = 'QWENCLOUD_TOKEN_PLAN_API_KEY';
    try {
      const body = await getJson('/qwenplan-usage/provider/settings');
      if (typeof body.apiKeyEnv === 'string' && body.apiKeyEnv !== '') resolvedRef = body.apiKeyEnv;
    } catch {
      // Keep the default reference.
    }
    if (!alive.current) return;
    setRef(resolvedRef);
    try {
      const remote = ctxRef && ctxRef.remote;
      const response = remote && remote.credentials && typeof remote.credentials.describe === 'function'
        ? await remote.credentials.describe([resolvedRef])
        : null;
      if (!alive.current) return;
      const info = response && response.ok === true ? response.value?.[resolvedRef] : undefined;
      setConfigured(info?.configured === true);
    } catch {
      if (alive.current) setConfigured(false);
    } finally {
      if (alive.current) setLoading(false);
    }
  }, []);

  React.useEffect(() => {
    void refresh();
  }, [refresh]);

  const save = async () => {
    const value = draft.trim();
    if (value === '') {
      setStatus({ kind: 'error', text: translate('key.empty') });
      return;
    }
    const remote = ctxRef && ctxRef.remote;
    if (!remote || !remote.credentials || typeof remote.credentials.set !== 'function') {
      setStatus({ kind: 'error', text: translate('key.unavailable') });
      return;
    }
    setBusy(true);
    setStatus({ kind: 'idle', text: '' });
    try {
      const response = await remote.credentials.set(ref, value);
      if (!response || response.ok !== true) {
        throw new Error(response?.error?.message ?? translate('key.failed'));
      }
      if (!alive.current) return;
      setDraft('');
      setConfigured(true);
      setStatus({ kind: 'ok', text: translate('key.saved') });
    } catch (failure) {
      if (alive.current) {
        setStatus({ kind: 'error', text: `${translate('key.failed')}: ${String(failure?.message ?? failure)}` });
      }
    } finally {
      if (alive.current) setBusy(false);
    }
  };

  const statusClass = status.kind === 'error' ? ' is-error' : status.kind === 'ok' ? ' is-ok' : '';
  return React.createElement('div', { className: 'qpu-key-card' },
    React.createElement('div', { className: 'qpu-card-head' },
      React.createElement('div', { className: 'qpu-card-heading' },
        React.createElement('h2', { className: 'qpu-card-title' }, translate('key.title')),
        React.createElement('p', { className: 'qpu-notice' }, translate('key.description'))),
      React.createElement('span', {
        className: `qpu-key-status${loading ? '' : configured ? ' is-ok' : ' is-missing'}`,
        role: 'status',
      },
      React.createElement('span', { className: 'qpu-key-dot', 'aria-hidden': 'true' }),
      loading ? translate('key.loading') : configured ? translate('key.configured') : translate('key.missing'))),
    React.createElement('label', { className: 'qpu-field-row' },
      React.createElement('span', { className: 'qpu-field-label' }, translate('key.label')),
      React.createElement('input', {
        type: 'password',
        className: 'qpu-input',
        value: draft,
        autoComplete: 'off',
        spellCheck: false,
        placeholder: translate('key.placeholder'),
        onChange: (event) => { setDraft(event.target.value); setStatus({ kind: 'idle', text: '' }); },
        onKeyDown: (event) => {
          if (event.key === 'Enter') {
            event.preventDefault();
            void save();
          }
        },
      })),
    React.createElement('div', { className: 'qpu-actions' },
      React.createElement('button', {
        type: 'button', className: 'qpu-button', disabled: busy || draft.trim() === '',
        onClick: () => void save(),
      }, busy ? translate('key.saving') : translate('key.save')),
      status.text === ''
        ? null
        : React.createElement('span', { className: `qpu-inline-status${statusClass}`, role: 'status' }, status.text)),
    React.createElement('p', { className: 'qpu-notice qpu-key-hint' }, translate('key.hint')));
}

export function attachProviderUi(ctx, react) {
  React = react;
  ctxRef = ctx;
  translate = ctx.locale.bind(LOCALE);
  ctx.effect(() => ctx.locale.register(LOCALE, DICT), 'qwenplan-usage: settings dictionaries');
  ctx.effect(() => insertStyles(), 'qwenplan-usage: model selector accent');
}
