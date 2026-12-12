---
title: "30 个 ADE 工具分类与比较：多数只是编排已有 CLI 的壳"
date: "2026-12-06"
category: "技术调研"
verdictLabel: "绿灯 10、黄灯 17、红灯 3：多数只是编排已有 CLI 的壳"
summary: "一张 30 个 ADE 工具的梯队榜截图，逐个核实后发现约 20 个只是编排已有 Claude Code / Codex 等 CLI 的壳；按共性分入 3 大类 7 个亚类后，同类之间的差异才是选型依据：绿灯 10、黄灯 17、红灯 3，首选免费开源的 T3 Code。"
---

# 30 个 ADE 工具分类与比较调研报告

## 摘要

**结论：绿灯 10、黄灯 17、红灯 3——多数只是编排已有 CLI 的壳。**一张 30 个 ADE（智能体开发环境）工具的梯队榜截图，逐个核实后发现：约 20 个并不自带模型，只是编排你已有的 Claude Code、Codex、Cursor 等 CLI 的桌面 / 终端工作台；真正自带智能体与模型的只有少数。第一版报告只罗列了参数，结论近乎「都差不多、随便选」；本版按筛选报告方法论重做——先筛清每个工具的硬特性，再按共性高低分组、写清每类共性，重点比较同类工具在共性之外的差异。结论不是「随便选一个」：每个亚类内部都有明确的取舍点，选错亚类比选错工具代价更大。给已在用 Muse、Mistral Vibe CLI、Kilo 免费模型的独立开发者，首选免费开源的 T3 Code。

<figure class="investigation-figure">
  <img src="/investigations/ade-tier-list.png" alt="用户提供的 30 个 ADE 工具图标阵列截图（梯队榜）" />
  <figcaption>用户提供的 ADE 梯队榜原图：5 行 30 个工具</figcaption>
</figure>

**核查日期：2026-12-06（北京时间）。所有定价均为该日期前后从官网/定价页或可信二手核查中读取，价格随时会变，购买前请以官网定价页为准。**
**研究方法：以公开检索为主，交叉核对官网、文档、GitHub 与多家评测；未做逐一安装实测。查不到的写「无法核实」，不编造。**

## 方法说明

这是一份工具筛选报告，方法分三步：

1. **筛特性**：先把 30 个工具逐个拆成可核查的硬特性——平台、开源协议、移动端、运行位置、排程 / 自动化、接入规模、计费方式（见「特性矩阵」），而不是只记一句话定位。
2. **按共性分组**：共性高的归为一类。划分维度是：是否自带智能体 / 模型（自带 vs 只编排别人的）、运行位置（本地 vs 云端）、核心用途（写码 vs 管任务）。30 个工具归入 3 大类、7 个亚类；每个亚类先写清成员的共性。
3. **比类内差异**：分析重点放在同类工具在共性之外的差异上——差异才是选型的依据。每个亚类都有一段类内差异分析，每个工具都有一条「与同类比」。

两个前提提醒：

- 比较这些工具时，「免费」多半只意味着「壳免费」——编排类工具本身 $0，但模型费（订阅 / API）另付。
- 约 20 个工具并不自带模型，只是编排你已有的 Claude Code、Codex、Cursor 等 CLI 的桌面 / 终端工作台；真正自带智能体与模型的只有少数。

选型三步走：第一步定类别 → 第二步定亚类 → 第三步按差异点定（详见「分类」一节）。

## 结论先行：红绿灯

### 🟢 绿灯 — 经过市场验证的主流产品（10 个）

Devin、Amp、Factory、Codex App、Claude Desktop、Antigravity、Grok Build、Orca、T3 Code、Paradev。

理由：或为大厂官方（OpenAI / Anthropic / Google / xAI），或融资高（Devin $48B 估值报道、Paradev $11.5M seed、Amp 分拆后盈利自述），或开源 stars 高且更新极频（Orca v1.4.28x、T3 Code 45k–52k stars）。

### 🟡 黄灯 — 新锐但值得关注（17 个）

Capy、Traycer、Paseo、Emdash、Herdr、Cloudroom、Cmux、Nimbalyst、Replicas、Synara、Zeron、bb、Monocode、Diri、Tern、super.eng、Gas Town。

理由：产品真实存在、持续更新、有明确差异化，但或为个人 / 小团队、或 2026 年新出、或平台受限（仅 Mac）、或商业模式未定，需观望 3–6 个月再决定是否主力投入。

### 🔴 红灯 — 信息极少、疑似炒作或已停滞（3 个）

- **Conductor**：2026-11-04 被 Meta 收购，云服务 2026-11-20 关闭，本地 App 2027 年初停更。证据：https://tooldirectory.ai/tools/conductor ；https://www.aiignitions.com/conductor-review
- **Vibe Kanban**：Bloop 2026-04-10 宣布关停，订阅终止、云功能 30 天后移除，转为社区维护开源；定价页仍显示 Pro $30/月，与关停公告矛盾。证据：https://termdex.dev/tools/vibe-kanban ；https://effecthub.net/ai/vibe-kanban
- **Claude Squad**：功能极简且迭代放缓（最新 release v1.0.20 为 2026-08-20，近 4 个月无新版），虽仍有提交（2026-11-13），但无商业支持、无路线图，不建议作为长期主力。证据：https://innfactory.ai/en/ai-harness/claude-squad/ ；https://termdex.dev/tools/claude-squad
- **另需警惕（非红灯但要标注）**：Gas Town 原版作者自述「已退役」、Tern 公司信息不透明、Grok Build 名称歧义（Cursor 更名）、Factory 免费版存在新旧核查出入。

## 特性矩阵：每个工具的硬特性

分类看共性，选型看特性。这张表把每个工具拆成七项可核查的硬特性——平台、开源协议、移动端、运行位置、排程 / 自动化、接入规模、计费方式。同类工具在哪几列上不一样，就是它们真正的分界线。「—」表示本次调研未提及，不等于没有（见文末无法核实清单）。

| 工具 | 平台 | 开源协议 | 移动端 | 运行位置 | 排程 / 自动化 | 接入规模 | 计费方式 |
|---|---|---|---|---|---|---|---|
| Synara | Win / Mac / Linux | MIT | iOS（付费） | 本地 + headless | — | 10 个智能体 | 免费 + Alto 订阅 |
| Capy | Web + 桌面三平台 | 闭源 | 手机浏览器 | 云端微 VM | — | BYO 多厂商 | 订阅 + 机器分钟 |
| Zeron | Win / Mac / Linux | MIT | Android / iOS | 本地（可 VPS 常驻） | — | 8+ 智能体 | 免费开源 |
| bb | Mac 为主 | MIT | iOS（未核实） | 本地 | 有 | 7+ 智能体 | 免费开源 |
| T3 Code | Win / Mac / Linux | MIT | iOS / Android | 本地 | — | 7 个智能体 | 免费开源 |
| Paseo | 桌面 / Web / 移动 | Apache-2.0 | iOS / Android | 本地自托管 | — | 7+ 智能体 | 免费开源 |
| Monocode | Win / Mac / Linux | MIT | iPhone（beta） | 本地 + 远程 host | 实验性 | 11 个智能体 | 免费开源 |
| super.eng | Mac / Linux | 闭源 | iPhone（TestFlight） | 本地 + SSH 远程 | — | 18 个智能体 | 免费（赞助） |
| Orca | Win / Mac / Linux | MIT | iOS / Android | 本地 + headless | — | 数十个智能体 | 免费开源 |
| Diri | Mac 为主 | AGPL-3.0 | — | 本地 | 有 | 22 个智能体 | 免费开源 |
| Traycer | Win / Mac / Linux | 开源（协议未注明） | 有 | 本地 + 云同步 | — | 22 个提供方 | 免费 + 订阅 / credits |
| Grok Build | CLI + 桌面三平台 | CLI 开源 Apache-2.0 | iOS | 本地 + 云端 | — | 自研 Grok | X 订阅 |
| Codex App | Win / Mac / Linux | CLI 开源 Apache-2.0 | iOS | 本地 + 云端 | — | 自研 GPT | ChatGPT 订阅 |
| Emdash | Win / Mac / Linux | Apache-2.0 | — | 本地 + SSH 远程 | 有 | 34 个智能体 | 免费开源 |
| Paradev | Mac / Linux | MIT | iOS / Android（Pro） | 本地 + 云 workspace | 有 | 12+ 智能体 | 免费 + 订阅 |
| Tern | 仅 Mac | 闭源 | iPhone（未核实） | 本地 | — | 16 个智能体 | 免费 |
| Cmux | 仅 Mac | GPL-3.0（客户端） | iOS（Pro） | 本地 + 云 VM | — | 30+ 智能体 | 免费 + 订阅 |
| Cloudroom | Win / Mac / Linux | Apache-2.0 | 移动 Web | 本地 + 云端沙箱 | — | 云端 10 个 | 免费 + credits |
| Conductor | 仅 Mac | 闭源 | iOS（Pro） | 本地 | — | 4 个智能体 | 已停售 |
| Herdr | Win / Mac / Linux | Apache-2.0 | iOS / Android | 本地（后台常驻） | — | 22 个智能体 | 免费开源 |
| Claude Desktop | Mac / Win | 闭源 | iOS / Android | 本地 + 云端 | 有（Cowork） | 自研 Claude | 订阅 |
| Devin | Web + 桌面三平台 | 闭源 | — | 云端 VM | — | 自研 + 多模型 | 订阅 + 按量 |
| Amp | Mac / Win + Web | 闭源 | iOS / Android | 远程 orbs | 有 | 120 个模型 | 免费 + 按算力 |
| Factory | Mac / Win | 闭源 | 移动会话同步 | 本地 + 云端 | — | 多模型 + BYOK | 订阅 |
| Replicas | Web / 桌面 / 移动 | 闭源 | iOS / Android | 云端 VM | 集成触发 | 7+ 智能体 | 按 VM 分钟 |
| Nimbalyst | Win / Mac / Linux | MIT | iOS | 本地 | — | 2–4 个智能体 | 个人免费 |
| Gas Town | CLI 三平台 / Docker | MIT | — | 本地 / Kilo 云 | 持续编排 | 11 个预设 | 免费 / 按小时 |
| Claude Squad | Mac / Linux | AGPL-3.0 | — | 本地 | — | 6+ 智能体 | 免费开源 |
| Vibe Kanban | Web（本地） | Apache-2.0 | — | 本地 | — | 3+ 智能体 | 已关停 |
| Antigravity | 桌面 / IDE / CLI | 闭源 | — | 本地 + 云端 | 有 | 自研 Gemini | 订阅 |

## 分类：先按共性归类，再看类内差异

划分维度是：是否自带智能体 / 模型（自带 vs 只编排别人的）、运行位置（本地 vs 云端）、核心用途（写码 vs 管任务）。每个亚类先写清成员的共性，再重点写同类之间不一样的地方——差异才是选型的依据。

### 选型三步走

- **第一步 · 定类别**：要不要工具自带智能体？要 → 类别 1；已有 Claude Code / Codex 等 CLI、只缺并行管理 → 类别 2；缺的是任务与文档组织 → 类别 5。
- **第二步 · 定亚类**：类别 1 看绑定：认大厂订阅生态选 1A，要算力计费 / 多模型选 1B。类别 2 看工作形态：图形界面 2A、原生轻量 2B、活在终端里 2C、上云或要智能体协作 2D。
- **第三步 · 按差异点定**：同一亚类里再比平台（有没有 Windows）、移动端、云端、排程、接入规模与计费方式——逐项列在上方特性矩阵里。

### 类别 1：全自主云端智能体（9 个）

厂商自带智能体与模型（或深度集成），在云端隔离环境里全自主完成任务、交付 PR；用户只派活与评审。

**全类共性**：不用你先装任何 CLI——智能体就是产品本身；任务能全自主跑完并交付 PR；费用直接付给厂商（订阅或按量），模型费包含在产品里。与类别 2 的根本区别正在于此：类别 2 只给你壳，智能体要你自己带。类内再按「厂商是谁、钱怎么收」分两个亚类。

#### 1A · 大厂自研模型平台（4 个）

**共性**：OpenAI / Anthropic / Google / xAI 官方出品；自研模型是核心卖点；与自家订阅生态深度绑定（ChatGPT、Claude、Google AI、X）；入口形态齐全（桌面 + CLI + IDE + 云端至少占三样）。

