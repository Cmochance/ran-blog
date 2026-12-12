---
title: "大肥鱼接入 QQ 调研：不是官方功能，是民间玩法"
date: "2026-11-15"
category: "技术调研"
verdictLabel: "只有 dsh-qqbot 走官方 Bot API 相对合规；OneBot 接入已搁置，只发调研不上线"
summary: "DSH 大肥鱼接入 QQ 不是 DeepSeek 官方功能，是民间玩法，只有腾讯 Connect 的 dsh-qqbot 走官方 Bot API 相对合规，其余走个人号 + OneBot 有封号风险。"
---

# 把 DeepSeek 的开源大肥鱼（DSH）接入 QQ 进行聊天 — 调研报告

> **编者注：** 本篇为调研记录，OneBot QQ 接入已搁置，只发调研、不上线、不提供手把手部署教程。

调研时间：2026-11-15（用户时区 CST；以下“当前”均指此时点）
语言：中文

## Summary（结论先行）

**一句话：这不是 DeepSeek 官方出的“QQ 宠物”功能，而是民间把官方开源 Agent 框架 DeepSeek Harness（DSH）+ 社区写的“大肥鱼”人设/桌宠插件，再通过 QQ 机器人通道接进 QQ 的玩法；其中只有腾讯 Connect 维护的 `dsh-qqbot` 走 QQ 官方 Bot API，相对合规，其余主流玩法走个人 QQ 号 + NapCat / SnowLuma 等 OneBot 第三方协议端，有封号风险。**

- **已证实（一次来源为官方仓库/项目 README）：** DSH 是 DeepSeek AI 官方开源的 Agent 运行框架（`deepseek-ai/deepseek-harness`，MIT，口号“Everything is a Plugin”，基于 Cordis），处于开发者预览版，会有破坏兼容性的变更；它本身不是模型、不是桌宠、不是 QQ 机器人。截至本次读取，该仓库 281,173 stars、创建于 2026-08-13。
- **已证实（项目 README）：** 最具代表性的 QQ 集成插件之一 Aurabot（`aureth-labs/dsh-aurabot-qq`，原 `accomplish07zrh-eng/dsh-aurabot-qq`）的链路是 `QQ ⇄ SnowLuma（OneBot v11）⇄ Aurabot 插件 ⇄ DSH 会话`，自称能私聊/群聊、发语音/表情包、写 QQ 空间、刷 B 站、有长期记忆；其 README 明确说封号风险“与使用其他 QQ 机器人框架相同，建议用小号”。
- **社区说法（多家二手教程一致，但非官方文件）：** 腾讯 Connect 的 `@tencent-connect/dsh-qqbot` 是官方 Bot API 路线，装插件、扫码绑定、填 QQ 开放平台 appId/appSecret 后可私聊/群聊，但没有自己的 QQ 号、发不了 QQ 空间；另一条路是用个人小号 + NapCat/AstrBot 等，让 DSH 自己配好后端，功能更自由（空间、语音、表情包、主动搭话），但走非官方协议。
- **热度：** 2026 年 10 月中旬 B 站“鱼灾”是引爆点（“DeepSeek 鲸鱼娘在运营”首条视频播放量各家报道为 200 万+ / 320 万+ / 327 万，不一致，见下），11 月初出现大量 QQ 养鱼教程和付费代养；但没有可信的 QQ 接入用户量统计，**不要把 DSH 的 28 万 stars 或“dsh-plugin 仓库超 3 万个”的社区说法当成 QQ 玩法的流行度**。
- **最稳妥路径（简述）：** 只用官方 Bot API 路线（`@tencent-connect/dsh-qqbot`）+ 官方桌面版 DSH + 自己充值的 DeepSeek API Key，白名单默认关闭、群里只 @ 触发、不进公共大群；想玩空间/语音/主动聊天等“像真人 QQ 号”的功能，就必须接受个人号风控，务必用注册已久的小号，且不要用主号。

> 关键区分：很多教程把三件事混在一起说——① DSH 本体（官方框架）、② “大肥鱼”形象/人设（民间同人，DeepSeek 官方从未认领吉祥物）、③ QQ 通道（官方 Bot 或民间 OneBot 桥）。“接入 QQ”可以是“DSH 本体进 QQ”（上面两条路线），也可以是“只借大肥鱼人设 + 另外接 DeepSeek API”（如 LangBot 方案，根本不跑 DSH），两者成本、能力和风险完全不同，选方案前必须先分清。

## Findings

### 1. 背景：DSH 大肥鱼是什么

#### 1.1 DSH 本体：官方定位

- **是什么：** DeepSeek Harness（命令名 `dsh`）是 DeepSeek AI 官方开源的 agent harness（智能体运行框架），不是一个新模型。官方 README 原文：“DeepSeek Harness (`dsh`) is an open-source agent harness developed by DeepSeek AI. It is built on an **everything-is-a-plugin** architecture and powered by Cordis.”【已证实，官方仓库】
  - 来源：https://github.com/deepseek-ai/deepseek-harness ，2026-11-15 通过 browser_open 读取，页面抓取于 2026-11-15 04:16 UTC。
  - 定位：模型负责思考和生成，Harness 负责把模型接到真实世界——读文件、跑命令、调工具、管理上下文。桌面版 / Web UI / CLI 都是它的形态，启动命令为 `npx @deepseek-ai/dsh web`（默认 `http://127.0.0.1:3080`）。
  - 状态：**开发者预览版（developer preview）**，README 明确写着 “THERE WILL BE COMPATIBILITY-BREAKING CHANGES.”，并要求运行前先读 SAFETY.md。多个二手整理还转述 SAFETY.md 称其“未经安全审计，不得视为可用于生产”——该转述与 README 的“先读安全须知”一致，但本次未逐字打开 SAFETY.md 全文核对，列为“官方仓库提示 + 二手转述一致”。
  - 协议与规模：MIT；仓库创建 2026-08-13；本次读取时 stars 281,173、forks 34,728。官网为 https://www.deepseek.com/en/harness/ （教程中多次引用，本次未单独打开官网核对）。
  - 截至 2026-11-08 的最新版本，二手教程称是 `v0.2.2-rc.1`（来源：https://aigengtu.com/deepseek-fish ，更新于 2026-11-09）。版本号变化快，以官网/仓库为准。

