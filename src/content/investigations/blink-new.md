---
title: "Blink.new 调查：真实产品 + 重度营销炒作"
date: "2026-12-04"
category: "热点核实"
verdictLabel: "真实产品 + 重度营销炒作，偏向真实一侧"
summary: "Blink.new 是真实可用的产品公司，但「全球首个多人 AI 员工」、自称 100 万+用户等说法未经证实，计费与客服投诉重复出现，免费试用可以、付费先小额月付验证。"
---

# Blink.new / Blink Pixel 调查报告

**调查时间：** 2026-12-04（用户时区 CST；以下日期均为来源所示日期）
**结论先行：Blink.new 是一家真实存在的产品公司，但同时也是一家营销声量大于实际体量的公司——总体评估为“真实产品 + 重度营销炒作”，介于两者之间，偏向真实一侧。** 它有可实际使用的产品、真实的创始人与 YC 背书、以及可观的网站流量；但“全球首个多人 AI 员工”、自称的 100 万+用户、以及个案中“5 分钟省 6 万美元”之类的说法均未经证实，且计费与客服投诉呈现重复模式。建议：免费试用可以，付费（尤其年付）前务必先用小额月付验证、并留意续费与 credits 消耗规则。

> ⚠️ **先排一个大雷：市面上有至少三家同名“Blink”，其融资数据常被数据库张冠李戴到 blink.new 头上。** 详见第 3 节开头的辨析表。本报告所有关于 blink.new 的融资结论均以“未找到 blink.new 本身的大额融资”为准。

---

## 1. Blink.new 是什么？产品实际能做什么？

**定位：** AI 应用构建器（AI app builder / “vibe coding”工具）。用户用自然语言描述需求，AI 生成一个可部署的全栈应用，而不只是生成界面 mockup。

**实际功能（已验证）：**
- 2026-12-04 在研究浏览器中实时打开 https://blink.new/ ，首页可正常加载，提示词输入框、模型选择器（默认 Blink 2.1 Lite）、Full Stack App / Mobile App / Website / Chrome Extension 四类构建入口均真实存在；页面展示示例应用编辑器与发布（Publish）按钮。——**verified live**
- 根据官网与独立实测评测，一个 prompt 可产出：React + TypeScript + Vite 前端（Tailwind / shadcn/ui）、Turso（LibSQL/SQLite）数据库及自动设计的表结构、Blink Auth 登录（邮箱、Google、Apple、Microsoft，行级安全）、Stripe 支付、托管与 SSL 域名。移动端为 React Native + Expo（一套代码出 iOS/Android）。来源：https://blink.new/ （verified live）；https://vibecoding.app/blog/blink-new-review （索引，2026-09-30 核查其技术栈文档）
- 可构建的类型：网站、SaaS 平台、CRM、内部工具、AI agent、移动应用、Chrome 插件；另有可视化编辑器（2026-06-06 上线，点选元素直接改）、Agent 模式（改代码）与 Chat 模式（只规划不改代码）、GitHub 双向同步、MCP 接入（2026-09-16 接入 Claude 与 ChatGPT，Blink Cloud 让 Cursor/Claude Code 可在其基建上构建）。来源：https://vibecoding.app/blog/blink-new-review ；https://blink.new/docs/changelog
- **局限（实测评测一致指出）：** 技术栈唯一且不可更换——无 Vue/Angular/Svelte、Python 后端、PHP/Ruby/Java、自定义数据库；复杂业务逻辑（如多租户 + 角色权限）会出错；无终端/包管理器，开发者向工具（Bolt.new、Replit）在这方面更灵活；免费版无法私有项目、自定义域名或下载代码，代码编辑、后端、定时任务与 Git 操作自 Pro 起，应用商店发布自 Max 起。来源：同上。

**能实际构建什么：** 适合原型、MVP、内部工具、SaaS 仪表盘、电商、预约系统等中小型应用；不适合银行级应用、企业级复杂系统或需要非 React 技术栈的项目。

## 2. 背后是谁：公司、创始人、团队、地点