**类内差异**：绑定的松紧完全不同——Codex 分级最细：Free / Go 只能用桌面端，CLI 与云端要 Plus 起，代价换来沙箱默认开 + 自动 PR 评审；Claude Desktop 本体是通用助手（聊天 / 办公），编码只是 Code 标签页，且只认 Claude 模型、不能自带 key 作主力；Antigravity 免费门槛最低、形态最多，但免费额度缩减最快（约 250 → 20 请求 / 天）、模型名单每月变；Grok Build 的 CLI 开源、专用模型按 API 计价最便宜（grok-build-0.1 为 $1 / $2 每百万 tokens），但名字与原 Cursor 桌面版混用，身份最混乱。

成员：Codex App、Claude Desktop、Antigravity、Grok Build。

#### 1B · 独立厂商全自主服务（5 个）

**共性**：独立公司出品，智能体即服务、云端环境是本体；模型多为自带 key（BYO）或多厂商接入，不绑单一模型商；收费明显向「算力 / 用量」倾斜，而不是只卖席位。

**类内差异**：计费方式彼此完全不同——Amp 按算力收费（orb 分钟 / 小时）、BYO 模型无加价，是同类里唯一「为机器付费、不为 token 付费」的；Replicas 按 VM 分钟收费、席位免费，但没有长期免费版、个人起价 $50 / 月最高；Devin 与 Factory 是订阅 + 超量按 API 价，其中 Devin 资历最老、云端沙箱最成熟但额度最不透明，Factory 模型选择最广、企业合规最全（SOC 2 / ISO / on-prem）但限流规则最复杂；Capy 不走单智能体路线，走「群编排」——Captain 指挥数百个子智能体，并独有移动真机 QA。

成员：Devin、Amp、Factory、Capy、Replicas。

### 类别 2：多智能体编排与并行执行（19 个）

本地或云端的工作台 / 控制面，把多个已有 CLI 智能体并行跑在隔离 worktree / VM 里，解决多任务并行、评审、合并的管理问题。

**全类共性**：不写代码、不卖 token——没有一个自带模型，全部接入你已有的 Claude Code / Codex / Cursor 等 CLI；价值只在并行隔离、diff 评审与会话管理；所谓「免费」只是壳免费，模型费另付；能跑多自主，取决于你接入的智能体而不是壳本身。这一类占了 30 个里的 19 个，看起来最像，但按实现形态与工作方式可以再分成四个共性鲜明的亚类，亚类之间的差别远大于亚类内部。

#### 2A · 桌面 GUI 工作台（9 个）

**共性**：都是桌面图形应用；worktree 并行 + 逐轮 diff 评审 + 一键提交 / 建 PR 是全员标准件；大多开源免费、跨平台或至少覆盖 Mac + 一个其他平台。

**类内差异**：拼的是标准件之外的附加层——Orca 功能最全（内置终端 + 浏览器 + SSH + 移动端 + 可编程 CLI），代价是 Electron 实现、资源占用与学习曲线同组最高；T3 Code 增长最快（约 45k–52k stars）、移动端远程最完整，但作者自认非常早期；Paradev 是同组唯一认真做团队层的（云 workspace、事件驱动自动化、SDK / MCP），代价是无 Windows、免费版只限本地单用户；Emdash 接入智能体最多（34 个）且独有 issue tracker 集成（Linear / GitHub / Jira）与排程；bb 走插件化路线、能用提示词改造自身，代价是桌面仅 Apple Silicon 稳定；Monocode 独有远程 host（任务在另一台机器常驻、本机睡眠不停）与跨账号会话交接；Paseo 是自托管路线（Docker / daemon / 加密 relay）；Synara 本质是 T3 Code 的 fork 加看板 / Inbox，个人维护；Conductor 体验曾是同组最精致的一个，但已被收购停更——它的差异不在功能，在于已经出局。

成员：Orca、T3 Code、Paradev、Emdash、bb、Monocode、Paseo、Synara、Conductor。

#### 2B · 原生轻量派（4 个）

**共性**：都用 Rust + GPUI 等原生技术实现、不用 Electron；主打速度、体积与低占用；都是 Mac 优先（Windows 要么没有、要么在研）；免费或开源。用性能换生态，是这一组共同的取舍。

**类内差异**：轻的方式各不相同——Zeron 独有跨设备 CRDT 同步与 VPS headless 常驻，代价是 2026 年 7 月才发布、成熟度同组最低；super.eng 独有每 worktree 专属 setup / run / test 脚本与 lead agent 编排，代价是闭源、无稳定版（仅 nightly）；Diri 独有排程（定时唤醒 Mac 跑任务）与让智能体经 MCP 互调，代价是 Windows 未出、Linux 仍 beta；Tern 极致轻（约 20MB、0 运行时依赖）且独有 Conflict Radar 分支冲突检测，代价是仅 Mac、闭源、公司信息不透明。

成员：Zeron、super.eng、Diri、Tern。

#### 2C · 终端 / TUI 派（3 个）

**共性**：都活在终端里，不取代你的 shell 工作流；靠多路复用 / 会话管理实现并行；没有或只有很弱的 GUI；评审与合并能力弱于 2A，需要你自己接 Git 流程。

**类内差异**：Cmux 是为智能体优化的终端，注意力管理同组最细（亮环 / 未读徽章 / 通知），但它不建 worktree、不做 diff 评审，必须配别的工具用；Herdr 是多路复用器，独有状态感知（working / blocked / done / idle）与关终端不断线，代价是 TUI 与桌面 App 两条产品线互不相通、要先选边；Claude Squad 最极简——只依赖 tmux + gh CLI、无服务器无账号，代价是无远程 / 无用量统计 / 无 MCP，且已近 4 个月无新版本。

成员：Cmux、Herdr、Claude Squad。

#### 2D · 云端与智能体协作（3 个）

**共性**：都超出了「在本地并行开会话」这一层：要么把运行搬上云端，要么引入智能体之间的协作 / 编排层。是类别 2 里与类别 1 边界最模糊的一组。

**类内差异**：超出的方向不同——Cloudroom 超在运行位置：云端沙箱让合盖后任务继续跑，且是全部编排类里唯一免费版就给云端额度的（每月 1,000 credits），代价是 2026 年新成立的小团队、背书弱；Traycer 超在组织方式：以 Task 为中心，多个智能体共享规格 / ticket 并能互发消息，个人免费版还含云同步，代价是自带模型加价 20%；Gas Town 超在编排层级：Mayor 协调员 + Beads 持久化追踪，号称可跑 20–30 个智能体，是同组上手最陡的一个，且开源原版已被作者宣布退役。

成员：Cloudroom、Traycer、Gas Town。

### 类别 5：任务管理与可视化（2 个）

核心价值不在写码速度，而在把任务、文档、评审组织起来，让多智能体的工作可看、可管、可追溯。

**共性**：管理对象是任务与文档，而不是终端会话；看板 / 可视化界面是核心卖点；同样不自带模型，用你已有的订阅。与类别 2 的分界正在于「管任务」还是「管会话」。

**类内差异**：两个成员路线相反——Vibe Kanban 形态最纯粹：一块 Kanban 板管全部任务，本地 npx 一键启动，但厂商已关停、云功能已移除，只剩社区维护；Nimbalyst 则把可视化编辑器（WYSIWYG Markdown、Monaco、CSV、UI mockup、Excalidraw、ERD、Mermaid）与 wiki 做成核心，适合规划、文档与评审，代价是只深度支持 Claude Code 与 Codex 两个智能体、生态最窄。Traycer、Gas Town 主归属类别 2，次要属性也在此类。

成员：Nimbalyst、Vibe Kanban。

### 类别 3：桌面 / CLI 结对助手

以单个智能体为主、在本地与你结对写码，逐步确认、即时反馈。本名单中没有独立产品——下列 6 个都是类别 1 产品的本地入口（名单里也没有 Cursor、Windsurf 这类独立结对产品，Windsurf 已并入 Devin）。

成员：Codex App、Claude Desktop、Antigravity、Grok Build、Amp、Factory。

### 类别 4：移动端与远程入口

核心价值是「不在电脑前也能派活、审批、监控」。本名单中同样没有独立产品，都是类别 1 / 2 产品的伴侣 App 或远程层；名单里也没有以语音为核心的产品，故不单设语音类。带移动 / 远程能力的共 14 个：Orca、T3 Code、Paradev、Traycer、Paseo、Zeron、Herdr、Cloudroom、Replicas、Nimbalyst、Conductor、Grok Build、Amp、Factory。

### 有争议的归属

- **Cmux**：更像「为智能体优化的终端」而非完整 ADE（不建 worktree、不做 diff 评审），但核心用途是并行跑多个智能体，归类别 2 并标注「终端」。
- **Herdr**：本质是终端多路复用器，但其状态感知与跨机并行属于编排能力，归类别 2。
- **Gas Town**：编排层（Mayor + Polecats）比普通工作台更「自主」，但不自带模型、依赖外部智能体，归类别 2 而非类别 1；Kilo 版跑在 Kilo 云上，介于类别 1 / 2 之间。
- **Cloudroom**：本地 + 云端双形态，云端沙箱使其接近类别 1，但不自带模型、只跑你带来的智能体，归类别 2。
- **Codex、Claude Desktop、Antigravity**：跨类产品（本地 + 云端），按云端自主能力归类别 1，本地形态见类别 3。

## 总对比表

30 个工具一览，类别已细到亚类。

