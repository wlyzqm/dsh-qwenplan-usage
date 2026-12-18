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
    split: '分流域名',
    official: '官方域名',
    endpointHint: '只切换模型请求；额度查询与授权不变。密钥仍由 DSH 凭证管理。',
    endpointPinned: '已通过配置指定自定义端点或凭证来源；这里不会覆盖。',
    endpointFailed: '无法读取端点设置',
    unconfigured: '尚未配置供应商。保存端点或到 DSH 模型设置配置后可选择模型。',
    title: '对话里可选的模型',
    summaryPrefix: '已选',
    hint: '至少选择一个模型；只有勾选的模型会出现在对话选择器里。',
    collapse: '收起',
    expand: '展开',
    refresh: '刷新列表',
    refreshBusy: '刷新中…',
    testPicked: '检测已选',
    testingPrefix: '检测中',
    save: '保存',
    saving: '保存中…',
    saved: '已保存',
    failed: '保存失败',
    loadFailed: '读取模型列表失败',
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
    split: 'Split domain',
    official: 'Official domain',
    endpointHint: 'Applies to model requests only; authorization and quota are unchanged. DSH manages the key.',
    endpointPinned: 'This profile has a custom endpoint or credential source; it is not overridden here.',
    endpointFailed: 'Could not read endpoint settings',
    unconfigured: 'Set up the provider by saving an endpoint or using DSH Models settings.',
    title: 'Models offered in chat',
    summaryPrefix: 'picked',
    hint: 'Select at least one model. Only checked models appear in the chat selector.',
    collapse: 'Collapse',
    expand: 'Expand',
    refresh: 'Refresh list',
    refreshBusy: 'Refreshing…',
    testPicked: 'Check picked',
    testingPrefix: 'Checking',
    save: 'Save',
    saving: 'Saving…',
    saved: 'Saved',
    failed: 'Save failed',
    loadFailed: 'Could not load the model list',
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

/** Read JSON from one same-origin route. */
async function getJson(path) {
  const response = await fetch(path, { credentials: 'same-origin', headers: { accept: 'application/json' } });
  if (!response.ok) throw new Error(`HTTP ${response.status}`);
  return response.json();
}