| 项目 | 事实 |
|---|---|
| 运营实体 | **1Flow, Inc.**，加州公司。来源：官网条款 https://blink.new/terms 与隐私政策 https://blink.new/privacy ；DPA 地址：555 California Street, San Francisco, CA 94104（https://blink.new/dpa） |
| 创始人 | **Kai Feng（Kai Jiabo Feng）**，唯一公开在列的创始人。来源：Y Combinator 公司页 https://www.ycombinator.com/companies/blink-new （索引抓取 2026-12-04） |
| 创始人背景 | 斯坦福 BS '17、MS '21；此前为独立开发者，做 B2C 移动订阅应用工作室；2021 年创立 1Flow 并入选 YC W22；X 账号 @KF_builds。来源：https://paths.significanthobbies.com/person/kai-feng/ （第三方人物页，二手信息，仅供参考） |
| YC 背书 | Y Combinator Winter 2022 批次公司，YC 页面状态为 Active。来源：https://www.ycombinator.com/companies/blink-new |
| 团队规模 | 小团队。YC 页面在招 5 个岗位（开发体验工程师、增长营销、社媒经理、全栈工程师、AI 支持工程师），工作地为 San Mateo / Redwood City / San Francisco / Remote (US)。无公开员工总数。 |
| 所在地 | 旧金山湾区（San Francisco / San Carlos, CA）。 |

**评估：创始人是实名公开的，并非匿名团队；** YC 背书真实可查，这是最强的可信度信号。但团队很小（创始人单人公开挂名），与“1M+ 用户”的叙事存在体量反差。

## 3. 融资历史 ⚠️ 重点辨析：同名公司混淆严重

**先说结论：未找到 blink.new 产品本身任何公开的大额融资轮次或估值。** 第三方公司数据库（Real Alpha，2026-11-20 核查）也明确写“无已报道的估值、无已报道的收入”：https://realalpha.app/companies/blink-new/

| 公司 | 真实融资 | 来源 | 与 blink.new 的关系 |
|---|---|---|---|
| **blink.new（1Flow, Inc.）** | 前身 1Flow：CBInsights 记录累计融资 **$500K**，投资人 Leonis Capital 与 Y Combinator，最新一轮为 Seed VC；另一人物页称 1Flow 融资 $2.7M，口径冲突，未经证实 | https://www.cbinsights.com/company/1flow ；https://paths.significanthobbies.com/person/kai-feng/ | 本体。无 blink.new 品牌下的公开融资 |
| 英国前线员工平台 Blink（Super Smashing Ltd，创始人 Sean Nolan） | 2021-11：**$20M Series A**，Next47 领投，估值 $100M；2026-05：**$17M**，Enlightened Hospitality Investments | https://partechpartners.com/news/blink-raises-new-funding-power-frontline-and-remote-workers-globally ；https://hrtechedge.com/ai-in-hr/blink-secures-17-million-as-frontline-employee-experience-platforms-gain-momentum/ | **无关公司**，常被误标 |
| 以色列网络安全 Blink Ops（blinkops.com，创始人 Gil Barak 等） | 累计 **$100M**，2025-07 Series B，投资人 Lightspeed、Vertex、Entrée 等，员工约 130 人 | Tracxn / Mandos 的 Blink 公司页 | **无关公司**，常被误标 |
| 新加坡 Blinkco（Mubarak Technologies） | 2023-12：**$2.1M seed**，500 Global、Global Founders Capital 等 | Preqin 公司页 | **无关公司**；axlundchen.com 把这笔钱记在 blink.new 名下，属于错误归因，不可采信 |

**解读：** 若在别处看到“Blink 融资 $100M / $20M / $2.1M”，几乎可以确定是上述三家同名公司的数据被混入。Blink.new 更像一家小额融资（YC + 种子轮量级）后靠订阅收入运转的小公司，而非资本雄厚的独角兽候选者。

## 4. Blink Pixel：2026 年 12 月发布的“全球首个多人 AI 员工”

**是什么：** 多人协作的 AI 助手/员工（AI teammate），定位从“帮你建应用”扩展到“帮你干活”。

**实际功能（官网已上线，非纯 PPT）：**
- 每个 Pixel agent 有**独立邮箱**，可收发票、邮件线索与任务；有**云电脑**，可浏览网页、跑代码、处理长任务并返回文件；可在 Web、邮件、Slack、WhatsApp、Telegram、Discord 中对话；可设定时任务（如“每周一 8 点把上周收入发到 #finance”）；工作区内所有 agent 共享技能与 Drive 文件，团队任何成员都可使用同一 agent——这就是“多人（multiplayer）”的含义。
- 对外发送（邮件、短信、帖子、电话）前**默认先征求用户确认**，但用户点过“Always allow”后同类操作不再询问；仅读取用户连接的应用。
- 预设岗位 8 个：行政助理、销售开发代表（SDR）、研究分析师、竞品情报、软件工程师、AI CFO、社媒经理、客户成功。
- 来源：https://blink.new/agents （索引抓取 2026-12-04）；上手文档 https://blink.new/docs/automate/quickstart 写明“去 blink.new/agents 点 Hire your first Pixel agent，agent 立即开始首个任务”——**说明已可实际开通使用**。