| 工具 | 类别 | 形态 | 自主程度 | 模型 | 免费额度 | 起价（付费） |
|---|---|---|---|---|---|---|
| Synara | 类别 2A · GUI 工作台 | 桌面 App，另有 headless server | 人在回路监督并行任务 | 不自带模型 | $0 全功能 | Alto $9.99/月 |
| Capy | 类别 1B · 云端服务 | 网页 App + 桌面 App + Dock CLI + Slack / Linear / GitHub / API | 可全自主跑完并交付 PR、自动修 CI / 评审意见 | 不自研模型 | $0（本地） | Lite $20/月 |
| Zeron | 类别 2B · 原生轻量 | 桌面 App + headless CLI + Android / iOS App | 本身不是智能体、不写代码 | 不自带模型 | $0 开源 | —（无付费） |
| bb | 类别 2A · GUI 工作台 | 桌面 App（Apple Silicon Mac 为主；Linux AppImage 为 alpha；Windows 需 WSL2）+ 本地 Web UI + CLI + HTTP API + Node SDK | 并行多线程 / 多智能体 | 不自带模型 | $0 开源 | —（无付费） |
| T3 Code | 类别 2A · GUI 工作台 | 桌面 App + Web + iOS / Android App + CLI | 监督式并行 | 不自带模型 | $0 开源 | —（无付费） |
| Paseo | 类别 2A · GUI 工作台 | 桌面 App + 移动 App + Web + CLI + Docker 自托管 | 并行多智能体 | 不自带模型 | $0 开源 | 无法核实 |
| Monocode | 类别 2A · GUI 工作台 | 桌面 App（macOS / Windows / Linux，Tauri + React；另有 Rust / GPUI 原生重写预览版）+ 实验性 iPhone 伴侣（beta）+ 远程 SSH host | 并行多会话 | 不自带模型 | $0 开源 | —（无付费） |
| super.eng | 类别 2B · 原生轻量 | 桌面 App（macOS 14+，Apple Silicon / Intel；Linux nightly）+ iPhone App（TestFlight）+ SSH 远程 workspace；无 Windows | 并行多智能体 | 不自带模型 | $0 | 企业询价 |
| Orca | 类别 2A · GUI 工作台 | 桌面 App + iOS / Android 伴侣 + headless Linux server + Orca CLI | 强并行 | 不自带模型 | $0 开源 | 企业询价 |
| Diri | 类别 2B · 原生轻量 | 桌面 App（macOS 15+ Apple Silicon / Intel 为主；Linux beta；Windows 在研）+ CLI（dirijor） | 并行 + 可排程自动跑 | 不自带模型 | $0 开源 | —（无付费） |
| Traycer | 类别 2D · 云端 / 协作（兼类别 5） | 桌面 App + IDE 扩展 + 移动 App + 远程 host | 并行多智能体协作 | 自带可选 Traycer provider | $0（无限会话 + 云同步） | $16/用户/月（年付） |
| Grok Build | 类别 1A · 大厂平台（兼类别 3） | CLI / TUI + ACP 编辑器集成；桌面版为桌面 App + iOS App | 可自主规划-执行-测试 | 自研 Grok 模型：默认 Grok 4.6 / 4.7，另有 grok-build-0.1 | 免费试用（限额不公开） | Plus $8/月 |
| Codex App | 类别 1A · 大厂平台（兼类别 3） | 桌面 App + CLI + IDE 扩展 + Web 云端 + iOS | 可全自主：云端每任务独立隔离环境、可并行多任务、自动 PR 评审、Slack / Linear / GitHub 触发 | 自研 GPT 模型：GPT-6.1 Sol、GPT-6 Luna、GPT-6 Astra / Terra 等 | $0（桌面 Luna） | Go $8/月；Plus $20/月 |
| Emdash | 类别 2A · GUI 工作台 | 桌面 App | 并行多智能体 | 不自带模型 | $0 开源 | 云/企业询价 |
| Paradev | 类别 2A · GUI 工作台 | 桌面 App（macOS、Linux AppImage 实验性；Windows 暂无）+ CLI + TypeScript SDK + MCP server + iOS / Android App（Pro 起） | 强并行 | 不自带模型 | $0（本地单用户） | Pro $20/用户/月 |
| Tern | 类别 2B · 原生轻量 | 桌面 App + CLI | 并行多智能体 | 不自带模型 | $0 | 无法核实 |
| Cmux | 类别 2C · 终端 / TUI（终端形态） | 桌面终端 App + iOS 伴侣 | 本身不写代码、不自带模型 | 不自带模型 | $0（本地终端） | Plus $15/月（云 VM） |
| Cloudroom | 类别 2D · 云端 / 协作 | 桌面 App + Web / 移动 Web + 自托管 core | 并行多智能体（云端 10 个；本地更多） | 不自带模型 | $0（+每月 1,000 云 credits） | Pro $50/月 |
| Conductor | 类别 2A · GUI 工作台 | 桌面 App + iOS App + 云端 workspace（已关闭） | 并行多智能体 | 不自带模型 | $0（本地） | 已停售（原 Pro $50/月） |
| Herdr | 类别 2C · 终端 / TUI | Herdr TUI + Herdr App + herdr-core + iOS / iPad / Android App | 并行多智能体 | 不自带模型 | $0 开源 | —（无付费） |
| Claude Desktop | 类别 1A · 大厂平台（兼类别 3） | 桌面 App + Web + iOS / Android + Chrome 扩展 | 半自主（Cowork） | 自研 Claude 模型：Opus 5.5、Sonnet 5.5、Haiku 5.5、Fable 5.1 等 | $0（聊天） | Pro $20/月 |
| Devin | 类别 1B · 云端服务 | 网页 / 云端 + 桌面 App + CLI + Slack / GitHub / Linear 集成 | 可全自主跑完长任务 | 自研 SWE 模型 + 可用 Claude、GPT、Gemini 等前沿模型 | $0（轻量） | Pro $20/月 |
| Amp | 类别 1B · 云端服务（兼类别 3） | 终端 CLI + 网页 + 桌面 App + iOS / Android App | 可全自主 | 多模型：120 个模型，可接 Anthropic、OpenAI、Google、xAI 的 API key，或用 ChatGPT / SuperGrok 订阅，或走 Bedrock / Vertex / Foundry / OpenRouter | $0 Hobby | $20/月 |
| Factory | 类别 1B · 云端服务（兼类别 3） | 桌面 App + Droid CLI + IDE 扩展 + Web / 移动会话同步 + Droid Exec | 可全自主 | 模型无关：Claude、GPT-6、Gemini、Grok + Droid Core 开源权重模型 + Factory Router 自动选型 | $0（2026-12 新核查；有出入） | Pro $20/月 |
| Replicas | 类别 1B · 云端服务 | 网页看板 + 桌面 App + iOS / Android App + CLI + API + Slack / Linear / GitHub / GitLab / Sentry 集成 | 可全自主 | 不自研 | $100 一次性试用 | $50/月 |
| Nimbalyst | 类别 5 · 可视化（兼类别 2） | 桌面 App + iOS App + Web console + nim CLI | 并行多会话 | 不自带模型 | $0（个人） | Teams 价格无法核实 |
| Gas Town | 类别 2D · 云端 / 协作（兼类别 5） | CLI + Web 看板 + 终端 feed | 可高度自主（Mayor） | 不自带模型 | $0 开源；Kilo 版 $1.20/小时 | Kilo Teams $15/用户/月 |
| Claude Squad | 类别 2C · 终端 / TUI | CLI / TUI（cs 命令，Go 单二进制；macOS / Linux；Windows 需 WSL / tmux） | 并行多会话 | 不自带模型 | $0 开源 | —（无付费） |
| Vibe Kanban | 类别 5 · 可视化 | Web App + API / MCP server + 远程访问 | 并行多智能体 | 不自带模型 | $0（本地开源） | 已关停（原 Pro $30/用户/月） |
| Antigravity | 类别 1A · 大厂平台（兼类别 3） | 桌面 App + IDE + CLI + 扩展 + Web | 可全自主 | 自研 Gemini 为主：Gemini 3.8 Flash、Gemini 4 系列 | $0（每周额度） | Plus $4.99/月；Pro $19.99/月 |

注：网页版总对比表个别单元格显示截断，本表形态栏以原始完整核实文本为准。
## 逐工具核实（30 个）

每个工具的开发商、定位、形态、自主程度、模型、定价、亮点与短板；每条末尾附「与同类比」差异点与来源链接。定价核查日期 2026-12-06；标注「无法核实」处即本次调研未能确认的信息。

### 1. Synara — synara
- **类别：**类别 2A · GUI 工作台
- **开发商/官网：** 个人开发者 Emanuele Di Pietro（GitHub @Emanuele-web04）；官网 https://www.trysynara.com/ ；源码 https://github.com/Emanuele-web04/synara 。另有同名无关产品（Synara Framework 等），以 trysynara.com 为准。
- **定位：** 开源、本地优先的桌面 ADE / 控制面，把 Claude Code、Codex、Cursor、OpenCode、Antigravity、Grok Build、Devin CLI、Pi 等 10 个智能体并排跑在各自 Git worktree 里。
- **形态：** 桌面 App（macOS / Windows / Linux），另有 headless server；iOS 远程为 Alto 付费功能（beta）。
- **自主程度：** 人在回路监督并行任务；支持多智能体并行（每任务独立终端、浏览器预览、diff、PR），可交接（handoff）。
- **模型：** 不自带模型；用各智能体自有订阅/API。
- **定价：** 免费版 $0（10 个智能体并行、worktree/diff/浏览器/PR、MIT 开源、无账号）；Alto $9.99/月或 $79.99/年（远程控制、设计画布等）。来源：https://www.everydev.ai/tools/synara ；https://www.trysynara.com/
- **亮点：** 免费且 MIT、跨三桌面平台、Kanban/Inbox 视图；自述为 T3 Code 的 fork 并在其上加了看板等。
- **短板：** README 自认早期软件、API/界面仍在变；作者个人项目，长期维护依赖个人；与 T3 Code 关系（fork）在官网未充分说明。
- **与同类比：**本质是 T3 Code 的 fork 再加 Kanban / Inbox 视图，免费功能不缩水；代价是个人维护、与上游的 fork 关系在官网未充分说明。
- **来源：** https://www.trysynara.com/ ；https://www.everydev.ai/tools/synara ；https://termdex.dev/tools/synara

### 2. Capy — capy
- **类别：**类别 1B · 云端服务
- **开发商/官网：** Scrapybara, Inc.（旧金山，YC F24，2024 年成立）；官网 https://capy.ai/ ；文档 https://docs.capy.ai ；定价 https://capy.ai/pricing
- **定位：** 云端“智能体群（agent swarms）”平台：一个 Captain（长寿编排智能体）指挥数百个子智能体做迁移、修 bug、代码评审、移动 QA，跑在隔离云微 VM 上，交付 PR。
- **形态：** 网页 App + 桌面 App（macOS/Windows/Linux）+ Dock CLI + Slack/Linear/GitHub/API；手机浏览器可开任务。
- **自主程度：** 可全自主跑完并交付 PR、自动修 CI/评审意见；强并行（Captain 可跑数百线程；Lite 8 台、Pro 32 台、Max 64 台 Large 机并行）。
- **模型：** 不自研模型；BYO 模型/订阅/API key（Anthropic、OpenAI、Google、xAI 等，无加价），另有 3 个内置免费模型（Particle-1、DeepSeek V4.1 Flash、GLM-5.3-Flash，免费版限部分国家/有广告，来源官网 llm-info）。
- **定价：** Free $0（跑在自己电脑上、用自己的订阅/key，含每月 100 review credits）；Lite $20/月；Pro $100/月；Max $200/月；Enterprise 定制。来源：https://capy.ai/pricing ；https://capy.ai/llm-info
- **亮点：** 真·云端群编排 + 移动 QA（云端 iPhone/Android 真机点按）+ SOC 2 Type II；按组织而非按人收费、无 per-seat 费。
- **短板：** 免费版无云端机器；云端用量按机器分钟计费，重度使用成本难预估；对中国开发者，免费模型有国家限制、支付与网络需自行核实（无法核实中国区可用性）。
- **与同类比：**同组并行规模最大（Captain 指挥数百个子智能体），并独有移动真机 QA；但云端按机器分钟计费、免费版没有云端机器。
- **来源：** https://capy.ai/ ；https://capy.ai/llm-info ；https://capy.ai/pricing

### 3. Zeron — zeron
- **类别：**类别 2B · 原生轻量
- **开发商/官网：** GitHub 组织 zeronsh；官网 https://zeron.sh/ （域名在搜索结果中为 zeron.sh）；源码 github.com/zeronsh/zeron，MIT。
- **定位：** 开源原生（Rust + GPUI）控制面：把 Claude Code、Codex、Cursor、Devin、Grok、Hermes、Pi、Antigravity 等已有智能体统一到一个窗口。
- **形态：** 桌面 App（macOS/Windows/Linux）+ headless CLI（Linux 服务器后台服务）+ Android/iOS App（iOS 在部分资料中称“即将推出/已列出”，版本状态无法核实一致）。
- **自主程度：** 本身不是智能体，不写代码；监督并行会话，可多设备同步、跨设备接手；自主程度取决于被驱动的智能体。
- **模型：** 不自带模型；用各智能体自有账号/配置。
- **定价：** 免费开源 MIT，$0；本地模式无需账号/联网。来源：https://index.devtoolwatch.com/tools/zeronsh-zeron/
- **亮点：** 本地优先、Rust 原生快、跨设备同步（CRDT）、实时分支 diff、可在 VPS 上 headless 常驻。
- **短板：** 2026 年 7 月才发布的新项目，截至 2026-11 有 163 个 open issues（第三方评测），成熟度低；headless 仅 Linux。
- **与同类比：**同组独有跨设备 CRDT 同步与 VPS headless 常驻；代价是 2026 年 7 月才发布、163 个 open issues，成熟度同组最低。
- **来源：** https://index.devtoolwatch.com/tools/zeronsh-zeron/ ；https://www.everydev.ai/tools/zeron-sh

### 4. bb — bb
- **类别：**类别 2A · GUI 工作台
- **开发商/官网：** Michael Yong 与 get-bb 组织；官网 https://getbb.app ；源码 https://github.com/get-bb/bb ，MIT。
- **定位：** 开源“会自我构建的智能体 IDE”：把 Claude Code、Codex、Cursor、Pi、OpenCode、Grok Build、Hermes 等包进线程化工作区，每任务独立 worktree。
- **形态：** 桌面 App（Apple Silicon Mac 为主；Linux AppImage 为 alpha；Windows 需 WSL2）+ 本地 Web UI（localhost:38886）+ CLI + HTTP API + Node SDK；另有 iOS 客户端（未充分核实）。
- **自主程度：** 并行多线程/多智能体；可排程自动化、插件化；自主程度取决于底层智能体。
- **模型：** 不自带模型；必须自带已认证的 provider CLI。
- **定价：** 免费开源 MIT，$0；模型费由各 provider 收。
- **亮点：** 极强的可扩展性——界面、GitHub 集成、记忆、排程、远程访问都做成插件，智能体可用提示词改造 bb 自身（“自我构建”）；服务器/守护进程/客户端契约清晰。
- **短板：** 桌面仅 Apple Silicon 稳定，Windows 无原生版；服务器 API 无鉴权，远程访问只建议放在 Tailscale 等可信网络后；默认匿名遥测。
- **与同类比：**同组可扩展性最强：界面、集成、记忆、排程全是插件，还能用提示词改造自身；代价是桌面仅 Apple Silicon 稳定、服务器 API 无鉴权、默认开启匿名遥测。
- **来源：** https://www.scriptbyai.com/bb-ai-coding-agent-ide/ ；https://www.everydev.ai/tools/bb-agent-ide ；https://claudeers.com/bb