/** Post JSON to one same-origin route. */
async function postJson(path, body) {
  const response = await fetch(path, {
    method: 'POST',
    credentials: 'same-origin',
    headers: { accept: 'application/json', 'content-type': 'application/json' },
    body: JSON.stringify(body),
  });
  if (!response.ok) {
    const text = await response.text().catch(() => '');
    throw new Error(text === '' ? `HTTP ${response.status}` : text.slice(0, 160));
  }
  return response.json();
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
    setPhase(next.configured ? 'ready' : 'unconfigured');
  }, []);

  React.useEffect(() => {
    void readPanel(false).then(apply).catch(() => {
      if (alive.current) setPhase('failed');
    });
  }, [apply]);

  const refresh = async () => {
    setBusy('refresh');
    try {
      const next = await readPanel(true);
      apply(next);
      setNote(`${translate('refreshedPrefix')} ${next.models.length}`);
    } catch (error) {
      setNote(`${translate('failed')}: ${String(error?.message ?? error)}`);
    } finally {
      setBusy(undefined);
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
    } catch (error) {
      if (!alive.current) return;
      setChecks((current) => ({ ...current, [model.id]: { status: 'fail', detail: String(error?.message ?? error) } }));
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
    } catch (error) {
      if (alive.current) setNote(`${translate('failed')}: ${String(error?.message ?? error)}`);
    } finally {
      if (alive.current) setBusy(undefined);
    }
  };

  const toggle = (id) => {
    setChecked((current) => (current.includes(id) ? current.filter((value) => value !== id) : [...current, id]));
    setNote(undefined);
  };

  const style = {
    box: {
      minWidth: 0,
      display: 'flex',
      flexDirection: 'column',
      gap: '8px',
      fontSize: '13px',
    },
    head: { display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer', textAlign: 'start', color: 'inherit', font: 'inherit', border: 0, padding: 0, background: 'transparent', minHeight: '32px' },
    chevron: { width: '12px', opacity: 0.7 },
    title: { fontWeight: 600 },
    summary: { opacity: 0.7, fontSize: '12px', marginLeft: 'auto' },
    hint: { opacity: 0.72, fontSize: '12px' },
    grid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 270px), 1fr))',
      gap: '4px 12px',
      maxHeight: 'min(50vh, 380px)',
      overflowY: 'auto',
      padding: '2px 2px 4px',
    },
    // Fixed columns: the name absorbs the slack and truncates, the badge and
    // the action never wrap.
    row: {
      display: 'grid',
      gridTemplateColumns: 'auto minmax(0, 1fr) auto auto',
      alignItems: 'center',
      columnGap: '8px',
      minHeight: '26px',
      minWidth: 0,
    },
    name: { overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', minWidth: 0 },
    badge: (tone) => ({
      fontSize: '11px',
      lineHeight: '18px',
      whiteSpace: 'nowrap',
      overflow: 'hidden',
      textOverflow: 'ellipsis',
      maxWidth: '92px',
      color: tone === 'warning' ? '#c2410c' : 'inherit',
      opacity: tone === 'warning' ? 0.95 : 0.7,
    }),
    test: (status) => ({
      fontSize: '11px',
      lineHeight: '18px',
      border: '1px solid rgba(128,128,128,0.35)',
      borderRadius: '6px',
      padding: '0 7px',
      minWidth: '40px',
      background: 'transparent',
      color: status === 'fail' ? '#c2410c' : status === 'pass' ? '#15803d' : 'inherit',
      cursor: 'pointer',
      whiteSpace: 'nowrap',
      justifySelf: 'end',
    }),
    actions: { display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' },
    button: {
      border: '1px solid rgba(128,128,128,0.45)',
      borderRadius: '8px',
      padding: '3px 10px',
      background: 'transparent',
      color: 'inherit',
      cursor: 'pointer',
      fontSize: '12px',
    },
    note: { opacity: 0.8, fontSize: '12px' },
  };

  if (phase === 'loading') {
    return React.createElement('div', { style: style.box }, translate('title'), ' …');
  }
  if (phase === 'failed' || phase === 'unconfigured' || models.length === 0) {
    return React.createElement('div', { style: style.box },
      React.createElement('span', null, translate(phase === 'failed' ? 'loadFailed' : phase === 'unconfigured' ? 'unconfigured' : 'empty')),
      React.createElement('button', { type: 'button', className: 'qpu-ghost', disabled: busy !== undefined,
        onClick: () => void refresh() }, busy === 'refresh' ? translate('refreshBusy') : translate('refresh')));
  }

  const picked = checked.length;
  const header = React.createElement('button', {
    type: 'button',
    style: style.head,
    onClick: () => setExpanded((current) => !current),
    'aria-expanded': expanded,
    title: expanded ? translate('collapse') : translate('expand'),
  },
  React.createElement('span', { style: style.chevron }, expanded ? '▾' : '▸'),
  React.createElement('span', { style: style.title }, translate('title')),
  React.createElement('span', { style: style.summary },
    `${translate('summaryPrefix')} ${picked} / ${models.length}`));

  if (!expanded) return React.createElement('div', { style: style.box }, header);

  return React.createElement('div', { style: style.box },
    header,
    React.createElement('div', { style: style.hint }, translate('hint')),
    React.createElement('div', { style: style.grid },
      ...models.map((model) => {
        const check = checks[model.id] ?? { status: 'idle' };
        const badge = model.reviewBadge ?? model.badge;
        return React.createElement('div', { key: model.id, style: style.row, className: 'qpu-model-row' },
          React.createElement('input', {
            type: 'checkbox',
            checked: checked.includes(model.id),
            onChange: () => toggle(model.id),
            'aria-label': model.name ?? model.id,
          }),
          React.createElement('span', { style: style.name, title: model.id }, model.name ?? model.id),
          badge === undefined
            ? null
            : React.createElement('span', { style: style.badge(badge.tone), className: 'qpu-model-badge' }, badgeText(badge)),
          React.createElement('button', {
            type: 'button',
            style: style.test(check.status), className: 'qpu-model-test',
            title: check.detail ?? translate('check'),
            disabled: busy === 'test' || check.status === 'running',
            onClick: () => void testOne(model),
          }, check.status === 'running'
            ? '…'
            : check.status === 'pass' ? '✓' : check.status === 'fail' ? '✗' : translate('check')),
        );
      })),
    React.createElement('div', { style: style.actions },
      React.createElement('button', {
        type: 'button', className: 'qpu-ghost', disabled: busy !== undefined, onClick: () => void refresh(),
      }, busy === 'refresh' ? translate('refreshBusy') : translate('refresh')),
      React.createElement('button', {
        type: 'button', className: 'qpu-ghost', disabled: busy !== undefined || picked === 0, onClick: () => void testPicked(),
      }, busy === 'test' ? `${translate('testingPrefix')}…` : translate('testPicked')),
      React.createElement('button', {
        type: 'button', className: 'qpu-ghost', disabled: busy !== undefined || picked === 0, onClick: () => void save(),
      }, busy === 'save' ? translate('saving') : translate('save')),
      note === undefined ? null : React.createElement('span', { style: style.note, role: 'status' }, note),
    ),
  );
}