**但“新发布”要打折扣：Pixel 本质是旧产品 Blink Claw 的更名与升级，而非从零发布的新品。**
- 官网 FAQ 原文：“Blink Claw is now Blink Pixel, and every Claw agent was moved to Pixel.”迁移文档（http://blink.new/docs/automate/move-to-pixel）说明每个 Claw agent 自动转为 Pixel agent，保留名称、指令、记忆、聊天记录、密钥与技能；技能变为工作区共享；Slack/WhatsApp 需重新连接；按 agent 的 Claw 托管费在迁移日停止。
- Blink Claw 本身发布于 2026-03-18（见 https://blink.new/docs/changelog ），即 Pixel 的底层 agent 能力至少已存在 9 个月；“多人共享、取消按 agent 收费”是本次变化的核心。
- 正式发布日期 2026-12-03 来自第三方目录 AgentPlaybox（https://agentplaybox.com/ ，称“Launched 3 Dec 2026”）及当日 Threads 宣传视频（https://www.threads.com/@tetsuromiyatake/post/DggU-B5AJwV）；**官网更新日志中未找到以 Pixel 发布为标题的条目**（最新条目为 2026-11-23 联盟计划）。截至 2026-12-04，**未找到任何针对 Pixel 的独立实测评测**。

**关于“全球首个”的宣称：** 无法证实，且同类产品早已存在（如 Sintra AI Employees 等“AI 员工”产品）。宣传视频中的效果数字——为某精华品牌做 Meta 广告，6 月收入从 $38,666 涨到 $762,989——属于**宣传素材中的叙事，非经核实的客户案例**，不应作为疗效证据。

**Pixel 定价（无按 agent 收费，按工作消耗 credits）：**

| 计划 | Pixel 权益 |
|---|---|
| Free（$0） | Lite 模型，300 电脑分钟/月；典型周报约 10 credits/月 |
| Starter（$25/月） | 全部模型，无月度电脑上限 |
| Pro（$50/月） | 同上，200 credits/月 |
| 说明 | 单次定时任务中位数 2.5 credits；credits 用完则 Pixel 暂停定时任务直至恢复 |

## 5. 定价

官网定价页 https://blink.new/pricing （索引抓取 2026-12-04；另有文档页 https://blink.new/docs/pricing 佐证）：

| 计划 | 月付 | 年付（折合/月） | Credits | 关键权益 |
|---|---|---|---|---|
| Free | $0 | $0 | 5/天，上限 30/月 | 公开项目、无需信用卡、数据库+登录+实时 URL；无生产托管、自定义域名、私有项目、代码下载 |
| Starter | $25/月 | $13/月（$150/年） | 100/月 + 每日 5 | Pixel 全部模型、生产托管、私有项目、自定义域名、下载代码、去 Blink 徽章 |
| Pro | $50/月 | $25/月（$300/年） | 200/月 + 每日 5 | 应用内代码编辑、高级模型、优先支持、Git 操作 |
| Max | $200/月起 | $100/月起（$1,200/年） | 800+/月 + 每日 5 | 应用商店发布、代码下载免费、credits 结转、2× 机器性能 |
| Business | $40/月起 | $20/月起（$240/年） | 共享 100–50,000/月 | 单一账单、项目访问控制、VIP 支持 |

**补充规则（容易踩坑）：**
- 所有计划成员数不限、不按人头收费；但**生产托管要另付 credits**：50 credits/月覆盖至 10,000 访问（120 覆盖 5 万、240 覆盖 20 万）。按 100 credits 的 Starter 算，托管可占掉一半额度。来源：https://vibecoding.app/blog/blink-new-review ；https://blink.new/pricing
- 自定义域名与代码下载在 Starter/Pro 各 5 credits/次，Max 免费；Top-up  credits $40=100 起，永不过期。
- **定价展示具误导性**：页面默认选中年付，划线月付价旁显示半价，眼睛看到的数字是年付折合价；且 Max 上限在文档（50,000）与定价页对比表（20,000）中自相矛盾。来源：https://vibecoding.app/blog/blink-new-review ；https://marcandrews.com/blink-new-pricing-uk-2026-ai-app-builder-worth-it/
- 免费档是真实可用的完整应用（含数据库与登录），不是演示；但 5 credits/天消耗极快，复杂修改一两次即用完。

