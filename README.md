# dsh-qwenplan-usage

[English](#english) | [中文](#中文)

<a id="english"></a>
## English

DeepSeek Harness (DSH) plugin that combines Qwen Token Plan quota with the Qwen
AI Cloud (China) Token Plan provider: a sidebar credit widget with device-code
authorization, a composer credit ring, the `qwenai-cloud-cn` LLM route with
model selection and endpoint choice, per-model Auto review checks, and
subscription web search.

The bundled provider requires DSH 0.3.0 RC (`>=0.3.0-rc.1 <0.3.1-0`). Users
still on DSH 0.2 should keep the previous usage-only release.

### Install

```bash
dsh plugin add dsh-qwenplan-usage
```

Or install it with `plugin_manager` (`install_bundle target=github:yangecool/dsh-qwenplan-usage`, or a local directory).

### Migrating from `dsh-plugin-qwenai-cloud-cn`

- Disable the standalone `dsh-plugin-qwenai-cloud-cn` first so the provider
  route and page styles are not registered twice.
- The existing quota authorization (`qwenplan-usage/session`) and provider
  route id (`qwenai-cloud-cn`) are preserved.
- Copy any custom `providers` / `webSearch` settings from the old row into the
  `qwenplan-usage` entry, but never copy secrets. Model keys stay in DSH's
  credential store (`QWENCLOUD_TOKEN_PLAN_API_KEY` or another configured
  credential reference).
- First use of the model features: open **Qwen Token Plan → Settings** in the
  sidebar and save an endpoint to create the provider profile, then set
  `QWENCLOUD_TOKEN_PLAN_API_KEY` (an `sk-sp-` Token Plan key) through DSH's
  credential manager and refresh the model list.

### Features

- **Sidebar usage panel**: plan, remaining days, monthly usage bar,
  remaining/total, reset time, and booster packs.
- **Composer credit ring**: remaining credit at a glance; its popover shows the
  plan, remaining credit, reset time, boosters, and refresh, and opens the full
  usage page.
- **Device-code authorization**: the host shows one
  `account.qianwenai.com` link; after approval on any phone or browser the page
  refreshes automatically within two seconds.
- **Model gating**: only sessions on the Qwen provider route show the credit
  ring; Grok sessions show Grok's own ring.
- **Qwen AI Cloud (China) Token Plan provider**: the `qwenai-cloud-cn` route on
  the `llm` seam speaks Chat Completions to the plan's compatible-mode
  endpoint, with per-family reasoning levels, live model discovery from
  `GET /models`, and Auto review-safe answers.
- **Sidebar settings**: model endpoint cards for the official domain
  `token-plan.maas.qianwenaiapi.com` and Beijing
  `token-plan.cn-beijing.maas.aliyuncs.com` (both use the same
  `QWENCLOUD_TOKEN_PLAN_API_KEY`; quota authorization is unchanged). Each
  endpoint card has a lightning button that measures latency and reports
  failures; custom endpoints can be added as cards. Pick the models visible in
  the chat selector, refresh the list, and run per-model Auto review checks.
  The same endpoint/model panel is embedded in DSH's **Settings → Models**
  provider card and stays in sync with the sidebar tab; the model rows show
  the model id and snapshot tag so dated DeepSeek snapshots remain
  distinguishable.
- **Subscription web search**: one side request to the plan's Responses
  endpoint with the server-side `web_search` tool; it stays out of the main
  chat request and steps aside inside sessions on another provider route.

### Quota authorization

1. Click the Qwen icon in the sidebar, or the credit ring beside the composer.
2. Press **Connect**, copy the link, and open it in any browser to sign in to
   your Qwen account.
3. After approval, return to DSH; the page shows the quota automatically.

The authorization token stays in the local DSH credential store
(`qwenplan-usage/session`), is only sent to `*.qianwenai.com`, is never sent to
the browser, and is never logged.

### Data sources

Quota comes from the Qwen Token Plan gateway (the same endpoints the official
CLI uses):

```
device flow       https://t.qianwenai.com/cli/device/{code,token}
derived token     POST https://cli.qianwenai.com/data/v2/api.json  (GenerateCLIAccessToken)
usage/plan/quota  POST https://cs-data.qianwenai.com/cli/api.json  (BroadScopeAspnGateway)
boosters          POST https://cli.qianwenai.com/data/v2/api.json  (DescribeFrInstances)
```

Model traffic goes to the selected Token Plan host:
`https://token-plan.maas.qianwenaiapi.com/compatible-mode/v1` (official) or
`https://token-plan.cn-beijing.maas.aliyuncs.com/compatible-mode/v1`
(Beijing). Both hosts use the same `QWENCLOUD_TOKEN_PLAN_API_KEY`; there is no
automatic credential adoption across hosts. Custom endpoint cards may be added
from the settings panel, and each endpoint card can be latency-tested.

The quota protocol logic is ported from the official
[`@qianwenai/qianwen-cli`](https://github.com/QianWen-AI/qianwen-cli) v1.12.0
(Apache-2.0); the provider implementation and tests came from
`dsh-plugin-qwenai-cloud-cn` (MIT). See [`NOTICE`](./NOTICE).

### Configuration

All quota keys are optional and can be overridden in the plugin configuration or
`cordis.patch.yml`:

| Key | Default | Meaning |
| --- | --- | --- |
| `authUrl` | `https://t.qianwenai.com` | device flow base URL |
| `apiUrl` | `https://cli.qianwenai.com` | derived token / boosters base URL |
| `csDataUrl` | `https://cs-data.qianwenai.com` | quota gateway base URL |
| `commodityCode` | `sfm_tokenplansolo_public_cn` | personal plan |
| `addonCode` | `sfm_tokenplanteamsaddon_dp_cn` | booster pack |
| `cacheMs` | `60000` | quota cache |
| `pollMs` | `15000` | ready-state poll interval |
| `timeoutMs` | `20000` | single upstream timeout |
| `userAgent` | `qwen-cli/1.12.0` | aligned with the ported CLI baseline |

Provider settings live under `providers.<route>` (route id `qwenai-cloud-cn`)
and `webSearch`. The sidebar settings card edits `tokenPlanEndpoint` and
`visibleModels`; explicit custom `baseURL` or `credentialSources` settings are
not overridden by the sidebar:

```yaml
- id: qwenplan-usage
  name: 'dsh-qwenplan-usage'
  config:
    providers:
      qwenai-cloud-cn:
        displayName: Qwen AI Cloud (China) Token Plan
        apiKeyEnv: QWENCLOUD_TOKEN_PLAN_API_KEY
        tokenPlanEndpoint: official # or bailian-cn, or a custom endpoint id
        customEndpoints: # optional custom endpoint cards added from the UI
          - id: mirror
            name: Company mirror
            baseURL: https://mirror.example/compatible-mode/v1
        visibleModels:
          - qwen3.8-flash
        # baseURL / credentialSources / models / timeoutMs / headers: advanced overrides
    webSearch:
      enabled: true
      model: qwen3.8-flash
```

### Development

```bash
npm test              # unit/integration tests against local fake upstreams
npm run build:client  # rebuild lib/client.js from src/client/
npm run check         # node --check on the host and client bundles
```

Layout:

- `lib/index.js`: host entry (Config and service wiring)
- `lib/host/api.js`, `auth.js`, `parse.js`, `session.js`, `errors.js`: usage
  protocol, device flow, parsing, and authorization state
- `lib/host/routes.js`: same-origin routes under `/qwenplan-usage`
  (`status`, `connect`, `cancel`, `sign-out`, and `provider/*`)
- `lib/host/http.js`: shared JSON/origin/body route helpers
- `lib/host/llm/`: provider adapter, config, endpoint cards, built-in
  catalog, discovery, models.dev lookup, stream translation, Auto review fold,
  and probe
- `lib/host/persist.js`, `websearch.js`: Auto review result persistence and
  subscription web search
- `src/client/index.js`: client module-loader entry
- `src/client/usage.js`: sidebar panel, usage page, composer ring, settings tab
- `src/client/provider.js`: endpoint cards, latency test, model picker,
  Settings → Models provider-card panel, and composer styling
- `tests/host/`, `tests/client/`: host and client unit tests
- `scripts/build-client.mjs`, `scripts/test-upstream.mjs`: client build and
  local fake gateways

### License

MIT. `assets/qwen-logo.svg`: Qwen logo, Mr. Ibrahem, CC0, via Wikimedia
Commons. Quota protocol logic comes from the Apache-2.0 official CLI and the
provider implementation from MIT `dsh-plugin-qwenai-cloud-cn`; see
[`NOTICE`](./NOTICE).

<a id="中文"></a>
## 中文

DeepSeek Harness（DSH）插件，合并千问 Token Plan 额度与千问 AI 云（国内）
Token Plan 供应商：侧边栏额度面板与设备码授权、输入框额度环、`qwenai-cloud-cn`
模型路由及模型/端点选择、逐模型 Auto review 检测，以及订阅联网搜索。

合并版供应商面向 DSH 0.3.0 RC（`>=0.3.0-rc.1 <0.3.1-0`）；仍使用 DSH 0.2 的
配置请暂留旧的纯额度版本。

### 安装

```bash
dsh plugin add dsh-qwenplan-usage
```

或在 `plugin_manager` 里 `install_bundle target=github:yangecool/dsh-qwenplan-usage`，或安装本地目录。

### 从 `dsh-plugin-qwenai-cloud-cn` 迁移

- 先停用独立的 `dsh-plugin-qwenai-cloud-cn`，避免同一供应商路由或页面样式被
  注册两次。
- 原用量授权（`qwenplan-usage/session`）和供应商路由 ID（`qwenai-cloud-cn`）
  保持不变。
- 若原插件有自定义 `providers` / `webSearch` 配置，把相关配置移到
  `qwenplan-usage` 条目下面；不要复制密钥明文。模型密钥仍由 DSH 凭证服务管理
  （`QWENCLOUD_TOKEN_PLAN_API_KEY` 或自定义凭证引用）。
- 首次使用模型功能：在侧栏打开 **千问 Token Plan → 设置** 保存端点以创建供应商
  配置，再通过 DSH 原生凭证管理设置 `QWENCLOUD_TOKEN_PLAN_API_KEY`（Token Plan
  的 `sk-sp-` 密钥），然后刷新模型列表。

### 功能

- **侧边栏用量面板**：套餐、剩余天数、月用量条、剩余/总量、重置时间、加油包列表。
- **输入框额度环**：剩余额度一眼可见；点开浮窗显示套餐、剩余、重置、加油包、刷新，
  点击切到完整用量页。
- **设备码授权**：宿主只打印一条 `account.qianwenai.com` 链接，在任意手机或浏览器
  确认后，页面 2 秒内自动刷新。
- **模型门控**：只有 Qwen 路由的会话才显示额度环，Grok 会话显示 Grok 自己的环。
- **千问 AI 云（国内）Token Plan 供应商**：`qwenai-cloud-cn` 路由挂在 `llm` 服务上，
  以 Chat Completions 访问套餐专用兼容端点，按模型族声明思考档位，通过
  `GET /models` 在线发现模型，并提供 Auto review 安全的回答形态。
- **侧栏设置**：以端点卡片展示官方域名 `token-plan.maas.qianwenaiapi.com` 与北京
  `token-plan.cn-beijing.maas.aliyuncs.com`（共用同一个 `QWENCLOUD_TOKEN_PLAN_API_KEY`，
  额度与设备授权不变）；每张端点卡片上有闪电按钮，点击测延时并反馈失败原因；
  也可以手动添加自定义端点卡片。勾选对话选择器可见的模型，刷新列表，并逐模型检测
  Auto review。同一套端点/模型面板也内嵌在 DSH **设置 → 模型** 的供应商卡片中，
  与侧栏设置标签页实时同步；模型行会显示模型 ID 与快照版本号，便于区分 DeepSeek
  的多个日期快照。
- **订阅联网搜索**：通过套餐 Responses 端点的一次侧请求使用服务端 `web_search` 工具，
  不进入主对话请求；在其他供应商路由的会话中自动让位。

### 额度授权

1. 点侧边栏的 Qwen 图标，或输入框旁的额度环。
2. 点“连接”，复制弹出的链接，在**任意浏览器**打开并登录千问账号。
3. 确认后回到 DSH，页面自动显示额度。

授权令牌只保存在本机 DSH 凭据库（`qwenplan-usage/session`），只用于向
`*.qianwenai.com` 发请求；不会下发到浏览器，也不会写日志。

### 数据来源

额度来自千问 Token Plan 自己的网关（与官方 CLI 相同）：

```
device flow      https://t.qianwenai.com/cli/device/{code,token}
派生访问令牌     POST https://cli.qianwenai.com/data/v2/api.json  (GenerateCLIAccessToken)
额度/套餐/配额    POST https://cs-data.qianwenai.com/cli/api.json  (BroadScopeAspnGateway)
加油包           POST https://cli.qianwenai.com/data/v2/api.json  (DescribeFrInstances)
```

模型流量发往选定的 Token Plan 主机：
`https://token-plan.maas.qianwenaiapi.com/compatible-mode/v1`（官方）或
`https://token-plan.cn-beijing.maas.aliyuncs.com/compatible-mode/v1`（北京）。
两个主机共用同一个 `QWENCLOUD_TOKEN_PLAN_API_KEY`，不会自动跟随其他主机凭证；
可在设置面板手动添加自定义端点卡片，并对每张卡片测速。

额度协议逻辑移植自官方
[`@qianwenai/qianwen-cli`](https://github.com/QianWen-AI/qianwen-cli) v1.12.0
（Apache-2.0）；供应商实现与测试来自 `dsh-plugin-qwenai-cloud-cn`（MIT）。
详见 [`NOTICE`](./NOTICE)。

### 配置

额度相关键全部可选，可在插件配置或 `cordis.patch.yml` 里覆盖：

| 键 | 默认 | 说明 |
| --- | --- | --- |
| `authUrl` | `https://t.qianwenai.com` | device flow 基址 |
| `apiUrl` | `https://cli.qianwenai.com` | 派生令牌 / 加油包基址 |
| `csDataUrl` | `https://cs-data.qianwenai.com` | 额度网关基址 |
| `commodityCode` | `sfm_tokenplansolo_public_cn` | 个人版套餐 |
| `addonCode` | `sfm_tokenplanteamsaddon_dp_cn` | 加油包 |
| `cacheMs` | `60000` | 额度缓存 |
| `pollMs` | `15000` | 就绪态轮询间隔 |
| `timeoutMs` | `20000` | 单次上游超时 |
| `userAgent` | `qwen-cli/1.12.0` | 与移植基线对齐 |

供应商配置位于 `providers.<route>`（路由 ID `qwenai-cloud-cn`）和 `webSearch`。
侧栏设置卡片编辑 `tokenPlanEndpoint` 与 `visibleModels`；显式配置的自定义
`baseURL` 或 `credentialSources` 不被侧栏覆盖：

```yaml
- id: qwenplan-usage
  name: 'dsh-qwenplan-usage'
  config:
    providers:
      qwenai-cloud-cn:
        displayName: Qwen AI Cloud (China) Token Plan
        apiKeyEnv: QWENCLOUD_TOKEN_PLAN_API_KEY
        tokenPlanEndpoint: official # 或 bailian-cn，或自定义端点 id
        customEndpoints: # 可选：从界面添加的自定义端点卡片
          - id: mirror
            name: 公司中转
            baseURL: https://mirror.example/compatible-mode/v1
        visibleModels:
          - qwen3.8-flash
        # baseURL / credentialSources / models / timeoutMs / headers: 高级覆盖
    webSearch:
      enabled: true
      model: qwen3.8-flash
```

### 开发

```bash
npm test              # 单元/集成测试，全部打在本地假上游上，不碰真网络
npm run build:client  # 从 src/client/ 重建 lib/client.js
npm run check         # 对宿主与客户端产物运行 node --check
```

目录：

- `lib/index.js`：宿主入口（Config 与服务接线）
- `lib/host/api.js`、`auth.js`、`parse.js`、`session.js`、`errors.js`：额度协议、
  device flow、解析与授权状态机
- `lib/host/routes.js`：`/qwenplan-usage` 下的同源路由（`status`、`connect`、
  `cancel`、`sign-out` 及 `provider/*`）
- `lib/host/http.js`：JSON / 同源 / 请求体路由工具
- `lib/host/llm/`：供应商适配器、配置、端点卡片、内置模型表、模型发现、
  models.dev 查询、流转换、Auto review 折叠与探测
- `lib/host/persist.js`、`websearch.js`：Auto review 结果持久化与订阅联网搜索
- `src/client/index.js`：客户端模块加载入口
- `src/client/usage.js`：侧边栏面板、用量页、额度环与设置标签页
- `src/client/provider.js`：端点卡片、测速、模型选择器、设置→模型供应商卡片面板与输入框样式
- `tests/host/`、`tests/client/`：宿主与客户端单元测试
- `scripts/build-client.mjs`、`scripts/test-upstream.mjs`：客户端构建与本地假网关

### 许可

MIT。`assets/qwen-logo.svg`：Qwen logo，Mr. Ibrahem，CC0，via Wikimedia
Commons；额度协议逻辑来自 Apache-2.0 的官方 CLI，供应商实现来自 MIT 的
`dsh-plugin-qwenai-cloud-cn`，见 [`NOTICE`](./NOTICE)。