### 5. T3 Code — t3 code
- **类别：**类别 2A · GUI 工作台
- **开发商/官网：** T3 Tools（Theo Browne / t3.gg 团队）；官网 https://t3.codes （域名在资料中为 t3.codes）；源码 https://github.com/pingdotgg/t3code ，MIT。
- **定位：** 开源统一控制面：把 Claude Code、Codex、Cursor、OpenCode、Grok Build、Antigravity、fx 等 7 个智能体放进一个窗口，按 worktree 并行。
- **形态：** 桌面 App（macOS/Windows/Linux）+ Web + iOS/Android App（可远程驱动本机智能体）+ CLI（`npx t3@latest` / `t3` server）。
- **自主程度：** 监督式并行；每线程独立 worktree/分支、逐轮 diff、审批、一键提交+建 PR；支持中途换模型、智能体间交接。
- **模型：** 不自带模型；用已有订阅/key。
- **定价：** 免费开源 MIT，$0，无订阅。来源：https://www.paralect.com/stack/t3-code ；https://trtc.io/blog/details/t3-code
- **亮点：** 2026 年增长最快的同类项目之一（截至 2026-11 约 45k–52k stars，数字随时间变化）、真正的移动端远程控制、跨平台最全。
- **短板：** 作者自认“非常早期， expect bugs”；仍需逐个安装/登录各智能体 CLI，上手有门槛；版本号在不同渠道不一致（0.0.45 / 0.1.11 并存，属 alpha 快速迭代）。
- **与同类比：**同组增长最快（约 45k–52k stars）、移动端远程控制最完整；代价是作者自认非常早期、bug 多，版本号都未稳定。
- **来源：** https://www.paralect.com/stack/t3-code ；https://trtc.io/blog/details/t3-code ；https://dev.to/euk_ela_a3e7ed01aa3f7314e/t3-code-one-control-surface-for-7-coding-agents-37bi

### 6. Paseo — paseo
- **类别：**类别 2A · GUI 工作台
- **开发商/官网：** getpaseo 组织；官网 https://paseo.sh/ ；文档 https://paseo.sh/docs ；源码 https://github.com/getpaseo/paseo ，Apache-2.0（个别聚合页称未声明标准许可证，存在出入，以 README 为准）。
- **定位：** 开源自托管 ADE：一个界面跑 Claude Code、Codex、Copilot、OpenCode、Pi、Antigravity、Muse Code 等，并行 worktree + 内置浏览器验证。
- **形态：** 桌面 App + 移动 App（iOS/Android）+ Web + CLI（daemon）+ Docker 自托管；另有 VS Code 扩展。
- **自主程度：** 并行多智能体；支持远程监控（加密 relay / SSH / Tailscale）、插件、SDK/MCP。
- **模型：** 不自带模型（“Paseo manages other agents, it doesn't ship one”）；用已有订阅。
- **定价：** 免费开源；个人独立开发、靠 GitHub Sponsors 资助；未见公开付费定价页（无法核实是否有付费版，如有请以官网为准）。来源：https://paseo.sh/docs ；https://raw.githubusercontent.com/getpaseo/paseo/HEAD/README.md
- **亮点：** 自托管 + 跨设备做得早、插件/SDK 生态较完整、据 README 称日活数万。
- **短板：** 单人维护项目，长期可持续性依赖赞助；与 T3/Orca 相比声量较小。
- **与同类比：**同组自托管路线做得最早（Docker / daemon / 加密 relay），靠 GitHub Sponsors 维持；代价是单人维护、声量同组最小，是否有付费版都无法核实。
- **来源：** https://paseo.sh/docs ；https://raw.githubusercontent.com/getpaseo/paseo/HEAD/README.md

### 7. Monocode — monocode
- **类别：**类别 2A · GUI 工作台
- **开发商/官网：** 个人开发者 Nick（GitHub @hardbeat920）；官网 https://usemono.dev/ ；源码 https://github.com/hardbeat920/monocode ，MIT。
- **定位：** 桌面 GUI：把已安装的 Claude Code、Codex、Cursor、Grok Build、OpenCode、Devin 等做成“标签页即会话”，可分屏并排。
- **形态：** 桌面 App（macOS/Windows/Linux，Tauri+React；另有 Rust/GPUI 原生重写预览版）+ 实验性 iPhone 伴侣（beta）+ 远程 SSH host。
- **自主程度：** 并行多会话（每任务独立 worktree）；`/operator` 可让智能体开会话、管理 worktree；Monos 为实验性跨项目记忆/排程智能体。
- **模型：** 不自带模型；用已有订阅。
- **定价：** 免费开源 MIT，$0。
- **亮点：** 支持 11 个智能体 CLI、会话可在不同 provider/账号间复制交接、远程 host（另一台机器持续跑，本机睡眠也不停）是其特色。
- **短板：** 非常早期：708 个 open issues（2026-11 第三方统计）、原生预览版会写回正式版数据库（需备份）、远程模式功能残缺。
- **与同类比：**同组独有远程 host（任务在另一台机器常驻跑、本机睡眠也不停）与跨 provider / 账号的会话交接；代价是 open issues 同组最多（708 个）、远程模式功能残缺。
- **来源：** https://index.devtoolwatch.com/tools/hardbeat920-monocode/ ；https://followagents.com/en/agents/monocode

### 8. super.eng — super.eng / Super Engineering（曾名 Superconductor）
- **类别：**类别 2B · 原生轻量
- **开发商/官网：** Super Dot Engineering LLC（Delaware）；官网 https://super.engineering/ ；文档 https://super.engineering/docs/run-agents/
- **定位：** 原生 macOS（后加 Linux）控制面：每任务独立 worktree + 专属 setup/run/test 脚本 + GPU 渲染终端 + 评审/PR，支持编排（lead agent 指派其他智能体）。
- **形态：** 桌面 App（macOS 14+，Apple Silicon/Intel；Linux nightly x86_64/ARM64）+ iPhone App（TestFlight）+ SSH 远程 workspace；无 Windows。
- **自主程度：** 并行多智能体；实验性编排层（`se` CLI 让智能体互发消息、驱动浏览器）。
- **模型：** 不自带模型；支持 18 个智能体 CLI（Claude Code、Codex、Cursor、OpenCode、Pi、Grok、Kimi、Copilot、Factory Droid、Kiro、Qwen、Hermes、Antigravity 等）。
- **定价：** 免费（官网条款称软件免费，赞助是唯一收费且不解锁功能）；企业版按邮件询价；有资料称“未来付费许可已宣布但无细节”，以官网为准。来源：https://super.engineering/ ；https://amux.io/compare/amux-vs-super-engineering/
- **亮点：** Rust+GPUI 原生、GPU 终端、无 Electron、速度口碑好；每 worktree 独立脚本是差异化细节。
- **短板：** 闭源、无公开 issue tracker、仅 nightly 渠道、无稳定版；无 Windows；远程/共享上下文仍实验性。
- **与同类比：**同组独有每 worktree 专属 setup / run / test 脚本与 lead agent 编排层；代价是闭源、无公开 issue tracker、仅 nightly 渠道、无 Windows。
- **来源：** https://super.engineering/ ；https://super.engineering/docs/run-agents/ ；https://amux.io/compare/amux-vs-super-engineering/

### 9. Orca — orca
- **类别：**类别 2A · GUI 工作台
- **开发商/官网：** Stably AI（隐私政策称运营主体为 Lovecast Inc.，旧金山）；官网 https://orca.dev/ （旧域名 onorca.dev 会跳转）；源码 https://github.com/stablyai/orca ，MIT。
- **定位：** 开源 ADE 的代表作之一：把 Claude Code、Codex、Gemini、Cursor CLI 等数十个 CLI 智能体并行跑在隔离 worktree 里，内置终端、diff 评审、浏览器、SSH 远程。
- **形态：** 桌面 App（macOS/Windows/Linux）+ iOS/Android 伴侣 + headless Linux server + Orca CLI（智能体可反向驱动 Orca）。
- **自主程度：** 强并行；可把同一提示 fan-out 到多个智能体对比合并；新推 Orca Bots（IDE 内可复用 bot 模板）。
- **模型：** 不自带模型；用已有订阅。
- **定价：** 免费开源 MIT，$0；官网无定价页（/pricing 曾报 404）；企业落地支持按联系询价（无法核实具体价）。
- **亮点：** 功能最全的免费 ADE 之一：Ghostty 级终端、无限分屏、嵌入式浏览器、远程 SSH、移动端、CLI 可编程；更新极频（2026-11 已到 v1.4.28x）。
- **短板：** Electron+TypeScript，资源占用高于 Rust 原生竞品；功能多导致学习曲线陡；企业版无公开价。
- **与同类比：**同组功能最全（终端 + 浏览器 + SSH + 移动端 + 可编程 CLI）；代价是 Electron 实现、资源占用高于原生派，学习曲线同组最陡。
- **来源：** https://orca.dev/ ；https://index.devtoolwatch.com/tools/stablyai-orca/ ；https://www.promptquorum.com/power-local-llm/orca-review

### 10. Diri — diri
- **类别：**类别 2B · 原生轻量
- **开发商/官网：** 个人开发者 Cristi Cretu（GitHub @cristicretu）；官网 https://diri.sh/ ；文档 https://diri.sh/docs/ ；源码 https://github.com/cristicretu/diri ，AGPL-3.0（个别资料称原 Apache-2.0，当前官网称 AGPL-3.0，以官网为准）。
- **定位：** 原生 Rust+GPUI 桌面工作区：把 Claude Code、Codex、Cursor、Gemini 等 22 个终端智能体并排跑，支持排程（定时唤醒 Mac 跑任务）与 MCP（智能体可通过 MCP 生成/调度其他智能体）。
- **形态：** 桌面 App（macOS 15+ Apple Silicon/Intel 为主；Linux beta；Windows 在研）+ CLI（`dirijor`）。
- **自主程度：** 并行 + 可排程自动跑；自主程度取决于底层智能体；关闭窗口不停止智能体（Engine 后台进程）。
- **模型：** 不自带模型；用已有订阅。
- **定价：** 免费开源，$0；无账号、无托管中继。
- **亮点：** 原生性能 + 排程自动化 + MCP 编排是差异化；无账号、隐私友好。
- **短板：** macOS 优先，Windows 未出、Linux 还是 beta；个人项目，生态小于 Orca/T3。
- **与同类比：**同组独有排程（定时唤醒 Mac 跑任务）与让智能体经 MCP 互调；代价是 Windows 未出、Linux 仍 beta。
- **来源：** https://diri.sh/ ；https://diri.sh/docs/

### 11. Traycer — traycer
- **类别：**类别 2D · 云端 / 协作（兼类别 5）
- **开发商/官网：** Traycer AI, Inc.（Walnut Creek, California）；官网 https://traycer.ai/ ；定价 https://traycer.ai/pricing ；文档 https://docs.traycer.ai/account/pricing
- **定位：** 开源桌面工作区：多个智能体共享同一 Task（规格、ticket、评审），智能体之间可互相发消息；按任务组织而非按终端组织。
- **形态：** 桌面 App（macOS/Windows/Linux）+ IDE 扩展 + 移动 App + 远程 host。
- **自主程度：** 并行多智能体协作（agent-to-agent communication）；人在回路评审；支持 22 个智能体/模型提供方（含 Claude Code、Codex、OpenCode、Cursor、Grok、Qwen、Kiro、Droid、Kimi、Copilot、Kilo Code、Amp、Devin、Pi、Hermes、Antigravity 等）。
- **模型：** 自带可选 Traycer provider（按量 credits，上游价+20% 加价）；也可全用自有订阅（不消耗 credits、无加价）。
- **定价：** Free $0（个人无限会话、云同步、远程 host、移动端、不计量 token）；Sync $20/用户/月（按月）或 $16/用户/月（按年，团队共享 Task）；Traycer Credits 按量 $1=1 credit。来源：https://traycer.ai/pricing
- **亮点：** 个人免费版最慷慨之一（无限会话+云同步+移动端全含）；“共享 Task + 智能体互通”是同类中少见的协作模型。
- **短板：** 自带模型有 20% 加价；团队版起价高于 Paradev Pro 同档（按年 $16 vs $16 持平，按月 $20 持平——实际相近，短板应为品牌声量小于 Orca/T3）。
- **与同类比：**同组独有以 Task 为中心的协作：多智能体共享规格 / ticket 并可互发消息，个人免费版还含云同步与移动端；代价是自带模型加价 20%。
- **来源：** https://traycer.ai/pricing ；https://traycer.ai/about ；https://docs.traycer.ai/account/pricing