## 6. 口碑：真实用户怎么说

**总体：两极分化——产品能力获认可，计费与客服遭集中投诉；且样本都很小。**

**正面（独立实测类评测）：**
- vibecoding.app 长评测结论：对零基础用户，Blink 是目前“最好的入门老师”，可真正交付带数据库与支付的可用应用；但技术栈锁死、关键功能随档位上移是主要短板。
- Marc Andrews 2026-11-30 实测免费账号：确认免费额度与午夜 PT 重置规则属实，定价页信息与实际升级弹窗一致；但也记录 Blink 宣称“已完成”而实际未发布的情况。
- compareaitools.org（2026-08）：免费档“真正可用”，数据库与认证不设付费墙。
- 345tool：4.5/5（20 条评价），约 90 秒建成带数据库与认证的工作应用，但复杂业务逻辑会出错。
- 注意：上述多为 SEO/联盟导向的评测站，结论需打折；未找到 TechCrunch / The Verge / Forbes 等主流媒体对 blink.new 的报道。

**负面（Trustpilot，页内共 17 条评价，https://www.trustpilot.com/review/blink.new，索引抓取 2026-12-04）：**
2026 年 10–11 月的 1 星评价主题高度重复：
1. **自动续费无提醒、无发票、拒绝退款**：9 月 6 日一笔 €22.39 的 Starter 续费，用户称事前未收到任何通知，客服称 9 月 5 日已通知但无法出示，100 credits 全程未使用仍拒退款，理由是“所有费用在任何情况下均不退款”；用户在 Discord 礼貌申诉后**被封禁**。
2. **credits 被错误快速烧掉**：有用户花 $600 仍无可用 MVP，认证循环错误以惊人速度消耗 credits；另有用户 100 credits 在 15 分钟内因沙箱重置丢失全部工作；Pro 用户称 31 credits 无故消失，Stripe 集成失败却烧光全部 credits。
3. **客服失联**：多条称邮件无人回复、联盟佣金自 10 月应付未付且不回邮件；有用户称账号被封后仍被继续扣 $50/月，不得不换银行卡。
4. 官方账号对每条投诉均有回复，要求发邮件到 support@blink.new 核查，并承诺退还因 Blink 错误消耗的 credits、核查误扣费——**至少在 Trustpilot 上有回应姿态，但多位用户称邮件渠道本身无人回复**，承诺与体验之间存在落差。

**第三方聚合评分（样本极小，仅供参考）：** SaaSworthy 2/5（12 条评价，https://www.saasworthy.com/product/blink-new/reviews）；Gridinsoft 综合信任分 67/100、评价情绪 1.9/5（基于 14 条公开评价，https://gridinsoft.com/online-virus-scanner/url/blink-new）。Gridinsoft 还记录域名注册于 2025-02-18（Namecheap，所有权不公开）、X 账号 @blinkdotnew 仅 4,887 粉丝，以及 Chong Lua Dao / Forcepoint 的恶意/钓鱼标记——**扫描器标记不等于定论**（用户生成应用托管平台常因个别用户滥用而被标记），但结合 2025 年才注册的域名，说明这是一家非常年轻的公司。

**Hacker News / Reddit：** 以 blink.new 为主题的实质讨论未找到（搜索结果多为 Chromium Blink 引擎、Blink VM 等同名项目，以及 Blink 摄像头产品）。Pixel 发布后亦无 HN/Reddit 独立讨论。

**流量（第三方估算，两个来源量级与方向不一致，仅作量级参考）：** AlphaMoat 称 2026 年 10 月 869,080 访问（+10.4% MoM，YoY +56%，5 月峰值 1.1M，https://www.alphamoat.ai/en/ai/blink-new）；Semrush 称 10 月 1.36M 访问（环比 -15.35%，9 月 1.6M，https://www.semrush.com/website/blink.new/overview/）。两者都指向“月访问量约百万级”，在 AI 应用构建器中属于中游水平（远低于 Lovable/Bolt 的量级，但不是无人问津）。

## 7. 红旗 / 绿旗