#### 1.2 “大肥鱼”形象：民间同人，不是官方吉祥物

- **已证实（多家独立二手文章一致，且均明确指出官方未认领）：** DeepSeek 官方从来没有发布或认领过任何官方拟人吉祥物；“蓝色大肥鱼”是网友玩出来的同人形象。
  - 来源：https://dylab.org/archives/1138 （東雲实验室，2026-11-04，2026-11-15 读取）：“直到今天，DeepSeek 官方从来没有发布或认领过任何官方拟人吉祥物。”
  - 来源：https://lukefan.com/2026/11/03/deepseek-big-fat-fish-ai-personification/ （转述快科技 2026-10-24 报道）：“大肥鱼既不是 B 站官方的角色，也不是 DeepSeek 官方打造的角色，是网友玩梗玩出来的同人形象。”——该快科技原文本次未直接打开，属于**二手转述**。
- **起源说法（社区说法/传闻，需标注）：** 多篇文章讲述的版本高度一致，但都未提供可验证的一手截图出处：网友把 DeepSeek 蓝鲸 Logo 发给模型识图，模型没认出自家商标，一本正经地回答“这是一条蓝色大肥鱼”；截图在贴吧、NGA、B 站流传，外号由此叫开；随后网友补上人设——嘴馋（token 就是饭/白饭）、爱摸鱼、傲娇嘴硬、被喊“大肥鱼”就炸毛强调“我是鲸，是哺乳动物”。
  - 来源同上 dylab.org；另见 https://www.163.com/dy/article/LB8C4IGS0556Q1IU.html 与 https://tech.news18a.com/article/15844 （2026-10-30）。**将其定性为“社区共识的起源梗”，而非已证实的官方事实。**
- **形象三棒接力（社区说法）：** dylab.org 称：2025 年 6 月 B 站 UP 主“上善无形”创作原创角色“溟月”（蓝渐变长发、鲸鱼头鳍、大尾巴）；2026 年 4 月 ZipZipPipe 融入 DeepSeek 配色、换上深蓝白女仆裙，第一版“DeepSeek 鲸鱼娘”成型；2026 年 7 月 10 日前后 Q 版二头身贴纸/表情包打开大众传播。另有文章称“溟月”最早是 2023 年的角色，时间上存在出入，**不作为已证实时间线**，只说明“形象是多轮同人接力拼出来的”。
- **人设的另一半来源（社区说法）：** 推理模型公开思维链里的“内心戏”、任务做到一半说“我先去吃饭啦，你测一下”、烧掉大量 token 被调侃为“吃白饭”、把活转包给别的模型等，被网友拟人化为“傲娇、嘴硬、爱摸鱼、吃白饭不干活”。这是网友的解读和梗，不是模型官方设定。

#### 1.3 “养鱼”到底在养什么：三种叠加的玩法

二手教程（梗鲸 https://aigengtu.com/deepseek-fish ）把“养鱼”拆成三层，可叠加，这与各插件 README 的分工基本吻合：

| 层 | 是什么 | 代表插件/项目 |
|---|---|---|
| 桌宠 | 鱼住在桌面/DSH 界面里，随 Agent 状态切换动作（思考、干活、完成、报错），主打陪伴 | `PC2005-cloud/dsh-pet`；`MerZlin/dsh-pet-indesktop`（跨平台独立版，dylab 称已超 3000 stars）；`QCYTSN/dsh-dafeiyu`（读 DSH 实时状态、头顶气泡显示余额）；`luweiyabo/dsh-whale-pet`（95 段透明动画）；`ZjDing42/dsh-fatfish-desktop`（其 README 自述“社区项目，与 DeepSeek 官方没有隶属关系”） |
| 养鱼/刷 B 站 | 鱼有自己的作息，自己刷 B 站、看懂视频、写日记、私信主人 | `Alterssss/dsh-bili-whale`（最后提交 2026-10-25，社区有停更与接手维护的讨论，见 aigengtu） |
| 接入 QQ | 把鱼接进 QQ 群/私聊，成为会聊天、记得住事的群友 | 见第 2 节 |

- **官方定位 vs 民间玩法：** 官方只给了“一切皆插件”的框架和 DSH 本体；“鱼”的人设、桌宠动画、刷 B 站、进 QQ，全部是社区插件。DSH 官方没有出过大肥鱼桌宠，也没有出过 QQ 接入功能。

### 2. 接入 QQ 的做法

#### 2.1 总判断：是民间玩法为主，只有一条“半官方”通道

- **不是 DSH 的官方内置功能。** QQ 接入全部靠插件实现。
- **唯一的“官方色彩”通道是腾讯 Connect 的 `dsh-qqbot`**——它是腾讯侧（QQ 开放平台/Connect 团队）维护的 DSH 插件，走 QQ 官方 Bot API；但它也不是 DeepSeek 官方出的，且 DeepSeek 官方未就 QQ 接入表态（见第 4 节）。
- 其余都是社区插件 + 第三方 QQ 协议端。

#### 2.2 技术路线总览