### 12. Grok Build — grok build
- **类别：**类别 1A · 大厂平台（兼类别 3）
- **开发商/官网：** xAI（现称 SpaceXAI / SpaceXSI，资料中名称不统一）；CLI 源码 https://github.com/xai-org/grok-build ，Apache-2.0；官方入口为 grok.com / X 订阅体系。**⚠️ 名称歧义（必须标注）：2026-11-30 有报道称 Cursor 编辑器被更名为 Grok Build，Grok Build 一名自此同时指“桌面编码 App（原 Cursor）”和“终端编码智能体”；截图阵列中的图标更可能指其中之一，无法核实原图所指，本节把两者并列说明。**
- **定位（终端版）：** xAI 的终端编码智能体 CLI：读库、改文件、跑命令、可派生最多 8 个子智能体、隔离 worktree；**定位（桌面版）：** 原 Cursor 的 AI 代码编辑器（Agent/Chat/Tab）。
- **形态：** CLI/TUI + ACP 编辑器集成；桌面版为 macOS/Windows/Linux 桌面 App + iOS App（仅指挥/评审）。
- **自主程度：** 可自主规划-执行-测试；并行子智能体最多 8 个；桌面版云端智能体需 Premium 及以上。
- **模型：** 自研 Grok 模型：默认 Grok 4.6/4.7，另有 grok-build-0.1（$1 输入/$2 输出每百万 tokens，256k 上下文）；桌面版亦可用第三方模型（Premium 及以上，按 API 价另计）。
- **定价：** 免费试用（限额不公开）；X 订阅：Plus $8/月、Premium $30/月、Super $100/月、Ultra $200/月（共享每周用量池）；API 按量 Grok 4.6 为 $2 输入/$6 输出每百万 tokens。早期资料称需 SuperGrok $30/月，已过时，以当前 grok.com/plans 为准。来源：https://www.lindy.ai/blog/grok-build ；https://grokmag.com/grok-build/
- **亮点：** 开源 CLI + 自研模型成本较低（grok-build-0.1）；与 X/Grok 生态打通。
- **短板：** 名称与产品线混乱（更名后新旧资料冲突）；免费额度不公开、限额不透明；中国区可用性无法核实。
- **与同类比：**同组里唯一开源 CLI，专用模型按 API 计价便宜（grok-build-0.1 为 $1 / $2 每百万 tokens）；但名称与原 Cursor 桌面版混用，是同组里身份最混乱的一个。
- **来源：** https://www.lindy.ai/blog/grok-build ；https://codersera.com/blog/xai-grok-build-skills-connectors-guide-2026/ ；https://grokmag.com/grok-build/

### 13. Codex App — codex app（OpenAI Codex）
- **类别：**类别 1A · 大厂平台（兼类别 3）
- **开发商/官网：** OpenAI；官网/入口 https://chatgpt.com/codex （Codex）与 ChatGPT 桌面 App；CLI 源码 https://github.com/openai/codex ，Apache-2.0（仅 CLI 开源）。
- **定位：** OpenAI 的编码智能体：读库、改文件、跑命令、代码评审；同一智能体分布在 CLI、IDE 扩展、ChatGPT 桌面 App、Codex Cloud（云端并行任务）四处。**注意：2026-07-09 起 Codex App 已并入 ChatGPT 桌面 App，不再是独立 App。**
- **形态：** 桌面 App（ChatGPT 桌面 App，macOS/Windows/Linux）+ CLI + IDE 扩展（VS Code/Cursor/Windsurf/Xcode/JetBrains）+ Web 云端 + iOS。
- **自主程度：** 可全自主：云端每任务独立隔离环境、可并行多任务、自动 PR 评审、Slack/Linear/GitHub 触发；本地需人在回路审批（沙箱默认开启）。
- **模型：** 自研 GPT 模型：GPT-6.1 Sol、GPT-6 Luna、GPT-6 Astra/Terra 等（按套餐）；API key 模式可用任意兼容模型。
- **定价：** Free $0（桌面 App 内 GPT-6 Luna，限量、按 rollout）；Go $8/月（同上）；Plus $20/月（CLI/IDE/Web/iOS 全开）；Pro $100/$200/$500/月；Business $20/用户/月（年付）。来源：OpenAI 定价页转述于 https://aftergradient.com/guides/what-is-codex ；https://www.aigamer.gg/tools/openai-codex
- **亮点：** 与 ChatGPT 订阅一体、云端并行 + 自动评审、沙箱默认开、CLI 开源。
- **短板：** Free/Go 仅限桌面 App，CLI/云端要 Plus 起；用量按 5 小时窗口计量、超量需买 credits，成本不透明。
- **与同类比：**同组里分级最细：Free / Go 只能用桌面端，CLI 与云端要 Plus 起；沙箱默认开启、自动 PR 评审是同组最完整的。
- **来源：** https://aftergradient.com/guides/what-is-codex ；https://www.aigamer.gg/tools/openai-codex

### 14. Emdash — emdash
- **类别：**类别 2A · GUI 工作台
- **开发商/官网：** General Action, Inc.（旧金山）；官网 https://emdash.com/ （文档在 emdash.sh/docs）；源码 https://github.com/generalaction/emdash ，Apache-2.0。
- **定位：** 开源 ADE：多个智能体并行跑在隔离 worktree 里，带 issue tracker 上下文、内置浏览器、diff 评审、排程、SSH 远程。
- **形态：** 桌面 App（macOS/Windows/Linux）。
- **自主程度：** 并行多智能体；支持排程 recurring 任务；自主程度取决于底层智能体。
- **模型：** 不自带模型；支持 34 个 CLI 智能体（含 Codex、Cursor、Claude Code、Amp、Antigravity、Copilot、Devin）。
- **定价：** 免费开源，$0；云端/企业版按询价（无公开价）。来源：https://www.aiwizard.ai/emdash ；https://rottenwifi.com/services/emdash/
- **亮点：** 支持的智能体数量最多档（34 个）、issue 集成（Linear/GitHub/Jira）与排程是差异化；YC W26。
- **短板：** 部分资料称新开发已转向 Emdash 2.0 云产品，Classic 版未来不明（无法核实）；需较强的 Git/分支/API key 知识，上手曲线陡。
- **与同类比：**同组接入智能体最多（34 个），且独有 issue tracker 集成（Linear / GitHub / Jira）与排程；代价是上手最陡，且有转向 2.0 云产品、Classic 版前途未明的说法（无法核实）。
- **来源：** https://www.aiwizard.ai/emdash ；https://rottenwifi.com/services/emdash/ ；https://www.anchorterminal.com/tools/emdash

### 15. Paradev — paradev（曾名 Superset）
- **类别：**类别 2A · GUI 工作台
- **开发商/官网：** Superset Inc.（YC P26，旧金山）；官网 https://paradev.com/ ；源码 https://github.com/ParadevAI/Paradev ；2026-10-25 由 Superset 更名，CLI 仍叫 `superset`。
- **定位：** 开源桌面工作区：让 Claude Code、Codex、OpenCode 等数百个智能体并行跑，每任务独立 worktree/分支；强项在团队层（云 workspace、自动化、插件）。
- **形态：** 桌面 App（macOS、Linux AppImage 实验性；Windows 暂无）+ CLI + TypeScript SDK + MCP server + iOS/Android App（Pro 起）。
- **自主程度：** 强并行（“run an army”）；支持事件驱动自动化、智能体编排 skill（`superset:orchestrate`）；人在回路评审合并。
- **模型：** 不自带模型；支持 Claude Code、Codex、OpenCode、Cursor、Gemini、Amp、Kiro、Pi、Mistral Vibe、Kimi、Devin、Copilot 等。
- **定价：** Free $0（1 用户、本地 workspace、桌面+CLI）；Pro $20/用户/月（$16 年付，远程访问、自动化、移动端）；Team $60/用户/月（$54 年付，云 workspace 150 小时/席）；Ultra $200/用户/月。来源：https://paradev.com/ ；https://www.aiagentslist.io/agents/paradev
- **亮点：** 融资最强（$11.5M seed，USV 领投）、团队/云功能最完整、号称 1/8 财富 500 强在使用（官网自述，无法独立核实）。
- **短板：** 无 Windows 版；免费版仅限本地单用户，远程/移动/云都要付费；许可证曾为 Elastic 2.0，2026-11-04 才转 MIT，旧资料有出入。
- **与同类比：**同组唯一认真做团队层的：云 workspace、事件驱动自动化、SDK / MCP 齐全，融资也最强；代价是无 Windows 版，免费版只限本地单用户。
- **来源：** https://paradev.com/ ；https://paradev.com/media ；https://www.aiagentslist.io/agents/paradev

### 16. Tern — tern
- **类别：**类别 2B · 原生轻量
- **开发商/官网：** 官网 https://www.tern.build/ ；Homebrew `shubham-1994/tern/tern-desktop`。**开发商/公司名无法核实**（官网未见公司名；另有无关的 tern.sh（代码评审 hook 工具）与 tern.travel（旅行 AI），均非本产品，请勿混淆）。
- **定位：** 原生 Mac ADE：一次提示、多个智能体并行、统一评审队列、一键合并；口号“Prompt. Review. Ship.”。
- **形态：** 桌面 App（macOS 12+，Apple Silicon/Intel，约 20MB）+ CLI（Linux/FreeBSD 亦可用，约 12MB）。
- **自主程度：** 并行多智能体；Conflict Radar 检测不同分支的文件重叠；一键合并；手机 App 可远程审批（资料称 iPhone App，未核实上架状态）。
- **模型：** 不自带模型；开箱支持 16 个智能体（Claude Code、Codex、Gemini CLI、Cursor、Copilot、OpenCode、Aider、Goose、Amp、Auggie、Crush、Factory Droid、Grok、Kimi、Kiro、Qwen），任意 CLI 智能体可加标签页。
- **定价：** 免费（官网称 Free；闭源但二进制与校验和公开）；未见付费定价页。来源：https://www.tern.build/
- **亮点：** 极轻（20MB App / 12MB CLI、0 运行时依赖）、Conflict Radar、原生非 Electron。
- **短板：** 桌面仅 macOS、闭源、App 未经 Apple 公证（需手动“仍要打开”）；公司/团队信息不透明，长期维护无法核实。
- **与同类比：**同组最轻（约 20MB App、0 运行时依赖），且独有 Conflict Radar 分支冲突检测；代价是桌面仅 macOS、闭源、App 未经 Apple 公证、公司信息不透明。
- **来源：** https://www.tern.build/ ；https://www.everydev.ai/tools/tern

### 17. Cmux — cmux
- **类别：**类别 2C · 终端 / TUI
- **开发商/官网：** 官网 https://cmux.com/ ；定价 https://cmux.com/pricing （核查于 2026-12-02 的二手记录）；源码 GitHub（GPL-3.0-or-later 客户端，服务端 BUSL-1.1）。**开发商公司名无法核实**（官网未在检索结果中显示公司名）。
- **定位：** 原生 macOS 终端（基于 Ghostty 渲染库）：为并行跑多个智能体 CLI 而生的“终端+工作区”，垂直标签页显示分支/PR/端口/未读，智能体需要你时亮环提醒。
- **形态：** 桌面终端 App（macOS 14+，Apple Silicon/Intel）+ iOS 伴侣（beta/Pro 起）；Windows/Linux 在 waitlist，无版本。
- **自主程度：** 本身不写代码、不自带模型；并行多终端会话，通知驱动的人在回路；云 VM 可跑云端智能体。
- **模型：** 不自带模型；任何能在 shell 跑的智能体都可用（官方列 Claude Code、Codex、OpenCode、Gemini、Kiro、Aider、Goose、Amp、Cline、Cursor 等 30+）。
- **定价：** Free $0（本地终端全功能）；Plus $15/月（1 台云 VM）；Pro $50/月（$40 年付，5 台云 VM + iOS App）；Max $200/月；Team $60/用户/月。来源：https://www.revoyant.com/product/cmux ；http://ide.tools/tools/cmux/
- **亮点：** 终端原生体验 + 注意力管理（亮环/未读徽章/通知）是同类中最细的；本地终端完全免费且开源。
- **短板：** 仅 macOS，Windows/Linux 用户无法用；本质是终端而非 ADE（不建 worktree、不做 diff 评审，需配合其他工具）。
- **与同类比：**同组注意力管理最细（亮环 / 未读徽章 / 通知）；但它本质只是终端——不建 worktree、不做 diff 评审，必须配合其他工具使用。
- **来源：** https://www.revoyant.com/product/cmux ；https://vibecodinghub.org/blog/cmux-review