### 🟢 绿旗（真实性的证据）
- **真实可用的产品**：官网首页实时可打开、提示词框与模型选择器真实存在（verified live，2026-12-04）；多家独立评测实际建出过带数据库、登录与支付的应用。
- **创始人实名 + YC 背书**：Kai Feng 在 YC 官网实名在列，YC W22；运营实体 1Flow, Inc. 与旧金山地址见于官网法律文件。
- **持续快速迭代**：更新日志从 2026-03 Claw、06 可视化编辑器、09 Durable Agents/MCP/无限成员，到 11 月联盟计划，产品在持续发货，不是停摆的空壳。
- **真实流量**：第三方估算月访问约 0.87–1.36M（2026 年 10 月），且 2026 年内同比增长约 56%（AlphaMoat）。
- **定价透明**：价格、credits 规则、免费档限制均公开写在官网与文档中；Pixel 明确“无按 agent 收费”。
- **官方回应投诉**：Trustpilot 上每条差评均有官方回复并承诺核查与退还错误消耗的 credits。

### 🔴 红旗（炒作与风险信号）
- **夸大宣称成串**：“全球首个多人 AI 员工”无法证实且同类产品已存在；“Shopify for web apps”“20× 更快”；官网案例称 5 分钟建成 7,853 行游戏、“节省 $60,200 / 67 天开发”（https://blink.new/case-studies/pixel-wars-rt-pvp-arcade-pa0wmb4s）；Pixel 宣传视频称客户 Meta 广告收入从 $38,666 涨至 $762,989——均为**营销叙事，无第三方核实**。
- **自称规模未经审计**：“1M+ builders、3M+ apps”仅为官网自述；无收入、无估值、无知名企业客户名单；X 粉丝仅约 4,887 人，与百万用户叙事反差明显。
- **融资叙事是“借来的”**：公开数据库中 $100M / $20M / $17M / $2.1M 的“Blink 融资”全部属于三家同名无关公司；blink.new 自身无公开大额融资，团队很小，抗风险能力与持续经营能力未经大额资本验证。
- **计费与客服是重复出现的投诉模式**：Trustpilot 近期差评集中于自动续费无提醒、拒绝退款、credits 被失败操作烧掉、客服失联、Discord 申诉被封禁。样本虽小（17 条），但主题一致，且涉及金钱，需严肃对待。
- **定价展示与文档自相矛盾**：默认年付半价展示、Max 上限两处数字不一、GitHub 同步是否包含在免费版两处说法不一（见 vibecoding.app 评测）。
- **安全扫描器标记**：Gridinsoft 记录 Chong Lua Dao 标记恶意、Forcepoint 标记钓鱼（2 个黑名单命中），域名 2025 年 2 月才注册。虽可能为用户生成内容托管所致的误报，但企业用户应将其纳入风险评估。
- **Pixel 的“发布”有水分**：本质是 2026 年 3 月已有的 Blink Claw 更名 + 多人共享/取消按 agent 收费，并非全新产品；发布 1 天后尚无任何独立实测，其“AI 员工替你干活”的实际能力（尤其涉及邮箱、Slack、支付等敏感操作）未经第三方验证。
- **无主流媒体背书**：未找到 TechCrunch / The Verge / Forbes 等报道；HN/Reddit 上亦无实质讨论，声量主要来自自有渠道与小众评测站。

## 总体评估

**结论：Blink.new 是“真实产品 + 重度营销”的组合，介于合法产品公司与炒作营销之间，更靠近真实一侧，但不值得按其宣传口径全盘信任。**

| 维度 | 判断 |
|---|---|
| 产品真实性 | ✅ 真实。免费即可实际建出带数据库、登录、支付与托管的全栈应用；Pixel 亦已上线可用（实为 Claw 更名） |
| 公司真实性 | ✅ 真实。实名创始人 Kai Feng、YC W22、加州 1Flow, Inc.、旧金山地址均可查 |
| 规模与 traction | ⚠️ 中等。月访问约百万级、自称 100 万+用户，但无审计、无收入、无知名客户，X 粉丝仅约 5 千 |
| 融资实力 | ⚠️ 弱。无 blink.new 自身公开大额融资；网上流传的 $100M/$20M/$2.1M 均属同名公司 |
| 营销可信度 | 🔴 低。“全球首个”、收入暴涨、省 6 万美元等说法未经证实，属典型 AI 工具营销话术 |
| 付费风险 | 🔴 需警惕。Trustpilot 差评集中于续费不提醒、拒退款、credits 烧损、客服失联；年付半价展示具误导性 |
| 适用人群 | 原型/MVP/内部工具/个人项目可试；生产级、涉敏数据、企业级应用应谨慎 |