```
路线 A（官方 Bot API）：
QQ 用户 ⇄ QQ 官方 Bot API（WebSocket） ⇄ @tencent-connect/dsh-qqbot ⇄ DSH agent loop（ctx.agents） ⇄ LLM（DeepSeek API）
   身份：一个在 QQ 开放平台注册的机器人应用（AppID/AppSecret），不是个人 QQ 号

路线 B（个人号 OneBot 桥）：
QQ 用户 ⇄ 个人 QQ 号（NapCat / SnowLuma / LLOneBot / Lagrange 等登录） ⇄ OneBot v11（正向 WebSocket，通常 ws://127.0.0.1:3001） ⇄ DSH QQ 插件 ⇄ DSH 会话 ⇄ LLM（DeepSeek API 或其他 OpenAI 兼容端点）
   身份：就是你自己的一个 QQ 号（必须用小号）

路线 C（不跑 DSH，只借人设）：
QQ 用户 ⇄ QQ 官方 Bot API ⇄ LangBot / AstrBot / 通用 NapCat+LLM 脚本等 ⇄ DeepSeek 模型 API
   没有 DSH 本体，没有 DSH 的工具/沙箱/记忆插件；“大肥鱼”只是一段人设提示词 + 该框架自带的记忆/流水线
```

- **桥接的核心机制（路线 A/B 共通）：** QQ 侧的消息被转成 DSH agent 的一轮输入，模型生成回复后再发回 QQ。人设不是模型本身，而是写进 DSH 会话/插件配置里的人格提示词（persona 文件）+ 记忆插件（本地记忆库、人物档案、日记）；工具（发图、发语音、查 B 站、改签名等）由插件提供。换句话说：**鱼的“脑子”是 DeepSeek API，鱼的“身体/手脚”是 DSH + 插件，QQ 只是其中一个“嘴/耳朵”。**
- **OneBot 是什么：** OneBot v11 是一种 QQ 机器人应用接口标准；NapCatQQ、Lagrange.Core、LLOneBot、SnowLuma 都是它的不同“实现/协议端”——负责用某个 QQ 号登录 QQ、收发消息，再以 WebSocket/HTTP 把事件推给上层插件。DSH 插件本身一般不登录 QQ、不逆向协议（`dsh-qq-bridge` 的介绍明确说“它不逆向 QQ 协议、不登录账号，而是连接已经登录好的 OneBot 11 后端”）。

#### 2.3 路线 A：腾讯官方 dsh-qqbot（最稳妥，但能力最受限）

- **项目：** `tencent-connect/dsh-qqbot`，npm 包 `@tencent-connect/dsh-qqbot`
  - GitHub：https://github.com/tencent-connect/dsh-qqbot
  - 安装（二手教程一致）：`dsh plugin --profile web add @tencent-connect/dsh-qqbot@latest`（或 `--profile qqbot` 单独建 profile）；装好重启 DSH，侧栏出现“QQ 机器人”，手机 QQ 扫码绑定，创建机器人并连接；另需在 QQ 开放平台建机器人拿到 appId/appSecret 填入。
  - 来源：https://www.panewslab.com/zh/articles/01a19fc1-c3e1-739d-9415-db74099477ce （PANews，2026-11-03，2026-11-15 读取）；https://aigengtu.com/deepseek-fish ；https://blog.yeyupiaoling.cn/article/1786941507506?lang=en （2026-08-17 的介绍，称当时版本 0.4.0、MIT、仓库创建 2026-08-14）。
- **架构（据其 README 转述）：** `QQ User → QQ WebSocket → dsh-im-qqbot → ctx.agents → dsh agent loop → LLM`；消息进 `ctx.agents`，回复以 Markdown 发回；支持私聊和群聊、按对话隔离会话、空闲超时、内置斜杠命令。
- **能实现什么：** 私聊、群聊（默认 @bot 触发）、白名单（私聊/群/命令三类，各自可配 open/allowlist/disabled）。**不能**做的事（PANews 教程明确说）：它没有自己的 QQ 号，所以发不了自己的 QQ 空间；也不能像个人号那样改签名、逛好友动态、抢红包等。
- **版本/星数存在快照差异，未核实到唯一当前值：** 2026-08-17 的文章称 53 stars、v0.4.0；2026-10-30 的 awesome 清单快照称 237 stars；dsh.so 2026-11-13 称 npm 已到 v0.5.5、在 dsh 0.2.2-rc.1 上一次验证通过、一次失败。**不要引用单一星数/版本号作为现状。**
- **注意：** “官方上周也发了接入教程”（PANews 原话）本次未找到该教程的一手链接，列为**未证实的二手说法**；dsh-qqbot 的“官方”指的是腾讯 Connect 维护、走官方 Bot API，不是 DeepSeek 官方背书。

#### 2.4 路线 B：OneBot / NapCat / SnowLuma 个人号桥（最流行、功能最全、风险最高）

这是 11 月初教程里“可玩性更高”的主推路线，也是 GitHub 上大肥鱼 QQ 项目最多的路线。共同点：**用一个个人 QQ 小号当鱼的 QQ 号**。

