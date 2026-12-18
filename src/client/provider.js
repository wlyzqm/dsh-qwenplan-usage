/**
 * Provider UI of dsh-qwenplan-usage.
 *
 * Adds the endpoint selector and model picker to the sidebar usage page's
 * settings tab, plus the composer model-selector styling. The picker lists
 * the route's full offer in a scrolling grid with per-model Auto review
 * checks, a forced listing refresh, and the save that writes `visibleModels`.
 */
import { createIcon } from './icons.js';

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
    'endpoint.officialSource': '千问 AI 平台',
    'endpoint.bailian': '北京',
    'endpoint.bailianSource': '阿里云百炼',
    'endpoint.split': '旧分流域名',
    'endpoint.splitSource': '旧版兼容',
    endpointCustom: '自定义端点',
    endpointCustomSource: '自定义',
    endpointHint: '切换端点不影响额度和设备授权，密钥仍由 DSH 管理。',
    endpointPinned: '当前端点由高级配置固定，无法在这里切换。',
    endpointFailed: '读取端点设置失败',
    endpointRetry: '重试',
    endpointSelect: '选择此端点',
    endpointTesting: '测速中…',
    endpointTest: '测速',
    endpointTestFail: '不可达：{{error}}',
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
    title: '对话模型',
    count: '已选 {{picked}} / {{total}}',
    hint: '勾选的模型会出现在对话选择器中。',
    searchPlaceholder: '搜索模型或版本',
    onlySelected: '仅看已选',
    selectAll: '全选',
    selectAllMatched: '全选匹配项',
    clearAll: '清空',
    clearAllMatched: '清空匹配项',
    collapse: '收起',
    expand: '展开',
    refresh: '刷新列表',
    refreshBusy: '刷新中…',
    testPicked: '检测已选',
    testingPrefix: '检测中',
    testedPrefix: '已检测',
    save: '保存选择',
    saving: '保存中…',
    saved: '已保存',
    savedEndpoint: '端点已保存',
    failed: '保存失败',
    loadFailed: '读取模型列表失败',
    loadingModels: '读取模型列表中…',
    loadFailedHint: '请确认插件宿主已重载，且模型端点可以访问。',
    empty: '端点没有返回可选的对话模型。',
    emptyFilter: '没有符合条件的模型',
    emptyOnlySelected: '暂无已选模型，关闭「仅看已选」即可继续选择。',
    check: '检测',
    checking: '检测中…',
    'review.pending': '待检测',
    'review.error': '请求失败',
    refreshedPrefix: '已刷新，共',
  },
  en: {
    endpoint: 'Model endpoint',
    'endpoint.official': 'Official domain',
    'endpoint.officialSource': 'Qwen AI Platform',
    'endpoint.bailian': 'Beijing',
    'endpoint.bailianSource': 'Alibaba Cloud Bailian',
    'endpoint.split': 'Legacy split domain',
    'endpoint.splitSource': 'Legacy compatibility',
    endpointCustom: 'Custom endpoint',
    endpointCustomSource: 'Custom',
    endpointHint: 'Switching endpoints does not affect quota or device authorization; DSH manages the key.',
    endpointPinned: 'This profile pins its endpoint with advanced configuration; it cannot be changed here.',
    endpointFailed: 'Could not read endpoint settings',
    endpointRetry: 'Retry',
    endpointSelect: 'Select endpoint',
    endpointTesting: 'Testing…',
    endpointTest: 'Test latency',
    endpointTestFail: 'Unreachable: {{error}}',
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
    title: 'Chat models',
    count: 'Selected {{picked}} / {{total}}',
    hint: 'Checked models appear in the chat selector.',
    searchPlaceholder: 'Search model or version',
    onlySelected: 'Selected only',
    selectAll: 'Select all',
    selectAllMatched: 'Select matching',
    clearAll: 'Clear',
    clearAllMatched: 'Clear matching',
    collapse: 'Collapse',
    expand: 'Expand',
    refresh: 'Refresh list',
    refreshBusy: 'Refreshing…',
    testPicked: 'Check picked',
    testingPrefix: 'Checking',
    testedPrefix: 'Checked',
    save: 'Save selection',
    saving: 'Saving…',
    saved: 'Saved',
    savedEndpoint: 'Endpoint saved',
    failed: 'Save failed',
    loadFailed: 'Could not load the model list',
    loadingModels: 'Loading model list…',
    loadFailedHint: 'Check that the plugin host was reloaded and the model endpoint is reachable.',
    empty: 'This endpoint returned no chat models.',
    emptyFilter: 'No matching models',
    emptyOnlySelected: 'No models are selected. Turn off “Selected only” to keep choosing.',
    check: 'Check',
    checking: 'Checking…',
    'review.pending': 'Not checked',
    'review.error': 'Request failed',
    refreshedPrefix: 'Refreshed:',
  },
};