### 18. Cloudroom — cloudroom
- **类别：**类别 2D · 云端 / 协作
- **开发商/官网：** Cloudroom（创始人 David Ondrej，波兰团队，2026 年成立）；官网 https://www.cloudroom.dev/ ；定价 https://www.cloudroom.dev/pricing ；文档 https://www.cloudroom.dev/docs
- **定位：** 开源云端智能体平台：一个 App 跑本地与云端智能体，云端每智能体一个隔离沙箱，合上笔记本也能继续跑；可自托管核心（Rust core，Ubuntu 24.04）。
- **形态：** 桌面 App（macOS/Windows/Linux）+ Web/移动 Web（cloudroom.dev/m，可加到主屏幕）+ 自托管 core。
- **自主程度：** 并行多智能体（云端 10 个：Claude Code、Codex、Pi、Cursor、OpenCode、fx、Hermes、Devin、Droid、OpenClaw 等；本地更多）；人在回路评审。
- **模型：** 不自带模型；各智能体用自有订阅/API，Cloudroom 不经手 token、不收模型费。
- **定价：** Free $0（本地无限 + 每月 1,000 Cloud Credits + 每月 10 个新云线程）；Pro $50/月（55,000 credits）；Super $150/月（180,000）；Ultra $500/月（650,000）。来源：https://www.cloudroom.dev/ ；https://www.cloudroom.dev/docs/faq
- **亮点：** 免费版就给云端 credits（同类中少见）+ 可自托管、Apache-2.0 开源；其桌面 App 基于 bb（get-bb）构建，见官网 FAQ 自述。
- **短板：** 2026 年新成立的小团队，品牌与合规背书弱；提交历史被第三方评为“发布快照镜像式”，开源过程透明度一般；云端免费额度用完即停。
- **与同类比：**全部编排类里唯一免费版就给云端额度的（每月 1,000 credits），合上笔记本任务也能继续跑；代价是 2026 年新成立的小团队，品牌与合规背书弱。
- **来源：** https://www.cloudroom.dev/ ；https://www.cloudroom.dev/about ；https://www.cloudroom.dev/docs/faq

### 19. Conductor — conductor
- **类别：**类别 2A · GUI 工作台
- **开发商/官网：** 原 Melty Labs（YC S24）；官网 https://conductor.build/ 。**⚠️ 已被收购/正在关闭：2026-11-04 Meta 确认收购，团队加入 Meta Superintelligence Labs；云服务 2026-11-20 关闭；本地 App 2027 年初停止更新（多家二手信源一致，官网当前状态无法核实）。**
- **定位：** Mac App：把 Claude Code、Codex、Cursor、OpenCode 并行跑在隔离 workspace（worktree）里，内置 diff 评审与合并流程。
- **形态：** 桌面 App（仅 macOS）+ iOS App（Pro 起）+ 云端 workspace（已关闭）。
- **自主程度：** 并行多智能体；人在回路评审合并。
- **模型：** 不自带模型；用已有订阅/key。
- **定价：** Free $0（本地）；Pro $50/月（云 workspace、多人、API、移动端）；Teams $60/用户/月；Enterprise 定制。**但上述付费档随收购已失效/即将失效，购买前必须以官网为准。**来源：https://tooldirectory.ai/tools/conductor ；https://www.aiignitions.com/conductor-review
- **亮点：** 曾是 Mac 上最 polished 的并行 ADE 之一，评审-合并流程顺滑。
- **短板：** **已被收购、即将停更，新用户不应再投入**；仅 macOS；不开源。
- **与同类比：**同组体验曾最精致，但已被 Meta 收购、云服务已关、本地 App 即将停更——它的差异不在功能，在于已经出局。
- **来源：** https://tooldirectory.ai/tools/conductor ；https://www.aiignitions.com/conductor-review

### 20. Herdr — herdr
- **类别：**类别 2C · 终端 / TUI
- **开发商/官网：** Herdr, Inc.（创始人 Ogulcan Celik）；官网 https://herdr.dev/ ；源码 https://github.com/herdrdev/herdr 等，Apache-2.0。
- **定位：** 智能体多路复用器（agent multiplexer）：让多个编码智能体住在后台 server 里，关终端/合盖/断 SSH 也不停；侧边栏实时显示 working/blocked/done/idle。
- **形态：** 两条线并存——Herdr TUI（终端内，v0.9.5，52k+ stars）与 Herdr App + herdr-core（原生桌面 App，macOS/Windows/Linux）+ iOS/iPad/Android App；两者不共享会话，需二选一。
- **自主程度：** 并行多智能体；智能体可通过 CLI（`hc run`）互相派生助手；人在回路（状态栏提醒需你决策）。
- **模型：** 不自带模型；识别 22 个智能体 CLI（Claude Code、Codex、Cursor、OpenCode、Copilot、Grok、Pi、Devin、Kimi、Hermes 等）。
- **定价：** 免费开源，$0；YC + Bessemer $6M seed（2026-09）。来源：https://herdr.dev/.well-known/ai.txt ；https://www.bitdoze.com/herdr-agent-multiplexer/
- **亮点：** GitHub stars 最高档（TUI 52k+）、终端多路复用 + 状态感知是其独创点；App 版可让智能体用提示词改 App 自身布局/JS mods（1507 个 mods 画廊）。
- **短板：** 两条产品线分裂（TUI 与 App 不互通）易让新人选错；App 版仅 v0.1.x 早期；mods 为可信代码、无沙箱，有安全提示。
- **与同类比：**同组独有状态感知（working / blocked / done / idle）与关终端 / 断 SSH 不断线；代价是 TUI 与桌面 App 两条产品线不互通，新人容易选错。
- **来源：** https://herdr.dev/.well-known/ai.txt ；https://www.bitdoze.com/herdr-agent-multiplexer/ ；https://termdex.dev/tools/herdr

### 21. Claude Desktop — claude desktop（Anthropic Claude）
- **类别：**类别 1A · 大厂平台（兼类别 3）
- **开发商/官网：** Anthropic；官网 https://claude.com/ ；定价 https://claude.com/pricing （检索结果中为带参链接，以 claude.com/pricing 为准）。
- **定位：** Anthropic 的通用 AI 助手桌面 App（聊天、写作、研究、文档/表格/幻灯片、Cowork 多步任务），其 Code 标签页内置 Claude Code，可作编码入口；**不是纯编码 ADE**，截图中列入应理解为“Claude Code 的桌面入口”。
- **形态：** 桌面 App（macOS/Windows，Linux beta）+ Web + iOS/Android + Chrome 扩展。
- **自主程度：** Cowork 可把多步任务交给云端/桌面持续跑、可排程；编码时 Claude Code 可自主改文件、跑命令，需权限审批；支持云端会话、子智能体。
- **模型：** 自研 Claude 模型：Opus 5.5、Sonnet 5.5、Haiku 5.5、Fable 5.1 等（按套餐）；不接入 GPT/开源模型，不可自带 key 作主力（API key 另走 Anthropic Console/Bedrock/Vertex/Foundry，仅 Claude Code 侧）。
- **定价：** Free $0（Sonnet/Haiku、有限用量、5 个项目）；Pro $20/月（$17 年付，含 Opus + Claude Code）；Max $100/月（5x Pro）；Ultra $200/月；Team $20–$25/席。来源：https://claude.com/ （定价页）
- **亮点：** 模型能力公认顶级、Claude Code 含在 Pro 里、跨聊天/编码/办公一体化、记忆与 Projects。
- **短板：** 免费版无 Claude Code、无 Opus；用量按 5 小时/每周窗口计量、不公开具体条数；中国区官方可用性无法核实（需自行确认网络与支付）。
- **与同类比：**同组里唯一不是纯编码产品：编码只是 Code 标签页，本体是聊天 / 办公助手；只认 Claude 模型、不能自带 key 作主力，与同组的多模型路线相反。
- **来源：** https://claude.com/ ；https://www.techplained.com/claude-code-vs-codex

### 22. Devin — devin
- **类别：**类别 1B · 云端服务
- **开发商/官网：** Cognition（旧金山，2023 年成立，创始人 Scott Wu 等）；官网 https://devin.ai/ （检索中未直接返回官网链接，以 devin.ai 为通用入口，定价以官网定价页为准）；2026-06-02 Windsurf 编辑器更名为 Devin Desktop。
- **定位：** 最早出圈的全自主 AI 软件工程师：接任务后在自有云 VM 里规划、写码、测试、开 PR；现为“云端智能体 + 桌面编辑器（原 Windsurf）+ CLI”三件套。
- **形态：** 网页/云端 + 桌面 App（Devin Desktop，macOS/Windows/Linux）+ CLI + Slack/GitHub/Linear 集成。
- **自主程度：** 可全自主跑完长任务；支持并行多会话（Pro 最多 10 个云会话）；人在回路评审 PR。
- **模型：** 自研 SWE 模型（SWE-2，付费版免费使用）+ 可用 Claude、GPT、Gemini 等前沿模型（按套餐）。
- **定价：** Free $0（轻量额度、有限模型、无限 Tab 补全）；Pro $20/月；Max $200/月；Teams 固定 $80/月（最多 100 人，共享预付 credits，2026-11-12 后改为固定价）；Enterprise 按 ACU 合约价。超量按 API 价另计。来源：https://devshot.co/reviews/devin-review ；https://continuumcode.ai/guides/devin-ai/
- **亮点：** 全自主标杆、云端沙箱最成熟、品牌与融资最强（2026-09 估值 $48B，第三方报道）。
- **短板：** 额度不公开具体数字、超量按 API 价计费导致重度使用成本难预测；免费版无云端智能体；曾有 $500/席的旧价，旧资料易误导。
- **与同类比：**同组资历最老、云端沙箱最成熟；代价是额度不公开、超量按 API 价计费，重度使用成本最难预估。
- **来源：** https://devshot.co/reviews/devin-review ；https://continuumcode.ai/guides/devin-ai/ ；https://toolist.ai/tools/devin

### 23. Amp — amp
- **类别：**类别 1B · 云端服务（兼类别 3）
- **开发商/官网：** Amp Frontier Corporation（2025-12-02 自 Sourcegraph 分拆独立）；官网 https://ampcode.com/ ；文档 https://ampcode.com/docs/pricing
- **定位：** 前沿编码智能体 + 开发环境：智能体跑在远程机器“orbs”上，合盖后继续跑，可排程/webhook 唤醒、手机查看；另有自托管 orbs。
- **形态：** 终端 CLI + 网页 + 桌面 App（macOS/Windows，Windows App 2026-11 新增）+ iOS/Android App。
- **自主程度：** 可全自主；并行多线程/orbs；支持排程与自动化。
- **模型：** 多模型：120 个模型（官网模型页），可接 Anthropic、OpenAI、Google、xAI 的 API key，或用 ChatGPT/SuperGrok 订阅，或走 Bedrock/Vertex/Foundry/OpenRouter；Amp 收模型费时按 provider 价无加价。
- **定价：** Hobby 免费（$0，全功能；自带订阅/key、无 Amp token 费；自托管 orbs 免费，托管 orbs 按量 $0.08–$2.13/小时）；Individual Megawatt $20/月（含 45,000 orb 分钟）；Gigawatt $200/月；Teams 不另收费；Enterprise 定制。来源：https://recatools.com/ai-directory/sourcegraph-amp/ ；https://codeassistreview.com/review/sourcegraph-amp-review/
- **亮点：** 定价模式独特——为算力而非 token 收费，BYO 模型无加价；orbs 隔离 + 自托管免费；学生/教师 Megawatt $10/月。
- **短板：** 2026-09-13 才改为免费 Hobby，旧资料（广告免费版/每日额度）已过时；Tab 补全已于 2026-01 底停用，需另配 Cursor/Copilot/Zed。
- **与同类比：**同组计费逻辑独一无二：为算力（orb 分钟 / 小时）而非 token 付费，BYO 模型无加价；但不做 Tab 补全，需另配编辑器。
- **来源：** https://recatools.com/ai-directory/sourcegraph-amp/ ；https://keenverdict.com/review/amp