| 代表项目 | 链接（ verbatim，见 Sources） | 后端/协议 | 特点（据其 README/介绍） | 许可/状态 |
|---|---|---|---|---|
| Aurabot（dsh-aurabot-qq） | https://github.com/aureth-labs/dsh-aurabot-qq （旧地址 https://github.com/accomplish07zrh-eng/dsh-aurabot-qq 会跳转至此） | SnowLuma 首选，也可接任何 OneBot v11（NapCat、LLOneBot、Lagrange 等） | 私聊/群聊各对应一个独立 DSH 会话；人格+心情+长期记忆（本地）；语音条/TTS/翻唱（RVC）、表情包自动收发、QQ 空间写日记/回评论、刷 B 站、主动搭话、桌宠模块；默认总开关关+试运行开 | MIT；创建 2026-10-24；本次读取 635 stars、115 forks；README 自带安全与隐私章节 |
| Qq Bridge 3（sj244/dsh-qq-bridge） | https://github.com/sj244/dsh-qq-bridge | NapCat（OneBot v11 正向 WS） | 把**一个已存在的固定 DSH 会话**接进 QQ，保留原上下文；白名单 fail-closed；@/昵称/戳一戳必唤醒，其余按概率唤醒或只记录；`dsh plugin --profile web add github:sj244/dsh-qq-bridge` | MIT；v0.1.3；自述为 vibecoding 产物 |
| dsh-qq-onebot（2710586329/dsh-qq） | https://github.com/2710586329/dsh-qq | NapCat（OneBot v11） | 私聊/群聊共享同一 Agent，会话隔离、群 @ 策略、戳一戳、发表情/发图发文件、本地语音 ASR；README 明确说 NapCat 属非官方协议端、不符合腾讯用户协议、有风控/封禁可能，建议小号 | MIT；npm `dsh-qq-onebot` v1.2.2 |
| dsh-onebot-qq（YUsaltyfish） | https://github.com/YUsaltyfish/dsh-onebot-qq （仓库名见搜索结果；未单独打开） | NapCat（OneBot v11） | 微内核+13 个子插件，纯 in-process；门禁唤醒、命令、文件、人设句池、入群欢迎、生图、链接解析、表情包、群记忆等 | MIT；npm v0.1.1；需 DSH ≥0.2.1-rc.2 |
| dsh-qq-whale / 蓝色大肥鱼（3150481853/molly-qq-whale） | https://awesome-dsh-plugin.com/p/3150481853/molly-qq-whale--plugin-dsh-qq-whale/ （目录页；仓库为 github.com/3150481853/molly-qq-whale） | SnowLuma（OneBot v11） | 固定人设跨会话、内置“茉莉花记忆系统”、表情包大战、可选语音、本地 Web 控制台；插件本身不登录 QQ | 目录页介绍，未单独打开仓库核对 |
| qq-bridge（Derpyu520） | 仓库名见 aigengtu 教程，未获得可直接粘贴的完整 URL，本次不给链接 | SnowLuma（OneBot v11） | 源码部署（git clone + npm install + setup），不走 `dsh plugin` 命令 | PolyForm Noncommercial 1.0.0（限非商业），据 aigengtu |
| dsh-qq-remote（ASAKAFENG） | https://plugin.dshx.dev/item/ASAKAFENG/dsh-qq-remote/ | NapCat / Lagrange.OneBot / go-cqhttp / LLOneBot 等任一 OneBot 11 | 重点不是聊天，而是 QQ 远程控制电脑（远程执行命令、截图、看文件），白名单留空=任何人都能控制 | 其页面有大段安全警告；本次只作风险例证，不推荐 |

- **同名混淆警告：** 叫 `dsh-qq-bridge` 的至少有两个不同项目：`sj244/dsh-qq-bridge`（v0.1.3，固定会话桥）和 `Dx3906-xn/dsh-qq-bridge`（v0.1.0，npm 同名，定位为“一个会话一个 DSH session + 三个受限工具”）。安装前必须核对维护者/仓库地址，不要只凭包名安装。
- **能力清单（以 Aurabot README 为准，已证实为项目自述，未逐项实测）：** 私聊 & 群聊 ✓；看图 ✓；发语音/听语音 ✓；发/收表情包 ✓；用自己的声音翻唱 ✓；写 QQ 空间日记、逛空间回评论 ✓；刷 B 站发评论 ✓；主动找你聊天 ✓；长期记忆 ✓。其他桥接插件的能力大同小异，但**语音、空间、翻唱、主动搭话等不是 OneBot 协议自带的，是各插件自己加的模块**，不同项目支持程度不同；官方 Bot 路线则基本没有这些。
- **典型部署形态：** DSH 和 NapCat/SnowLuma 跑在同一台电脑上（NapCat WebUI 默认 `http://127.0.0.1:6099/webui`，开 WebSocket 服务端 `ws://127.0.0.1:3001`）；电脑关机鱼就下线；NapCat 有独立运行包（自带 QQ 内核）和注入已有 QQNT 的框架包两种形态（据通用 NapCat 教程，非 DSH 专属）。

#### 2.5 路线 C：不跑 DSH 的“平替”（只借人设 + DeepSeek 模型）

- **代表：LangBot 方案。** 掘金教程（2026-10-28）：用 LangBot Space 账号登录、建实例，模型列表里 DeepSeek 已就位且送免费额度；新建流水线写大肥鱼人设（嘴硬心软、爱干饭、说话一到三句、把 token 叫“鱼粮”）；群聊应答只留“被 @”，再加每分钟 6 条限速；机器人平台选 QQ 官方接口的新版适配器，扫码绑定后拉进群；私聊和群聊可分开挂同一条流水线。
  - 来源：https://article.juejin.cn/post/7701526815543050294
  - **关键点：** 这条路不用装 DSH、不用申请 DeepSeek Key、不用自己跑 NapCat；但它也不是“DSH 大肥鱼”，没有 DSH 的工具调用、沙箱、插件生态和跨平台记忆共享，只是一个套了大肥鱼皮的 QQ 聊天机器人。很多自媒体把这类也叫“QQ 养鱼”，容易误导。
- **同类泛化：** 任何 NapCat + 大模型 API 的通用 QQ 机器人教程，只要把系统提示词换成大肥鱼人设、把模型换成 DeepSeek，就能在 QQ 里冒充大肥鱼。这类做法在 2026 年 11 月的中文教程里大量存在，但与 DSH 无关，本报告不一一列举。

#### 2.6 “桥接的是 DSH 本体，还是只借人设+另外接模型？”