async function mutateSettings(operations, revision) {
  const result = await ctxRef.remote.settings.mutate(NS, operations, revision);
  if (result?.ok === false) throw new Error(result.error?.message ?? result.error?.code ?? translate('failed'));
}

export function attachProviderUi(ctx, react) {
  React = react;
  ctxRef = ctx;
  translate = ctx.locale.bind(LOCALE);
  ctx.effect(() => ctx.locale.register(LOCALE, DICT), 'qwenplan-usage: settings dictionaries');
  ctx.effect(() => insertStyles(), 'qwenplan-usage: model selector accent');
}

export function ProviderSettings() {
  const [remote, setRemote] = React.useState(null);
  const [draft, setDraft] = React.useState('');
  const [busy, setBusy] = React.useState(false);
  const [status, setStatus] = React.useState('');
  React.useEffect(() => {
    let active = true;
    getJson('/qwenplan-usage/provider/settings').then((body) => {
      if (active) { setRemote(body); setDraft(body.endpoint); }
    }).catch(() => { if (active) setStatus(translate('endpointFailed')); });
    return () => { active = false; };
  }, []);
  const save = async () => {
    setBusy(true);
    setStatus('');
    try {
      await mutateSettings([{ op: 'set', path: ['providers', ROUTE, 'tokenPlanEndpoint'], value: draft }], await readRevision());
      setRemote((current) => ({ ...current, endpoint: draft, configured: true, endpointExplicit: true }));
      setStatus(translate('saved'));
    } catch (error) {
      setStatus(`${translate('failed')}: ${String(error?.message ?? error)}`);
    } finally { setBusy(false); }
  };
  const hostLabels = [
    ['split', 'token-plan.maas.qianwenai.com'],
    ['official', 'token-plan.maas.qianwenaiapi.com'],
  ];
  return React.createElement('div', { className: 'qpu-settings' },
    React.createElement('section', { className: 'qpu-card' },
      React.createElement('h2', { className: 'qpu-card-title' }, translate('endpoint')),
      React.createElement('div', { className: 'qpu-notice' }, translate(remote?.endpointManaged === false ? 'endpointPinned' : 'endpointHint')),
      React.createElement('label', { className: 'qpu-endpoint-label' }, translate('endpoint'),
        React.createElement('select', { className: 'qpu-select', value: draft, disabled: !remote || busy || remote.endpointManaged === false,
          onChange: (event) => { setDraft(event.target.value); setStatus(''); } },
          !remote && React.createElement('option', { value: '' }, '…'),
          ...hostLabels.map(([value, host]) => React.createElement('option', { key: value, value }, `${translate(value)} · ${host}`)))),
      React.createElement('div', { className: 'qpu-actions' },
        React.createElement('button', { type: 'button', className: 'qpu-button', onClick: save,
          disabled: !remote || busy || remote.endpointManaged === false || (remote.configured && remote.endpointExplicit && remote.endpoint === draft) },
          translate(busy ? 'saving' : 'save')),
        React.createElement('span', { className: 'qpu-notice', role: 'status' }, status))),
    React.createElement('section', { className: 'qpu-card' },
      React.createElement(ModelPicker, { key: remote ? `${remote.endpoint}:${remote.configured}:${remote.endpointExplicit}` : 'default' })));
}