### 24. Factory — factory（Droid）
- **类别：**类别 1B · 云端服务（兼类别 3）
- **开发商/官网：** Factory（原 factory.ai，现 factory.com）；官网 https://factory.com/ ；定价 https://factory.com/pricing ；文档 https://docs.factory.com/pricing/individuals
- **定位：** 智能体原生软件开发平台：Droids 可规划、写码、验证、评审、交付；覆盖桌面、CLI、IDE、CI、Slack。
- **形态：** 桌面 App（Factory App，macOS/Windows）+ Droid CLI（macOS/Linux/Windows）+ IDE 扩展（VS Code/Cursor/Windsurf、JetBrains via ACP、Zed）+ Web/移动会话同步 + Droid Exec（CI 无头模式）。
- **自主程度：** 可全自主（Droid Computers 为持久远程环境）；并行多 Droid；支持后台云端/本地智能体。
- **模型：** 模型无关：Claude、GPT-6、Gemini、Grok + Droid Core 开源权重模型（Inkling、Mistral Large 4、GLM-5.3、Kimi K3.1 Pro、Qwen3.8 Max、DeepSeek V4.1 Flash 等，名单常变）+ Factory Router 自动选型；支持 BYOK（仅 CLI/桌面）。
- **定价：** **存在版本出入，需标注**：2026-12-01 的新核查称 Free $0（自带 ChatGPT/Copilot/OpenRouter/Vercel Gateway 登录或自带 key）；Pro $20/月；Plus $100/月（约 5x Pro）；Max $200/月（约 10x）；Teams $60/月+ $40/席。2026-11-03 及更早的核查称“无免费计划，起价 $20”。以 2026-12-01 的最新核查与官网定价页为准。来源：https://www.developersdigest.tech/blog/factory-droid-pricing-plans-rate-limits-2026 ；https://reveneau.com/guides/autonomous-coding-agents-compared/factory-droids
- **亮点：** 模型选择最广 + 企业级合规（SOC 2 Type II、ISO 27001/42001、零留存、on-prem 选项）；Droid Computers 持久环境。
- **短板：** 用量按 5 小时/7 天/30 天三重滚动限流 + 不同模型有倍率，成本与限额难算；托管 Droid Computers 要 Plus（$100）起；BYOK 不覆盖 Web/移动端。
- **与同类比：**同组模型选择最广（多厂商 + 开源权重 + Router 自动选型）、企业合规最全；代价是 5 小时 / 7 天 / 30 天三重滚动限流加模型倍率，限额最难算，托管环境要 $100 起。
- **来源：** https://www.developersdigest.tech/blog/factory-droid-pricing-plans-rate-limits-2026 ；https://www.stork.ai/en/factory-ai

### 25. Replicas — replicas
- **类别：**类别 1B · 云端服务
- **开发商/官网：** Replicas（创始人 Connor，YC 相关优惠）；官网 https://replicas.dev/ ；定价 https://replicas.dev/pricing/ ；文档 https://docs.replicas.dev/admin/billing
- **定位：** 云端编码智能体平台（面向工程团队）：把 Claude Code、Codex、Cursor、Gemini、Muse Code、OpenCode、Pi 等跑在隔离云 VM 里，从 Slack/Linear/GitHub/GitLab/看板派活，交付 PR。
- **形态：** 网页看板 + 桌面 App + iOS/Android App + CLI + API + Slack/Linear/GitHub/GitLab/Sentry 集成。
- **自主程度：** 可全自主；并行多 workspace（试用期最多 50 个并行）；人在回路评审 PR。
- **模型：** 不自研；用各智能体自有订阅/API（Claude 订阅/Anthropic key/Bedrock/Foundry；Codex 用 ChatGPT 订阅/OpenAI key 等）；Replicas 只收 VM 分钟费，不转售模型。
- **定价：** 免费试用 $100 用量（无卡、无时限）；Developer $50/月（含 $50 用量）；Team $200+/月（$100 递增，含等值用量）；Enterprise 定制。VM 按分钟：small $0.004、large $0.008、ultra $0.016/分钟，超量 1.5 倍。**旧资料（Hobby 免费/$120/席）已过时，以当前官网为准。**来源：https://replicas.dev/pricing/ ；https://app.replicas.dev/llm-info
- **亮点：** 团队派活入口最全（Slack/Linear/GitHub/GitLab/Sentry 自动化）；按 VM 分钟而非按席收费，席位免费；有 YC $1,000/月优惠（文档称）。
- **短板：** 无长期免费版，只有 $100 一次性试用；面向团队，个人开发者起价 $50/月偏高；品牌声量小于 Devin。
- **与同类比：**同组最团队化：派活入口最全（Slack / Linear / GitHub / GitLab / Sentry），按 VM 分钟收费、席位免费；但没有长期免费版，个人起价 $50 / 月为同组最高。
- **来源：** https://replicas.dev/pricing/ ；https://replicas.dev/ ；https://docs.replicas.dev/admin/billing

### 26. Nimbalyst — nimbalyst
- **类别：**类别 5 · 可视化（兼类别 2）
- **开发商/官网：** Nimbalyst；官网 https://nimbalyst.com/ ；产品页 https://www.nimbalyst.com/product/ ；源码 https://github.com/Nimbalyst/nimbalyst ，MIT（桌面与 iOS App）。
- **定位：** 智能体原生可视化工作区：为 Claude Code/Codex 配上 WYSIWYG Markdown、Monaco 代码、CSV、UI mockup、Excalidraw、ERD、Mermaid 等 7+ 可视化编辑器 + 会话看板 + 追踪式 diff 评审 + wiki。
- **形态：** 桌面 App（macOS/Windows/Linux）+ iOS App（监控/评审/聊天）+ Web console（console.nimbalyst.com，团队共享）+ `nim` CLI。
- **自主程度：** 并行多会话（可 worktree 隔离）；人在回路评审（追踪式文本编辑需确认后提交）；智能体可写 wiki/文档。
- **模型：** 不自带模型；Claude Code 与 Codex 为一等公民，OpenCode/GitHub Copilot 为 alpha。
- **定价：** 个人免费（无功能限制、无试用期）；Teams 为付费版（共享文档/tracker/团队聊天，Beta 期免费，**具体价格无法核实**，官网未公开数字）。来源：https://nimbalyst.com/ ；https://www.nimbalyst.com/product/
- **亮点：** 同类中唯一以“可视化编辑器 + 文档/wiki”为核心的，适合做规划/文档/评审而非纯写码；MIT 开源、SOC 2 Type 2（官网自述）。
- **短板：** 只深度支持 Claude Code/Codex 两个智能体，生态窄；团队版价格不公开；知名度低，社区规模无法核实。
- **与同类比：**同类里唯一把可视化编辑器（Markdown / CSV / mockup / ERD / Mermaid）与 wiki 做成核心，适合规划与文档；代价是只深度支持 Claude Code 与 Codex 两个智能体。
- **来源：** https://nimbalyst.com/ ；https://www.nimbalyst.com/product/ ；https://nimbalyst.com/features/

### 27. Gas Town — gas town
- **类别：**类别 2D · 云端 / 协作（兼类别 5）
- **开发商/官网：** **双线并存，需区分**：（a）开源版：Steve Yegge 发起，gastownhall 组织，源码 https://github.com/gastownhall/gastown ，MIT，约 19k stars；（b）Kilo 版：Kilo（kilo.ai）基于 Gas Town 开放协议的实现，入口 https://kilo.ai/docs/code-with-ai/gastown ，跑在 app.kilo.ai/gastown。另有 Voyager（vgercode.com）的同名实现，属同一协议的不同实现。
- **定位：** 多智能体编排系统：一个“Mayor”（协调员）+ 多个“Polecats”（编码智能体）+ 代码评审智能体，在持久化“小镇”（town）里分工做功能、修 bug、维护项目；底层有 Beads 持久化工作追踪。
- **形态：** CLI（`gt`，macOS/Linux/Windows/Docker）+ Web 看板（`gt dashboard`）+ 终端 feed；Kilo 版为 Web App。
- **自主程度：** 可高度自主（Mayor 持续运行、 convoy 式推进）；支持 20–30 个智能体规模（README 自述，未独立验证）；人在回路通过 Mayor 对话干预。
- **模型：** 不自带模型；开源版预设 11 个智能体运行时（Claude Code、Codex、Gemini、Cursor、Copilot、Amp、OpenCode 等）；Kilo 版用 Kilo 模型网关。
- **定价：** 开源版免费 MIT，$0；Kilo 版 Gas Town 云算力约 $1.20/小时（按秒计，第三方转述 Kilo 定价，**未在官网定价页直接核实**）；Kilo 本身个人免费、Teams $15/用户/月、Kilo Pass $19/$49/$199/月。来源：https://kilo.ai/docs/code-with-ai/gastown ；https://termdex.dev/tools/gas-town ；https://cataleosoftware.com/ai-code/kilo-code-vs-refact-ai/
- **亮点：** 编排理念最独特（Mayor + Polecats + Beads 持久记忆）；开源版星标高（19k）、社区热度高；与 Kilo 免费模型生态衔接好（对任务委托人直接相关）。
- **短板：** **作者自述原版“已退役”（yegge.ai 称 Gas Town 是第一代软件工厂、现已退役，继任者为 Gas City）**；最新 tag v1.2.1 为 2026-06-06，512 个 open issues/PRs，项目状态不够 settled；概念多（Mayor/Rigs/Beads/Wasteland），上手曲线陡。
- **与同类比：**同组编排层级最高：Mayor 协调员 + Beads 持久化工作追踪，号称可跑 20–30 个智能体；代价是概念最重、上手最陡，且开源原版已被作者宣布退役。
- **来源：** https://kilo.ai/docs/code-with-ai/gastown ；https://termdex.dev/tools/gas-town ；https://yegge.ai/code

### 28. Claude Squad — claude squad
- **类别：**类别 2C · 终端 / TUI
- **开发商/官网：** smtg-ai 组织（开源项目）；官网 https://smtg-ai.github.io/claude-squad/ ；源码 https://github.com/smtg-ai/claude-squad ，AGPL-3.0。**非 Anthropic 官方产品。**
- **定位：** 终端 TUI 编排器：把 Claude Code（默认）、Codex、Gemini CLI、Aider、OpenCode、Amp 等并行跑在各自 tmux 会话 + Git worktree 里。
- **形态：** CLI/TUI（`cs` 命令，Go 单二进制；macOS/Linux；Windows 构建存在但未在 README 中说明，需 WSL/tmux）。
- **自主程度：** 并行多会话；可暂停/恢复、逐会话 diff 预览、一键提交/推送；自主程度取决于底层智能体；无远程/云、无 issue 板。
- **模型：** 不自带模型；用已有订阅/key；可按 profile 为每会话选不同智能体。
- **定价：** 免费开源 AGPL-3.0，$0。
- **亮点：** 最轻量、最透明：仅依赖 tmux + `gh` CLI，无服务器、无账号、无托管中继；2025-03 发布，8.8k stars。
- **短板：** 功能极简（无用量统计、无行内评审回写、无 MCP/API/远程）；最新 release v1.0.20 为 2026-08-20，近 4 个月无新版本（最后提交 2026-11-13），迭代放缓；AGPL-3.0 对商用托管有限制。
- **与同类比：**同组最极简：仅依赖 tmux + gh CLI，无服务器、无账号、无托管中继；代价是无远程 / 无用量统计 / 无 MCP，且已近 4 个月无新版本。
- **来源：** https://innfactory.ai/en/ai-harness/claude-squad/ ；https://www.reviewramble.com/github-repos/claude-squad ；https://termdex.dev/tools/claude-squad

### 29. Vibe Kanban — vibe kanban
- **类别：**类别 5 · 可视化
- **开发商/官网：** Bloop AI Limited（英国）；官网 https://www.vibekanban.com/ ；源码 https://github.com/BloopAI/vibe-kanban ，Apache-2.0，约 28.9k stars。
- **定位：** 任务看板管理工具：把 AI 编码任务放上 Kanban 板，多个智能体（Claude Code、Codex、OpenCode 等）在各自 worktree 并行跑，带评审与 PR 流程。
- **形态：** Web App（本地 `npx vibe-kanban` 启动，浏览器打开）+ API/MCP server + 远程访问；桌面/移动端为 Web 形态。
- **自主程度：** 并行多智能体；看板驱动的人在回路（建任务→派智能体→评审→合并）。
- **模型：** 不自带模型；用已有订阅。
- **定价：** **⚠️ 已关停，价格失效**：官网定价页仍显示 Free $0 / Pro $30/用户/月 / Enterprise 定制，但 2026-04-10 关停公告称订阅已终止、云功能（共享 issues/projects/组织）30 天后移除，项目转为社区维护开源、本地版免费。两者矛盾，以关停公告为准。来源：https://termdex.dev/tools/vibe-kanban ；https://www.theaiorion.com/tools/vibe-kanban
- **亮点：** 看板+任务管理是最直观的并行管理形态；星标高（28.9k）、本地一键启动。
- **短板：** **厂商已关停，云功能已移除，社区维护路线图未见**；最新 release 为 2026-04-24，之后只有零星提交；不适合作为主力长期投入。
- **与同类比：**同类里形态最纯粹：一块看板管全部任务，本地 npx 一键启动、星标约 28.9k；但厂商已关停、云功能已移除，只剩社区维护。
- **来源：** https://termdex.dev/tools/vibe-kanban ；https://effecthub.net/ai/vibe-kanban