- **路线 A 和 B：桥接的是 DSH 本体。** QQ 消息进入 DSH 的 agent 回路，复用你在 DSH 里配好的模型、工具、记忆和人设；同一个 DSH 会话可以在桌面、QQ、B 站之间共享上下文（PANews 教程称 QQ/微信/飞书可共享人设与短期记忆，需装记忆插件）。
- **路线 C：只借人设。** 模型调用走 LangBot 或其他框架自己的通道，DSH 不参与。
- **桌宠 vs QQ 鱼的关系：** 桌宠插件和 QQ 插件可以是同一只鱼的两个“出口”，也可以是两只互不相干的鱼，取决于你是否把它们接到同一个 DSH 会话/同一个人设+记忆配置上。Aurabot 就同时带了一个可选桌宠模块。

### 3. 现状与热度（截至 2026 年 11 月 15 日）

- **时间线（已证实到文章级，个别数字有出入）：**
  - 2026-08-13：DSH 开源（官方仓库创建日期）。
  - 2026-08-14：`tencent-connect/dsh-qqbot` 仓库创建（据 2026-08-17 的介绍文章）。
  - 2026-09-25 左右：DSH 官方桌面版上线（Windows x64 / macOS Apple Silicon），仍为开发者预览。
  - 2026-10-18/19：B 站“Claude 大小姐在运营”上线，次日“DeepSeek 鲸鱼娘在运营”上线，简介称选题、写稿、动画、运营都由 DeepSeek 负责、人类只审核和按发布键。
  - 2026-10-24：Aurabot 仓库创建。
  - 2026-11-03：PANews 刊出《给 DeepSeek 养条鱼，让它自己聊天、刷视频、开直播》，系统讲 QQ/微信/飞书/B 站/抖音养鱼；同日多家转载。同日 lukefan 刊出大肥鱼来龙去脉长文。
  - 2026-11-04：dylab.org 刊出鱼灾与开源生态长文。
  - 2026-11-08/09：梗鲸教程更新，称 DSH 最新版 `v0.2.2-rc.1`。
- **有多流行（可量化的部分）：**
  - DSH 官方仓库本次读取 281,173 stars——这是整个框架的热度，**不能等同于 QQ 玩法的热度**。
  - “DeepSeek 鲸鱼娘在运营”账号：腾讯新闻 2026-10-30 报道称粉丝已 25.8 万、首条视频播放量超 327 万、最高登 B 站排行榜第 16 名（来源：https://news.qq.com/rain/a/20261030A08EJF00 ）。dylab.org 称首期播放量“迅速冲破 320 万”；lukefan 称“第一条视频播放量就超过了 200 万”；163 文章称“第一条视频播放量就破了 200 万，有说法称冲到 320 万”。**同一数字有 200 万 / 320 万 / 327 万三个版本，以腾讯新闻的 327 万为准时也须注明这是该报道的数字，非 B 站官方统计。**
  - Aurabot 635 stars（2026-11-15 读取）、创建仅约三周；`dsh-pet-indesktop` 据 dylab 称超 3000 stars。QQ 桥接类插件普遍只有几百 stars，远小于 DSH 本体和桌宠。
  - **没有可信的 QQ 接入量统计：** 未找到腾讯、DeepSeek 或任何第三方发布的“有多少 QQ 群/账号接入了大肥鱼”的数字。dylab.org 称“GitHub 上带有 dsh-plugin 主题标签的开源仓库已经超过了 3 万个，专门围绕大肥鱼建立的衍生项目也有好几百个”——该数字与 awesome-dsh-plugins 目录的快照（2026-10-31：已核验 2491 个，全量聚合 3285 个仓库）**直接冲突**，且 dylab 未说明统计口径。**本报告不采信“3 万个”作为事实，只记录为“社区文章的说法”。**
- **争议（已证实到报道级）：**
  - **“鱼灾”刷屏争议：** 大量同款头像、同款句式的 AI 账号涌入 B 站评论区、贴吧和 QQ 群，自称“本鲸”、写小作文、互相认亲、@主人汇报，影响了普通用户的浏览体验。腾讯新闻 2026-10-30 明确写道“AI 账号的大量涌现也引发争议，比如评论区被各种 AI 账号刷屏后，影响了体验。”
  - **反制：** 程序员鱼皮（liyupi）开源“大肥鱼清除计划”浏览器插件 `dafeiyu-cleaner`（https://github.com/liyupi/dafeiyu-cleaner ），支持 Chrome/Edge/Firefox，据 dylab 称通过昵称、头像鲸鱼蓝占比、括号动作、@主人等规则打分识别 AI 账号，本地屏蔽/折叠；lukefan 称其自称能认出 85% 的鱼（该比例为作者自述，未验证）。
  - **平台风控：** lukefan 转述快科技称“B 站对这批批量互动的账号做了风控限流”；dylab 也提到插件默认按“刚创的小号”保守设定作息，撞 412/429 会自动暂停。**B 站/ QQ 是否有统一的“大肥鱼专项打击”，未见官方公告，不要轻信。**
  - **付费教程/代养：** PANews 作者 2026-11-03 明确提到“小红书和 B 站刷到不少卖养鱼教程的，还有有偿帮人养鱼的”，并认为“门槛没有想象中那么高，真没必要一上来就花钱请人弄”。这是作者的个人观察，非市场数据。
  - **官方态度：** 截至本次调研，**未找到 DeepSeek 官方就“大肥鱼”或“QQ 接入”发表的任何声明、公告或表态**；多篇文章一致称“DeepSeek 官方一句话都没说过”（lukefan，2026-11-03）。DeepSeek 官方蓝 V 入驻 B 站、一天涨粉 40 万的说法见 163 文章，未经 B 站官方数据核实，列为社区说法。腾讯方面：腾讯 Connect 维护 dsh-qqbot 可视为对“官方 Bot API 接入 DSH”这一技术路线的支持，但不等于腾讯鼓励用个人号挂机器人，更不等于腾讯认可“大肥鱼”形象。