/**
 * Accent tint for the composer model selector when a QwenPlan model is active.
 * Derived from the Plan palette at low mix ratios so the chip fits the neutral
 * surfaces; the badge keeps its own readable pill on the tinted background.
 */
const SELECTOR_CSS = `
/* QwenPlan capsule: usage ring + version tag + model + effort share one
   Plan palette surface. Hover changes only outline/text/chevron colors. */
[data-composer-card] div:has(> [data-slot="conversation.input.right"]):has(> [data-slot="conversation.input.model"] [data-provider-id="qwenai-cloud-cn"]) {
  --qwen-plan-capsule-bg: #eeeeff;
  --qwen-plan-capsule-border: #d5d5ff;
  --qwen-plan-capsule-border-hover: #9b9eef;
  --qwen-plan-capsule-border-active: #8e8bda;
  --qwen-plan-badge-bg: #ffffff;
  --qwen-plan-badge-fg: #4843d3;
  --qwen-plan-text: #393e58;
  --qwen-plan-text-hover: #191c32;
  --qwen-plan-muted: #697089;
  --qwen-plan-muted-hover: #5b6179;
  --qwen-plan-chevron: #697089;
  --qwen-plan-chevron-hover: #4843d3;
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
  --qwen-plan-capsule-border: #464778;
  --qwen-plan-capsule-border-hover: #8e8bda;
  --qwen-plan-capsule-border-active: #a8a3ff;
  --qwen-plan-badge-bg: #42437e;
  --qwen-plan-badge-fg: #bbb7ff;
  --qwen-plan-text: #d0d2e6;
  --qwen-plan-text-hover: #f1f2ff;
  --qwen-plan-muted: #a6abc4;
  --qwen-plan-muted-hover: #c3c7dd;
  --qwen-plan-chevron: #a6abc4;
  --qwen-plan-chevron-hover: #bbb7ff;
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
let Icon;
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

const ENDPOINT_KEYS = {
  official: ['endpoint.official', 'endpoint.officialSource'],
  'bailian-cn': ['endpoint.bailian', 'endpoint.bailianSource'],
  split: ['endpoint.split', 'endpoint.splitSource'],
};

function endpointTitle(option) {
  if (option.custom === true) return option.name || translate('endpointCustom');
  const keys = ENDPOINT_KEYS[option.id];
  return keys === undefined ? option.id : translate(keys[0]);
}

function endpointSource(option) {
  if (option.custom === true) return translate('endpointCustomSource');
  const keys = ENDPOINT_KEYS[option.id];
  return keys === undefined ? '' : translate(keys[1]);
}

/** Render a URL with line-break opportunities after dots and before slashes. */
function BreakableURL({ url }) {
  const pieces = String(url ?? '').split(/(?<=\.)|(?<=[a-z0-9])(?=\/)/i);
  const out = [];
  pieces.forEach((piece, index) => {
    if (index > 0) out.push(React.createElement('wbr', { key: `w${index}` }));
    out.push(piece);
  });
  return React.createElement(React.Fragment, null, ...out);
}

/** One endpoint row with a radio, aligned address, and latency test. */
function EndpointRow({ option, active, locked, busy, test, onSelect, onTest }) {
  const title = endpointTitle(option);
  const source = endpointSource(option);
  const status = test?.status;
  const resultText = status === 'ok'
    ? `${test.latencyMs} ms`
    : status === 'fail'
      ? translate('endpointTestFail').replace('{{error}}', () => String(test.error ?? ''))
      : status === 'running'
        ? translate('endpointTesting')
        : '';
  return React.createElement('div', {
    className: `qpu-option${active ? ' is-selected' : ''}${locked ? ' is-locked' : ''}`,
  },
  React.createElement('label', { className: 'qpu-option-main' },
    React.createElement('span', { className: 'qpu-check' },
      React.createElement('input', {
        type: 'radio',
        name: 'qpu-endpoint',
        checked: active,
        disabled: locked || busy === true,
        'aria-label': `${translate('endpointSelect')} ${title}`,
        onChange: () => onSelect(option.id),
      }),
      React.createElement('span', { className: 'qpu-check-mark qpu-check-dot', 'aria-hidden': 'true' })),
    React.createElement('span', { className: 'qpu-endpoint-name' },
      title,
      React.createElement('span', { className: 'qpu-endpoint-source' }, source)),
    React.createElement('code', { className: 'qpu-endpoint-address' },
      React.createElement(BreakableURL, { url: option.baseURL }))),
  React.createElement('div', { className: 'qpu-option-side' },
    resultText === ''
      ? null
      : React.createElement('span', {
        className: `qpu-latency${status === 'ok' ? ' is-ok' : status === 'fail' ? ' is-fail' : ''}`,
        role: 'status',
      }, resultText),
    React.createElement('button', {
      type: 'button',
      className: 'qpu-test',
      title: status === 'running' ? translate('endpointTesting') : translate('endpointTest'),
      'aria-label': `${translate('endpointTest')} ${title}`,
      disabled: status === 'running',
      onClick: () => onTest(option),
    },
    status === 'running'
      ? React.createElement('span', { className: 'qpu-picker-spinner', 'aria-hidden': 'true' })
      : React.createElement(Icon, { name: 'flash' }),
    React.createElement('span', null, translate('endpointTest')))));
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

/** Keep the saved/selected rows in front without disturbing relative order. */
function sortByChecked(models, checked) {
  const picked = new Set(checked);
  return [...models].sort((a, b) => Number(picked.has(b.id)) - Number(picked.has(a.id)));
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
  const [query, setQuery] = React.useState('');
  const [onlySelected, setOnlySelected] = React.useState(false);
  const alive = React.useRef(true);

  React.useEffect(() => {
    alive.current = true;
    return () => { alive.current = false; };
  }, []);

  const apply = React.useCallback((next) => {
    if (!alive.current) return;
    setModels(sortByChecked(next.models, next.checked));
    setChecked(next.checked);
    setChecks({});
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
      setQuery('');
      setOnlySelected(false);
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
      setChecks((current) => ({
        ...current,
        [model.id]: { status: 'error', detail: String(failure?.message ?? failure) },
      }));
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
      setNote(`${translate('testedPrefix')} ${targets.length}/${targets.length}`);
    }
  };

  const save = async () => {
    const target = [...checked];
    setBusy('save');
    try {
      const expected = revision ?? (await readRevision());
      await mutateSettings([{
        op: 'set',
        path: ['providers', ROUTE, 'visibleModels'],
        value: target,
      }], expected);
      if (!alive.current) return;
      setRevision(await readRevision());
      setModels((current) => sortByChecked(current, target));
      setNote(translate('saved'));
    } catch (failure) {
      if (alive.current) setNote(`${translate('failed')}: ${String(failure?.message ?? failure)}`);
    } finally {
      if (alive.current) setBusy(undefined);
    }
  };

  const toggle = (id, next) => {
    setChecked((current) => (next
      ? (current.includes(id) ? current : [...current, id])
      : current.filter((value) => value !== id)));
    setNote(undefined);
  };

  if (phase === 'loading' && models.length === 0) {
    return React.createElement('div', { className: 'qpu-picker-state' },
      React.createElement('span', { className: 'qpu-picker-spinner', 'aria-hidden': 'true' }),
      React.createElement('span', null, translate('loadingModels')));
  }
  if (phase === 'failed' || phase === 'unconfigured' || models.length === 0) {
    const message = phase === 'failed'
      ? `${translate('loadFailed')}${error === '' ? '' : `（${error}）`}`
      : translate(phase === 'unconfigured' ? 'unconfigured' : 'empty');
    return React.createElement('div', { className: 'qpu-picker-state' },
      React.createElement('div', { className: 'qpu-picker-state-copy' },
        React.createElement('span', { className: `qpu-picker-state-title${phase === 'failed' ? ' is-error' : ''}` }, message),
        phase === 'failed' ? React.createElement('span', { className: 'qpu-picker-state-detail' }, translate('loadFailedHint')) : null),
      React.createElement('button', {
        type: 'button', className: 'qpu-action', disabled: busy !== undefined,
        onClick: () => (phase === 'failed' ? load(true) : void refresh()),
      }, busy === 'refresh' ? translate('refreshBusy') : translate('refresh')));
  }

  const frozen = busy !== undefined;
  const picked = checked.length;
  const terms = query.toLowerCase().trim().split(/\s+/).filter(Boolean);
  const matched = models.filter((model) => {
    const version = model.badge === undefined ? '' : badgeText(model.badge);
    const text = [model.name ?? '', model.id ?? '', version].join(' ').toLowerCase();
    return terms.every((term) => text.includes(term));
  });
  const visible = onlySelected ? matched.filter((model) => checked.includes(model.id)) : matched;
  const queryActive = query.trim() !== '';
  const matchedUnpicked = matched.some((model) => !checked.includes(model.id));
  const matchedPicked = matched.some((model) => checked.includes(model.id));

  const selectMatched = () => {
    const ids = new Set(matched.map((model) => model.id));
    setChecked((current) => {
      const next = [...current];
      for (const model of models) {
        if (ids.has(model.id) && !next.includes(model.id)) next.push(model.id);
      }
      return next;
    });
    setNote(undefined);
  };

  const clearMatched = () => {
    const ids = new Set(matched.map((model) => model.id));
    setChecked((current) => current.filter((id) => !ids.has(id)));
    setNote(undefined);
  };

  const header = React.createElement('div', { className: 'qpu-models-top qpu-row qpu-section-head' },
    React.createElement('div', { className: 'qpu-section-intro' },
      React.createElement('div', { className: 'qpu-title' },
        React.createElement('h2', null,
          React.createElement('button', {
            type: 'button',
            className: 'qpu-fold',
            onClick: () => setExpanded((current) => !current),
            'aria-expanded': expanded,
            'aria-controls': 'qpu-model-body',
            title: expanded ? translate('collapse') : translate('expand'),
          },
          React.createElement(Icon, { name: 'stack' }),
          React.createElement('span', { className: 'qpu-section-name' }, translate('title')),
          React.createElement(Icon, { name: 'down', className: 'qpu-arrow' }))),
        React.createElement('span', { className: 'qpu-count', 'aria-live': 'polite' },
          translate('count').replace('{{picked}}', String(picked)).replace('{{total}}', String(models.length)))),
      expanded
        ? React.createElement('p', { className: 'qpu-notice qpu-subtitle' }, translate('hint'))
        : null),
    expanded
      ? React.createElement('div', { className: 'qpu-choice-tools' },
        React.createElement('label', { className: 'qpu-search' },
          React.createElement(Icon, { name: 'search', className: 'qpu-icon-small' }),
          React.createElement('input', {
            type: 'search',
            value: query,
            disabled: frozen,
            placeholder: translate('searchPlaceholder'),
            'aria-label': translate('searchPlaceholder'),
            autoComplete: 'off',
            onChange: (event) => setQuery(event.target.value),
          })),
        React.createElement('label', { className: 'qpu-switch' },
          React.createElement('span', { className: 'qpu-switch-box' },
            React.createElement('input', {
              type: 'checkbox',
              role: 'switch',
              checked: onlySelected,
              disabled: frozen,
              onChange: (event) => setOnlySelected(event.target.checked),
            }),
            React.createElement('span', { className: 'qpu-switch-knob', 'aria-hidden': 'true' })),
          React.createElement('span', null, translate('onlySelected'))))
      : null);

  if (!expanded) {
    return React.createElement('div', { className: 'qpu-picker' }, header);
  }

  const rows = visible.map((model) => {
    const check = checks[model.id] ?? { status: 'idle' };
    const isChecked = checked.includes(model.id);
    const version = model.badge === undefined ? '' : badgeText(model.badge);
    let reviewClass = '';
    let reviewText;
    let reviewTitle;
    if (check.status === 'error') {
      reviewClass = ' is-error';
      reviewText = translate('review.error');
      reviewTitle = check.detail;
    } else if (model.reviewBadge === undefined) {
      reviewText = translate('review.pending');
    } else {
      reviewClass = model.reviewBadge.tone === 'success' ? ' is-ok' : '';
      reviewText = badgeText(model.reviewBadge);
      reviewTitle = check.detail ?? reviewText;
    }
    return React.createElement('div', {
      key: model.id,
      className: `qpu-model${isChecked ? ' is-checked' : ''}`,
    },
    React.createElement('label', { className: 'qpu-model-main' },
      React.createElement('span', { className: 'qpu-check' },
        React.createElement('input', {
          type: 'checkbox',
          checked: isChecked,
          disabled: frozen,
          'aria-label': [model.name ?? model.id, version].filter(Boolean).join(' '),
          onChange: (event) => toggle(model.id, event.target.checked),
        }),
        React.createElement('span', { className: 'qpu-check-mark', 'aria-hidden': 'true' },
          React.createElement(Icon, { name: 'tick' }))),
      React.createElement('span', { className: 'qpu-identity' },
        React.createElement('span', { className: 'qpu-model-name', title: model.id },
          model.name ?? model.id,
          version === '' ? null : React.createElement('span', { className: 'qpu-version' }, version)),
        React.createElement('span', { className: 'qpu-model-id', title: model.id }, model.id))),
    React.createElement('span', { className: 'qpu-review' + reviewClass, title: reviewTitle }, reviewText),
    React.createElement('button', {
      type: 'button',
      className: 'qpu-test',
      title: check.detail ?? translate('check'),
      disabled: frozen || check.status === 'running',
      onClick: () => void testOne(model),
    }, check.status === 'running' ? translate('checking') : translate('check')));
  });

  const body = React.createElement('div', { id: 'qpu-model-body' },
    React.createElement('div', {
      className: 'qpu-scroll', role: 'region', 'aria-label': translate('title'), tabIndex: 0,
    },
    React.createElement('div', { className: 'qpu-model-grid' },
      visible.length === 0
        ? React.createElement('p', { className: 'qpu-model-empty' },
          onlySelected && picked === 0 ? translate('emptyOnlySelected') : translate('emptyFilter'))
        : rows)),
    React.createElement('div', { className: 'qpu-row qpu-footer' },
      React.createElement('div', { className: 'qpu-actions' },
        React.createElement('button', {
          type: 'button', className: 'qpu-control',
          disabled: frozen || !matchedUnpicked,
          onClick: selectMatched,
        }, queryActive ? translate('selectAllMatched') : translate('selectAll')),
        React.createElement('button', {
          type: 'button', className: 'qpu-control',
          disabled: frozen || !matchedPicked,
          onClick: clearMatched,
        }, queryActive ? translate('clearAllMatched') : translate('clearAll')),
        React.createElement('span', { className: 'qpu-vr', 'aria-hidden': 'true' }),
        React.createElement('button', {
          type: 'button', className: 'qpu-control', disabled: frozen,
          onClick: () => void refresh(),
        },
        React.createElement(Icon, { name: 'reload', className: 'qpu-icon-small' }),
        React.createElement('span', null, busy === 'refresh' ? translate('refreshBusy') : translate('refresh'))),
        React.createElement('button', {
          type: 'button', className: 'qpu-control',
          disabled: frozen || picked === 0,
          onClick: () => void testPicked(),
        },
        React.createElement(Icon, { name: 'pulse' }),
        React.createElement('span', null, busy === 'test' ? `${translate('testingPrefix')}…` : translate('testPicked')))),
      React.createElement('div', { className: 'qpu-footer-end' },
        note === undefined ? null : React.createElement('span', { className: 'qpu-picker-note', role: 'status' }, note),
        React.createElement('button', {
          type: 'button', className: 'qpu-action qpu-primary',
          disabled: frozen || picked === 0,
          onClick: () => void save(),
        }, busy === 'save' ? translate('saving') : translate('save')))));

  return React.createElement('div', { className: 'qpu-picker' }, header, body);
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

  const options = remote?.options ?? [];
  const statusNode = status.text === '' || status.kind === 'idle'
    ? null
    : React.createElement('span', {
      className: `qpu-inline-status${status.kind === 'error' ? ' is-error' : ' is-ok'}`,
      role: 'status',
    }, status.text);

  return React.createElement('div', { className: 'qpu-settings' },
    React.createElement('section', { className: 'qpu-card qpu-section' },
      React.createElement('div', { className: 'qpu-row qpu-section-head' },
        React.createElement('div', { className: 'qpu-section-intro' },
          React.createElement('h2', { className: 'qpu-title' },
            React.createElement(Icon, { name: 'server' }),
            React.createElement('span', { className: 'qpu-section-name' }, translate('endpoint'))),
          React.createElement('p', { className: 'qpu-subtitle' },
            translate(locked ? 'endpointPinned' : 'endpointHint')),
          locked && remote?.baseURL
            ? React.createElement('code', { className: 'qpu-pinned-url' }, remote.baseURL)
            : null,
          statusNode),
        React.createElement('div', { className: 'qpu-actions' },
          React.createElement('button', {
            type: 'button', className: 'qpu-action qpu-primary',
            disabled: busy || !canSaveEndpoint(remote, draft),
            onClick: () => void save(),
          }, busy ? translate('saving') : translate('endpointSave')))),
      remote === null
        ? React.createElement('div', { className: 'qpu-picker-state' },
          loadError === ''
            ? React.createElement('span', { className: 'qpu-picker-state-title' }, translate('endpointLoading'))
            : React.createElement('div', { className: 'qpu-picker-state-copy' },
              React.createElement('span', { className: 'qpu-picker-state-title is-error' },
                `${translate('endpointFailed')}：${loadError}`),
              React.createElement('button', {
                type: 'button', className: 'qpu-action', onClick: () => { void loadSettings(); },
              }, translate('endpointRetry'))))
        : React.createElement('div', { className: 'qpu-option-wrap', role: 'radiogroup', 'aria-label': translate('endpoint') },
          ...options.map((option) => React.createElement(EndpointRow, {
            key: option.id,
            option,
            active: draft === option.id,
            locked,
            busy,
            test: tests[option.id],
            onSelect: (id) => { setDraft(id); setStatus({ kind: 'idle', text: '' }); },
            onTest: (item) => void testEndpoint(item),
          })))),
    React.createElement('section', { className: 'qpu-card qpu-models' },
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
  Icon = createIcon(react);
  ctxRef = ctx;
  translate = ctx.locale.bind(LOCALE);
  ctx.effect(() => ctx.locale.register(LOCALE, DICT), 'qwenplan-usage: settings dictionaries');
  ctx.effect(() => insertStyles(), 'qwenplan-usage: model selector accent');
}