### 30. Antigravity — antigravity（Google）
- **类别：**类别 1A · 大厂平台（兼类别 3）
- **开发商/官网：** Google；官网 https://antigravity.google/ （检索中以 antigravity 相关产品页为准，定价见 Google AI 订阅页）；IDE/CLI/App 同属一个 agent harness。
- **定位：** Google 的智能体优先开发平台：可规划、执行、测试、评审复杂任务，支持多工作区并行智能体；含桌面 App、IDE、CLI（`agy`）、编辑器扩展、Python SDK。
- **形态：** 桌面 App（Antigravity App）+ IDE + CLI + VS Code/Visual Studio/JetBrains/Zed/Xcode/Eclipse 扩展 + Web。
- **自主程度：** 可全自主（Auto 模式下安全命令无需确认）；并行多智能体；支持排程（`/schedule`）、浏览器操作、artifact 验证。
- **模型：** 自研 Gemini 为主：Gemini 3.8 Flash（免费）、Gemini 4 Hydrogen/Neon/Argon/Carbon（按套餐）；付费版可加 Claude Sonnet/Opus 5.5；另有 GPT-OSS-120b（开源权重，2026-11-30 后免费版移除 Claude/GPT-OSS，仅留 Gemini）。**不自带 key 换量**（CLI 可用自有 Gemini API key 除外）。
- **定价：** Free $0（Gemini 3.8 Flash、每周刷新额度、约每日 20 请求的第三方统计）；Google AI Plus $4.99/月；Pro $19.99/月（$199.99/年，5 小时刷新额度）；Ultra $99.99 或 $199.99/月。来源：https://fastero.com/blog/google-antigravity ；https://pandromeda.com/software/google-antigravity-vs-openai-codex-pricing-models-which-to-use
- **亮点：** Google 官方、免费即可用、多形态（App+IDE+CLI+扩展）最全、浏览器验证与 artifact 能力强。
- **短板：** 免费额度一再缩减（2025-11 为 250 请求/天，2025-12 砍至 20/天）；模型名单变动极频（每月都在变）；中国区官方可用性无法核实。
- **与同类比：**同组里免费门槛最低、形态最多（App + IDE + CLI + 扩展），但免费额度缩减最快（约 250 → 20 请求 / 天）、模型名单每月变，稳定性是短板。
- **来源：** https://fastero.com/blog/google-antigravity ；https://www.activepieces.com/blog/google-antigravity-pricing-2026-plans-and-limits

---

## 四维点评

### 成熟度与可信度

最高的是 Devin、Amp、Factory、Codex、Claude Desktop、Antigravity（大厂 / 高融资 / 高市占）；Orca、T3 Code、Paradev 是开源编排层中可信度最高的三个；其余多为 2026 年新出的个人 / 小团队项目，可信度取决于 stars、融资与更新频率，不宜直接用于生产主力。

### 免费友好度

最友好的是 T3 Code、Orca、Traycer、Paseo、Zeron、bb、Herdr、Claude Squad（壳完全免费，只付模型费）；其次是 Antigravity、Codex、Claude Desktop（大厂免费额度但限量且常缩减）；最不友好的是 Replicas（仅 $100 一次性试用）、Conductor / Vibe Kanban（已停）。

### 并行 / 多智能体能力

最强的是 Capy（Captain 指挥数百线程）、Paradev（「army」+ 自动化）、Orca / T3 Code / Traycer（worktree 并行 + 移动端）、Devin / Amp / Factory（云端并行会话）；最弱的是 Claude Squad（仅 tmux + worktree，无编排）、Cmux（仅终端分屏）。

### 上手成本

最低的是 Antigravity、Codex、Claude Desktop（装 App 登录即用）、Vibe Kanban（npx 一键）；其次是 Orca / T3 Code（装 App + 登录已有智能体即可）；最高的是 Gas Town（概念多、需配 Beads / Dolt）、bb（需自配 provider CLI 与插件）、Emdash（需 Git / API key 知识）。

## 推荐：给已在用 Muse、Mistral Vibe CLI、Kilo 免费模型的独立开发者

前提：优先免费友好、能直接提升日常编程效率、能复用已有订阅 / 免费模型。各产品在中国区的网络与支付可用性本次均未核实，试用前请自行确认。

### 1. T3 Code（首选 · 类别 2A）

免费开源 MIT、跨 macOS / Windows / Linux、Web + iOS / Android 全端，可把已有的 Claude、Mistral Vibe、Kilo（经 CLI）等智能体统一到一个窗口并行跑，worktree 隔离 + 一键 PR，最直接提升多任务并行效率，且零新增模型费。官网 https://t3.codes

### 2. Orca（类别 2A · 与 T3 二选一即可）

同样免费开源 MIT、功能最全（终端 + 浏览器 + SSH + 移动端），适合已在用多个 CLI、想在一个 ADE 里全部管起来的开发者；若已选 T3 Code，可跳过 Orca，避免重复投入。官网 https://orca.dev/

### 3. Antigravity（类别 1A · Google）

免费即可用 Gemini 模型、多形态（App + IDE + CLI agy），与 Kilo / Mistral 形成互补，等于零成本多一个主力智能体；注意免费额度已砍至每日约 20 请求（第三方统计），需控制用量。来源 https://fastero.com/blog/google-antigravity

### 4. Traycer（类别 2D）

个人免费版最慷慨（无限会话 + 云同步 + 移动端），且支持 Kilo Code（其列出的 22 个智能体提供方含 Kilo Code），Task 共享规格 / ticket 的协作模型适合把 Kilo 免费模型纳入统一任务管理；只做本地单人开发的话 T3 / Orca 已够，Traycer 是「想加任务管理」时的升级选项。官网 https://traycer.ai/pricing

### 5. Paradev（类别 2A · 备选，团队向）

免费版本地单用户够用，Pro $20 / 用户 / 月才需付费；适合未来想组小团队、需要云 workspace 与自动化时再升级，个人现阶段先用免费版体验即可，不必付费。官网 https://paradev.com/

现阶段不推荐试用：Conductor、Vibe Kanban（已停）；Replicas、Devin Max、Factory Plus（起价高、面向团队）；Gas Town（概念重、上手陡，且原版已退役，Kilo 版可等稳定后再试）。

## 无法核实清单

以下是本次调研明确未能确认的事项，报告中不作断言：

- 各产品在中国大陆的网络可达性、支付方式（人民币 / 支付宝 / 微信）与合规状态——均未核实。
- Tern、Cmux 的开发商公司全名与融资情况；Nimbalyst Teams 的具体价格；Paseo 是否有付费版。
- Grok Build 在原图中到底指终端 CLI，还是 2026-11-30 更名后的 Cursor 桌面 App——两者在本报告中并列说明。
- Factory 免费版：2026-12-01 新核查称有 Free $0，2026-11-03 及更早核查称无免费版，两者冲突，以官网 factory.com/pricing 为准。
- Replicas 旧价（Hobby 免费 / $120 每席）与新价（$50 / 月）冲突，以当前官网 replicas.dev/pricing 为准。
- 各工具的精确用量上限（Claude Pro 具体条数、Antigravity 免费版每日约 20 请求为第三方统计、Devin 各档额度）——厂商多不公开具体数字。
- 本报告未逐一安装实测，所有「亮点 / 短板」均来自官网自述与第三方评测的转述，非实测结论。

## Sources（主要来源，按工具分组，均为本次检索中返回的原文链接）

- Synara: https://www.trysynara.com/ ；https://www.everydev.ai/tools/synara ；https://termdex.dev/tools/synara
- Capy: https://capy.ai/ ；https://capy.ai/llm-info ；https://capy.ai/pricing
- Zeron: https://index.devtoolwatch.com/tools/zeronsh-zeron/ ；https://www.everydev.ai/tools/zeron-sh
- bb: https://www.scriptbyai.com/bb-ai-coding-agent-ide/ ；https://www.everydev.ai/tools/bb-agent-ide ；https://claudeers.com/bb
- T3 Code: https://www.paralect.com/stack/t3-code ；https://trtc.io/blog/details/t3-code ；https://dev.to/euk_ela_a3e7ed01aa3f7314e/t3-code-one-control-surface-for-7-coding-agents-37bi
- Paseo: https://paseo.sh/docs ；https://raw.githubusercontent.com/getpaseo/paseo/HEAD/README.md
- Monocode: https://index.devtoolwatch.com/tools/hardbeat920-monocode/ ；https://followagents.com/en/agents/monocode
- super.eng: https://super.engineering/ ；https://super.engineering/docs/run-agents/ ；https://amux.io/compare/amux-vs-super-engineering/
- Orca: https://orca.dev/ ；https://index.devtoolwatch.com/tools/stablyai-orca/ ；https://www.promptquorum.com/power-local-llm/orca-review
- Diri: https://diri.sh/ ；https://diri.sh/docs/
- Traycer: https://traycer.ai/pricing ；https://traycer.ai/about ；https://docs.traycer.ai/account/pricing
- Grok Build: https://www.lindy.ai/blog/grok-build ；https://codersera.com/blog/xai-grok-build-skills-connectors-guide-2026/ ；https://grokmag.com/grok-build/
- Codex: https://aftergradient.com/guides/what-is-codex ；https://www.aigamer.gg/tools/openai-codex
- Emdash: https://www.aiwizard.ai/emdash ；https://rottenwifi.com/services/emdash/ ；https://www.anchorterminal.com/tools/emdash
- Paradev: https://paradev.com/ ；https://paradev.com/media ；https://www.aiagentslist.io/agents/paradev
- Tern: https://www.tern.build/ ；https://www.everydev.ai/tools/tern
- Cmux: https://www.revoyant.com/product/cmux ；https://vibecodinghub.org/blog/cmux-review ；http://ide.tools/tools/cmux/
- Cloudroom: https://www.cloudroom.dev/ ；https://www.cloudroom.dev/about ；https://www.cloudroom.dev/docs/faq
- Conductor: https://tooldirectory.ai/tools/conductor ；https://www.aiignitions.com/conductor-review
- Herdr: https://herdr.dev/.well-known/ai.txt ；https://www.bitdoze.com/herdr-agent-multiplexer/ ；https://termdex.dev/tools/herdr
- Claude Desktop: https://claude.com/ ；https://www.techplained.com/claude-code-vs-codex
- Devin: https://devshot.co/reviews/devin-review ；https://continuumcode.ai/guides/devin-ai/ ；https://toolist.ai/tools/devin
- Amp: https://recatools.com/ai-directory/sourcegraph-amp/ ；https://codeassistreview.com/review/sourcegraph-amp-review/ ；https://keenverdict.com/review/amp
- Factory: https://www.developersdigest.tech/blog/factory-droid-pricing-plans-rate-limits-2026 ；https://reveneau.com/guides/autonomous-coding-agents-compared/factory-droids ；https://www.stork.ai/en/factory-ai
- Replicas: https://replicas.dev/pricing/ ；https://replicas.dev/ ；https://app.replicas.dev/llm-info ；https://docs.replicas.dev/admin/billing
- Nimbalyst: https://nimbalyst.com/ ；https://www.nimbalyst.com/product/ ；https://nimbalyst.com/features/
- Gas Town / Kilo: https://kilo.ai/docs/code-with-ai/gastown ；https://termdex.dev/tools/gas-town ；https://yegge.ai/code ；https://cataleosoftware.com/ai-code/kilo-code-vs-refact-ai/
- Claude Squad: https://innfactory.ai/en/ai-harness/claude-squad/ ；https://www.reviewramble.com/github-repos/claude-squad ；https://termdex.dev/tools/claude-squad
- Vibe Kanban: https://termdex.dev/tools/vibe-kanban ；https://www.theaiorion.com/tools/vibe-kanban ；https://effecthub.net/ai/vibe-kanban
- Antigravity: https://fastero.com/blog/google-antigravity ；https://pandromeda.com/software/google-antigravity-vs-openai-codex-pricing-models-which-to-use ；https://www.activepieces.com/blog/google-antigravity-pricing-2026-plans-and-limits

*注：本报告基于 2026-12-06 的公开检索，未逐一打开每个官网做实时核验；定价与产品状态以各官网定价页/公告为准。*