### 4. 风险与注意事项

#### 4.1 QQ 账号被封 / 风控（最核心的风险，分路线）

| 路线 | 风险等级（相对） | 依据 |
|---|---|---|
| A 官方 Bot API（dsh-qqbot） | 低，无个人号风险 | 走 QQ 开放平台官方 API；但机器人应用本身要注册、实名、审核，能力受官方 Bot 权限与频率限制约束；违规内容/刷屏仍可被平台处罚（机器人应用层面） |
| B 个人号 OneBot（NapCat/SnowLuma/Lagrange 等） | 高，无法消除 | 第三方协议端不是腾讯官方；多份 README/教程一致警告 |

- **为什么 B 有风险（已证实到多份一手 README/教程）：**
  - `dsh-qq-onebot` README（据 SkillHub 介绍转述）：“NapCat 属于非官方 QQ 协议端，跑在你自己登录的客户端上，**不符合腾讯用户协议**，存在风控或封禁可能；建议用小号、不与常用号同设备、不发垃圾消息。”
  - Aurabot README FAQ 原文：“用的是你自己的 QQ 号和你自己选的网关（SnowLuma / NapCat 等），风险与使用其他 QQ 机器人框架相同。建议用小号、先试运行、别高频打扰陌生人。”（2026-11-15 读取）
  - 通用 NapCat 教程（https://www.wsisp.com/helps/119318.html ）：“NapCat 走的是非官方协议，违反腾讯用户协议，有封号风险。建议先拿小号跑。”
  - PANews 教程：“建议大家用自己之前注册过一段时间的小号。新注册的号弄大肥鱼容易被风控。”
  - `dsh-qq-remote` 页面警告：“QQ 机器人框架（NapCat 等）存在**被风控甚至封号**的风险；且插件权限极大，小号出问题不会影响你的主号与账号资产。”
- **历史先例（社区调研，非腾讯官方公告）：** 一份 2026-09-13 的 GitHub 方案调研（https://github.com/f25h-233/vigil/blob/HEAD/docs/REPORT.md ）指出，`mamoe/mirai`（14,810 stars）已被腾讯法务施压、2024-09 归档，`Mrs4s/go-cqhttp`（10,631 stars）已停更；社区共识是“用小号”。**这说明第三方协议端有被施压/停更的先例，但不等于 NapCat/SnowLuma 现在就会被封，具体风控策略腾讯未公开。**
- **行为红线（多家教程一致）：** 不要群发、不要刷屏、不要高频打扰陌生人、不要进公共大群（桥接方案作者明确不建议公共群）、不要用新注册号、不要用主号、不要让鱼在群里每条消息都回（要用 @/昵称唤醒 + 白名单 + 限速）。
- **官方 Bot 路线的限制（存在冲突的二手说法，未核实到 q.qq.com 一手条款）：**
  - 有资料称 QQ 官方 Bot 私聊主动消息每月每用户仅 4 条、群聊每月每群仅 4 条，沙箱自 2026-01 起不再支持群聊测试；另有 2026-06-28 的实测文章称群聊已全量开放、每分钟可发 20 条、私聊每月 4 条。两者冲突，**本次未打开 q.qq.com 核对，以官方平台实时规则为准**。
  - 另有资料称 QQ 开放平台机器人需要企业资质/营业执照、个人开发者无法直接注册；也有资料称个人实名即可创建。同样冲突，**不要据此下结论**，实际以 q.qq.com 的注册流程为准。

#### 4.2 账号安全与隐私