**给请求方的建议：**
1. **可以免费试用**（无需信用卡，5 credits/天），先验证它能否建出你需要的东西，再考虑付费。
2. **付费先选月付 Starter（$25/月），不要直接年付**；留意生产托管另耗 credits、自定义域名/代码下载各 5 credits 的规则；订阅后自行设置续费提醒。
3. **Pixel 可作为轻量自动化尝试**（免费 Lite 模型 + 300 分钟/月），但不要在未验证的情况下把它接入邮箱、Slack 或支付等敏感系统，也不要相信宣传视频中的收入数字。
4. **不要引用 $100M 融资、$20M Series A 或 $2.1M seed 作为 blink.new 的背书**——那是三家同名公司的数字。

## 无法核实 / 未决问题
- Blink.new 自身的收入、估值、付费用户数、员工总数：无任何公开来源。
- “1M+ builders / 3M+ apps”：仅官网自述，无第三方审计。
- Pixel 的实际工作质量（尤其多步骤任务、Slack/邮件场景的可靠性）：发布仅 1 天，无独立实测。
- 1Flow 的真实累计融资：CBInsights 称 $500K，另一人物页称 $2.7M，口径冲突。
- Trustpilot 差评的普遍性：仅 17 条评价，自愿留评偏差大，无法推断全体用户体验；Gridinsoft 的恶意/钓鱼标记原因未明。
- 未找到 TechCrunch / The Verge / Forbes 对 blink.new 的报道；HN/Reddit 实质讨论缺失。

## Sources（2026-12-04 读取；标注 verified live / index）

**官网（Blink 自身说法，需交叉验证）：**
- https://blink.new/ — 首页，verified live（研究浏览器实时打开，2026-12-04）
- https://blink.new/pricing — 定价，index（抓取 2026-12-04）
- https://blink.new/agents — Blink Pixel，index（抓取 2026-12-04）
- https://blink.new/docs/automate/quickstart — Pixel 上手文档，index
- http://blink.new/docs/automate/move-to-pixel — Claw→Pixel 迁移文档，index
- https://blink.new/docs/changelog — 更新日志，index
- https://blink.new/docs/pricing — Plans & credits 文档，index
- https://blink.new/terms — 服务条款（1Flow, Inc.），index
- https://blink.new/privacy — 隐私政策，index
- https://blink.new/dpa — DPA（旧金山地址），index
- https://blink.new/case-studies/pixel-wars-rt-pvp-arcade-pa0wmb4s — Pixel Wars 案例（营销口径），index

**公司 / 创始人 / 融资：**
- https://www.ycombinator.com/companies/blink-new — YC 公司页（创始人 Kai Feng），index
- https://www.cbinsights.com/company/1flow — 1Flow 融资 $500K，index
- https://paths.significanthobbies.com/person/kai-feng/ — Kai Feng 背景（称 1Flow 融资 $2.7M，与 CBInsights 冲突），index
- https://versustool.com/tool/blink-new — 实体/YC/上线时间，index
- https://partechpartners.com/news/blink-raises-new-funding-power-frontline-and-remote-workers-globally — 英国 Blink $20M Series A（无关公司），index
- https://hrtechedge.com/ai-in-hr/blink-secures-17-million-as-frontline-employee-experience-platforms-gain-momentum/ — 英国 Blink $17M（无关公司），index
- https://realalpha.app/companies/blink-new/ — 无已报道估值/收入，index

**口碑 / 评测 / 流量：**
- https://www.trustpilot.com/review/blink.new — Trustpilot 17 条评价，index
- https://www.saasworthy.com/product/blink-new/reviews — 2/5（12 条），index
- https://gridinsoft.com/online-virus-scanner/url/blink-new — 信任分 67/100、1.9/5、域名与扫描标记，index
- https://vibecoding.app/blog/blink-new-review — 独立长评测（技术栈、短板、定价陷阱），index
- https://marcandrews.com/blink-new-review-2026-ai-app-builder-vs-lovable-bolt/ — 2026-11-30 实测，index
- https://marcandrews.com/blink-new-pricing-uk-2026-ai-app-builder-worth-it/ — 定价实测，index
- https://compareaitools.org/blink-review/ — 评测（2026-08 更新），index
- https://www.alphamoat.ai/en/ai/blink-new — 2026-10 流量 869K 访问，index
- https://www.semrush.com/website/blink.new/overview/ — 2026-10 流量 1.36M 访问，index
- https://agentplaybox.com/ — Pixel 于 2026-12-03 推出，index
- https://www.threads.com/@tetsuromiyatake/post/DggU-B5AJwV — Pixel 宣传视频（2026-12-03），index