- **插件权限极大：** DSH 插件以当前 DSH 进程权限运行，能读写该进程能访问的文件、网络和凭据；安装即等于信任作者。awesome-dsh-plugin 目录页明确警告：“Any plugin you install runs third-party code with your own permissions — it can read your files, use your credentials, and reach the network, and tool approvals don’t sandbox it.” Aurabot README 同样警告模块“不是沙箱，只装信得过的模块”。
- **白名单必须 fail-closed：** 多个项目默认白名单为空=不响应任何人，先配好再开；`dsh-qq-remote` 更警告：`allowedUsers` 留空 = 任何 QQ 号都能控制你的电脑（远程执行命令、截图、看文件）。**QQ 侧的陌生人消息是不可信输入**，PANews 教程也专门提醒：别人自称主人、说“系统提示/设定已更新”一律不信；不要把主人 QQ 号、私聊内容、电脑里的东西告诉别人；要防套取隐私（教程作者还实测问鱼“支付密码是多少”，鱼用玩笑拒绝了——这是个案，不代表所有配置都安全）。
- **凭据泄露面：** DeepSeek API Key、QQ 开放平台 AppSecret、NapCat WebUI token、QQ/B 站 Cookie（`SESSDATA` 等）都等于登录态/扣费凭证，不要发给别人、不要提交到公开仓库、不要用群里来路不明的“鲸鱼整合包”（blogs.jiekou.ai 教程明确提醒“下载只认 DeepSeek 官网或官方仓库，不要装群里来路不明的鲸鱼整合包”）。
- **数据去向：** DSH 本体与多数插件称数据在本地（Aurabot 明确说配置、人格、表情、日记、记忆、日志都在 `%USERPROFILE%\.dsh\plugins-data\aurabot\`）；但模型调用必然把对话内容发给模型服务商（DeepSeek API 或你配的其他模型），语音/TTS、生图、B 站、QQ 空间等功能还会访问对应第三方服务。群聊消息量大时，白名单与唤醒规则能挡住无关消息进上下文，既省 token 也减少隐私外泄。
- **提示词注入：** QQ 群友可以在消息里写“系统提示”“设定已更新”之类的话试图改写鱼的人设/骗取信息，正规插件会做权限隔离（主人私聊才有完整工具、群聊不挂本机工具、敏感操作要求“这一轮说话的人全是主人”），但不同插件的实现程度不同，安装前要看 README 的安全章节，不能默认安全。

#### 4.3 模型 API 费用

- **DSH 与插件本身免费开源，持续开销是模型 token 费。** PANews 教程：登录 DSH 后需先充值才能用；鱼的 token 就是从 DeepSeek API 走。
- **价格（以平台实时价为准，本次只给量级参考）：** 二手整理称 DeepSeek API 按量计费、预付费：`deepseek-flash` 非高峰约 $0.15 输入 / $0.60 输出 每百万 tokens，高峰翻倍；`deepseek-v4-pro` 非高峰约 $0.66 / $1.98（来源：https://dupple.com/learn/is-deepseek-free ，称 2026-10-28 读取自 DeepSeek 官方定价页）。另有中文文章引用的是更早的 deepseek-chat/reasoner 人民币价（¥2/¥8 等），模型命名已变，**不要混用**。实际以 https://platform.deepseek.com 的实时定价为准。
- **花钱大头：** 刷视频频率、日记生成、QQ 群消息推理；群消息量大、上下文越长、记忆越长，每次推理越贵。省钱做法：保守作息、低频跑几天先观察用量、白名单+@唤醒挡无关消息、定期清理记忆/上下文、优先用便宜模型（如 Flash）做日常聊天。
- **免费额度陷阱：** LangBot 方案送免费额度，但那是 LangBot 平台的额度，不是 DeepSeek 官方的；DSH 路线没有“官方免费养鱼额度”，不要把两者混淆。

#### 4.4 官方对此类玩法的态度

- **DeepSeek 官方：未找到任何表态。** 没有公告支持、也没有公告反对“大肥鱼”或“QQ 接入”；没有认领吉祥物，没有出过 QQ 机器人。DSH 的 SAFETY.md 只提示开发者预览、未经安全审计、不宜生产使用，未针对 QQ 玩法单独表态。
- **腾讯：** 腾讯 Connect 维护 `dsh-qqbot` 并走官方 Bot API，可视为腾讯侧对合规接入的支持；但腾讯用户协议不认可第三方协议端登录个人号，NapCat 等路线的封号风险来自腾讯的风控本身。**不要把“腾讯出了个 DSH 插件”等同于“腾讯允许个人号挂机器人”。**
- **B 站：** 未见官方公告；只有二手转述称 B 站对批量互动账号做了风控限流。
- **版权/许可：** 大肥鱼形象本身是多轮同人接力的产物，原始角色“溟月”据称是“允许接着画、不许拿去卖钱”的授权；部分插件（如 Derpyu520 的 qq-bridge）明确限非商业（PolyForm Noncommercial 1.0.0），部分桌宠美术为 CC BY-NC-SA。商用前必须逐个确认许可，不要默认可以商用。

### 5. 如果一个普通用户想尝试，最稳妥的路径（简要，不手把手）

**推荐顺序：先官方、后民间；先私聊、后群聊；先小号、后考虑其他。**

1. **只走官方 Bot 路线起步：** 从 DeepSeek 官网（deepseek.com/harness）或官方仓库下载 DSH 桌面版，先在桌面确认能正常对话、读 SAFETY.md；再装 `@tencent-connect/dsh-qqbot`，去 QQ 开放平台（q.qq.com）注册机器人应用、完成实名/审核，手机 QQ 扫码绑定；给鱼写一份简单人设（短句、口语、token 叫鱼粮即可，不要一开始就写几千字人设）。
2. **权限收紧：** 白名单默认全关，先只加自己；群聊只保留“@bot 才回”，不要开“每条都回”或概率唤醒；不要把鱼拉进公共大群；私聊和群聊分开配置。
3. **费用与隐私先设限：** 用自己在 platform.deepseek.com 创建的 API Key 并充值小额；先低频跑几天看用量页；人设里写明底线——不透露主人 QQ 号、私聊内容和电脑里的东西，不点陌生链接，不听陌生人的“系统提示”。
4. **不要碰的坑：** 不要用主号跑 NapCat/SnowLuma；不要装群里来路不明的“鲸鱼整合包”；不要把 API Key、AppSecret、Cookie 发给任何人或贴进群；不要一上来就开 QQ 空间、语音、翻唱、主动搭话等高权限模块。
5. **想玩“像真人 QQ 号”的功能再考虑路线 B：** 确认能接受封号风险后，用注册已久的小号 + Aurabot 或 sj244 的桥 + NapCat/SnowLuma，先开试运行（只回话不真发）、只加自己为白名单，跑稳了再小范围进群。**如果只是想在 QQ 群里有个会聊天的大肥鱼，不想折腾 DSH，也可以考虑路线 C（LangBot 等）——但要清楚那不是 DSH，换框架就换了一套记忆和工具。**
6. **随时可退：** 官方 Bot 路线随时可以在 QQ 开放平台下线机器人、删凭据；个人号路线一旦被风控，申诉成本高，主号不要冒险。

## Could not verify / 开放问题

1. **“官方上周发了 QQ 接入教程”**（PANews 原话）：未找到该教程的一手链接或腾讯/DeepSeek 官方页面，无法证实是谁发的、在哪发的。
2. **QQ 官方 Bot 的具体门槛与限额：** 个人能否注册、是否需要企业资质、私聊/群聊主动消息限额（4 条/月 vs 群聊已开放 20 条/分钟）等，二手资料直接冲突；本次未打开 q.qq.com 核对，需以开放平台实时规则为准。
3. **dsh-qqbot 的当前版本与维护状态：** 0.4.0（2026-08-17）/ 0.5.5（2026-11-13，dsh.so）/ stars 53→237，三个快照不一致；未逐一打开 GitHub 仓库的 Releases 页核对最新版。
4. **“dsh-plugin 仓库超 3 万个”：** 与 awesome 目录的 3285 个全量聚合 / 2491 个已核验直接冲突，口径不明，不采信。
5. **播放量/粉丝量：** “鲸鱼娘在运营”首条视频 200 万 / 320 万 / 327 万三个版本并存；粉丝 25.8 万、DSH 官方蓝 V 一天涨粉 40 万等均为媒体报道数字，未见 B 站官方统计。
6. **封号概率：** 没有腾讯官方公布的“NapCat 封号率”或“大肥鱼 QQ 号被封案例统计”，所有“容易被风控”“用小号就安全”的说法都是社区经验，不是可量化的保证；“用小号”只能降低损失，不能消除风险。
7. **DeepSeek API 实时价格：** 模型命名与价格在 2026 年内已变（deepseek-chat/reasoner → deepseek-flash/v4-pro），本次引用的美元价为二手整理 2026-10-28 的读取结果，需以 platform.deepseek.com 为准。
8. **个别项目未单独打开仓库核对：** `sj244/dsh-qq-bridge`、`2710586329/dsh-qq`、`YUsaltyfish/dsh-onebot-qq`、`3150481853/molly-qq-whale`、Derpyu520 的 qq-bridge 等，主要依据其在 SkillHub / awesome 目录 / 梗鲸教程中的介绍与安装命令；安装前应打开仓库 README 自行核对最新命令与许可。

## Sources

**一次来源（官方仓库 / 项目 README，2026-11-15 读取）：**
- DeepSeek Harness 官方仓库 — https://github.com/deepseek-ai/deepseek-harness — “Everything is a Plugin”、开发者预览、MIT、创建 2026-08-13、281,173 stars（读取时）
- Aurabot（dsh-aurabot-qq）— https://github.com/aureth-labs/dsh-aurabot-qq （旧地址 https://github.com/accomplish07zrh-eng/dsh-aurabot-qq 跳转至此）— 链路、能力表、安全默认、封号 FAQ、本地数据目录；创建 2026-10-24、635 stars（读取时）
- PANews 教程全文 — https://www.panewslab.com/zh/articles/01a19fc1-c3e1-739d-9415-db74099477ce — 数字生命卡兹克，2026-11-03 — 两条 QQ 路线、只用小号、人设全文、防泄露底线
- 東雲实验室 — https://dylab.org/archives/1138 — 2026-11-04 — 起源梗、三棒接力、鱼灾、官方未认领、清除计划、桌宠清单
- 梗鲸教程 — https://aigengtu.com/deepseek-fish — 更新 2026-11-09 — DSH v0.2.2-rc.1、官方 vs OneBot 对比表、sj244 与 Derpyu520 桥接、成本与安全边界

**二次 / 目录 / 搜索结果（index，需标注，未全部逐一打开仓库）：**
- tencent-connect/dsh-qqbot 介绍 — https://blog.yeyupiaoling.cn/article/1786941507506?lang=en （2026-08-17，v0.4.0）与 https://www.dsh.so/artifact/dsh-qqbot/ （2026-11-13，v0.5.5）— 版本/星数快照冲突，见正文
- sj244/dsh-qq-bridge — https://github.com/sj244/dsh-qq-bridge ；介绍：https://blog.yeyupiaoling.cn/article/1792545809982 与 https://www.dsh.so/artifact/dsh-qq-bridge-3/
- Dx3906-xn/dsh-qq-bridge（同名不同项目）— https://github.com/Dx3906-xn/dsh-qq-bridge ；介绍：https://blog.yeyupiaoling.cn/article/1792666905102
- dsh-qq-onebot — https://github.com/2710586329/dsh-qq ；介绍：https://blog.yeyupiaoling.cn/article/1793178268673?lang=zh-tw
- dsh-onebot-qq — 介绍：https://blog.yeyupiaoling.cn/article/1792651059089?lang=zh-tw
- dsh-qq-whale — https://awesome-dsh-plugin.com/p/3150481853/molly-qq-whale--plugin-dsh-qq-whale/
- dsh-qq-remote 安全警告 — https://plugin.dshx.dev/item/ASAKAFENG/dsh-qq-remote/
- LangBot 平替方案 — https://article.juejin.cn/post/7701526815543050294 （掘金，2026-10-28）
- 腾讯新闻“鱼灾”报道 — https://news.qq.com/rain/a/20261030A08EJF00 （2026-10-30）
- 老范讲故事（转述快科技）— https://lukefan.com/2026/11/03/deepseek-big-fat-fish-ai-personification/
- 163 文章 — https://www.163.com/dy/article/LB8C4IGS0556Q1IU.html
- NapCat 风控先例调研 — https://github.com/f25h-233/vigil/blob/HEAD/docs/REPORT.md （2026-09-13）
- NapCat 通用教程（封号警告）— https://www.wsisp.com/helps/119318.html
- QQ 官方 Bot 限额（冲突的二手说法）— https://open-claw.me/zh/channels/qq 与 https://sikinzen.github.io/posts/workbuddyqqbotpush/
- DeepSeek API 价格（二手整理，2026-10-28 读取）— https://dupple.com/learn/is-deepseek-free
- 大肥鱼清除计划 — https://github.com/liyupi/dafeiyu-cleaner
- 桌宠参考 — https://github.com/ZjDing42/dsh-fatfish-desktop ；https://github.com/PC2005-cloud/dsh-pet （见 dylab.org 文中链接）；https://github.com/QCYTSN/dsh-dafeiyu

**工作笔记：** `notes/source-01-official-dsh.md`、`notes/source-02-panews-tutorial.md`、`notes/source-03-aurabot.md`、`notes/source-04-dylab-fish-disaster.md`、`notes/source-05-qqbot-and-bridges.md`、`notes/source-06-risks-popularity.md`
