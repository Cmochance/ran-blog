---
title: "Google AI Ultra 第三方 Agent 额度调查：额度存在、大小未公布、尚无实测"
date: "2026-12-10"
type: "investigation"
category: "热点核实"
verdictLabel: "额度真实存在，但大小未公布、全网暂无实测，无法换算成 Antigravity 的百分比"
summary: "Google AI Ultra 新增的第三方 agent 额度真实存在：30 天试点，7 个工具、4 个模型共用一个月度池。但 Google 没有公布它的大小，用量表盘也还没上线；上线约一天后，全网找不到任何实测，无法换算成 Antigravity 的百分比。唯一官方量化是 Logan Kilpatrick 的一句 small monthly bucket。"
---

# Google AI Ultra 第三方 Agent 额度调查报告

**调查时间：** 2026-12-10（以下日期均为来源所示日期）

**结论先行：额度真实存在，但大小未公布、全网暂无实测，无法换算成 Antigravity 的百分比。** Google 在 2026 年 12 月 9 日上线了一个 30 天试点，让 Ultra 订阅用户在 7 个第三方编程 agent 里用 Gemini 4，额度是“单独的每月额度”，与 Antigravity、Gemini 网页版、AI Studio 的现有额度互不影响。但 Google 没有公布这个额度到底多大——没有 token 数、没有美元数、没有次数；用量表盘说“即将推出”，目前只能在每个工具里看到剩余量。试点上线约一天后，X、Reddit、博客、论坛上找不到任何人实测过它烧掉多少、撑了多久，也没有任何和 Antigravity 的同任务对比。所以“相当于 Antigravity 的百分之多少”现在算不出来，任何报出数字的说法都是猜测。

## 1. 试点是什么

- **时间**：30 天试点，2026 年 12 月 9 日上线，2027 年 1 月 9 日结束。
- **谁能用**：个人 Google AI Ultra 订阅用户，以及付费家庭计划的管理者（个人 @gmail.com 账号，18 岁以上，所在地区须在支持范围内）。不包括：家庭共享成员、AI Pro/Plus、Workspace、教育版、Ultra 商业版。仅限个人项目；商业代码须用付费 Gemini API key。
- **7 个可用工具**：Amp、fx（Vercel）、Hermes Agent（Nous Research）、omp（Stencil Labs）、OpenClaw、OpenCode、Pi。
- **4 个可用模型**：Gemini 4 Neon、Gemini 4 Carbon、Gemini 4 Hydrogen、Gemini 3.5 Flash-Lite。
- **一个共用池**：所有可用模型和已连接的工具共用“一个月度第三方额度池”，换模型、换工具不会重置；推理量大的模型烧得更快，Google 建议日常任务用 Hydrogen / Flash-Lite，每个任务开新会话。
- **机制**：推理专用的 OAuth 接入，不碰 Gmail、Drive、Chat、Gemini 对话、Cloud Billing、API key；每 7 天要重新连接一次，会话绑定在首次设置的机器上；请求受《Gemini API 无偿服务附加条款》约束，提示词和代码可能被记录并用于改进产品。
- **用完会怎样**：返回 HTTP 429（月度额度已用完）；兜底是接自己的 Gemini API key，走 Ultra 自带的每月 API credits（Ultra 5x 每月 40 美元，Ultra 20x 每月 100 美元）。工具快速循环时还可能触发单独的 1 分钟突发 429，等 15–60 秒即可，哪怕月度额度还没用完。
- **名字**：Google 没有给它起品牌名，官方措辞只有“separate monthly allowance”（单独的每月额度）、“added monthly allowance”、“one shared monthly third-party quota allowance”。官方材料里从不叫它“credits”。

来源：[Google 官方博客（2026-12-09）](https://blog.google/innovation-and-ai/technology/developers-tools/google-ai-ultra-eligible-coding-agents/)、[AI Studio 用户指南](https://aistudio.google.com/docs/google-ai-plan-in-other-apps)

## 2. 额度到底多大：官方未公布

Google 的官方博客和 AI Studio 指南全文读完，没有任何单位的大小：没有 token 数、没有 credits、没有美元数、没有请求数、没有会话数。

唯一来自官方的量化，是 Google AI Studio 产品负责人 Logan Kilpatrick 在 X 上（2026 年 12 月 9 日美国时间）的一句话，原话是：

> "You can now use your Google AI Ultra subscription in Hermes, Amp, Omp, Pi, fx, Open Code, and Open Claw :) This is a 30 day pilot so you can try Gemini Neon and so we can learn! Quota is a small monthly bucket for 3P harnesses. The most Neon for your buck is still Antigravity!"

翻译过来就是：“额度是给第三方工具的一个很小的月度桶；花同样的钱拿 Neon，Antigravity 仍然是最划算的。”这句话里没有数字、没有百分比、没有比例，“small”就是全部的量化。

另外，Google AI Studio 的一位员工当天也在 X 上说，剩余额度目前只能在每个工具里看到，Google 自己的用量表盘“即将推出”（该说法经 ai-oriens 转述，原文帖子本次调研未能直接打开）。

## 3. 为什么没有“相当于 Antigravity 的百分之多少”

要算百分比，需要分子和分母两个数，现在两个都没有公开的官方数字：

- **分子（第三方额度）**：未公布、无表盘、无实测（见第 2 节和第 6 节）。
- **分母（Antigravity 额度）**：Google 官方同样不公布任何档位的具体数字，只说 Ultra 是“最高、最慷慨的额度，每 5 小时刷新”加上“最高的周速率上限”；Pro 是“高且慷慨的额度，每 5 小时刷新、直到达到周上限”；免费版 / AI Plus 是“有意义的额度，每周刷新”。额度与 agent 完成的工作量相关，且随时可能调整。倍数关系只给了：Ultra 5x 是 Pro 的 5 倍 token 速率上限，Ultra 20x 是 20 倍。

唯一的方向性表述就是 Kilpatrick 那句“small monthly bucket”和“Antigravity 仍然是最划算的”，以及官方博客和指南反复把 Antigravity 称为“主要阵地”、拥有“最高的周使用上限”。除此之外，任何百分比都是编造。

## 4. Antigravity 的实测参照数据（仅供对照，不能直接换算）

Antigravity 的数字全部来自用户实测，不是 Google 官方数字。两家独立实测（Wokey 网关插桩，2026 年 12 月 1–5 日，33 个账号；tokenusage 自有运行，2026 年 11 月 25 日）在美元价值上一致，在 token 数上不一致（缓存配比假设不同），所以比较时以美元为准、token 数只看区间。

| 档位 | 每周（Neon） | 每月（按 4.35 周折算） | 来源与方法 |
| :---- | :---- | :---- | :---- |
| Pro 19.99 美元/月 | 约 121 美元 API 价值（约 30 美元/5 小时）；token 数 Wokey 测 2 亿、tokenusage 测 7,100 万，每周 89 个任务 | 约 526 美元；3.09 亿–8.7 亿 token | Wokey 网关插桩，2026-12-01–05，23 个账号；tokenusage 自有运行投影，2026-11-25 |
| Ultra 5x 99.99 美元/月 | 3.5 亿 token、每周 450 个任务，每月约 2,600 美元价值（tokenusage 推算，为 Ultra 20x 的四分之一）；Wokey 未测到该档 Gemini 池（账号太少） | 约 15 亿 token | tokenusage 投影 |
| Ultra 20x 199.99 美元/月 | 约 2,190 美元 API 价值（约 600 美元/5 小时）；token 数 Wokey 测 36 亿、tokenusage 测 14 亿，每周 1,800 个任务 | 约 9,527 美元（Wokey）/约 10,000 美元（tokenusage）；61 亿–157 亿 token | Wokey，2026-12-01–05，33 个账号；tokenusage，2026-11-25 |
| Ultra 20x 全用 Carbon | 每周约 730 美元（约 200 美元/5 小时）；Wokey 测 8.9 亿 token/周，tokenusage 测 5.4 亿 token/周 | 每月约 3,175 美元 | 同上。Carbon 的额度权重在 2026 年 12 月 1 日翻倍（从 1.5 倍涨到 3 倍标价），因为它的尝鲜价 2 美元/10 美元结束、涨到 4 美元/20 美元，纯 Carbon 额度直接减半；Neon / Hydrogen 仍是 1 倍不变 |
| Ultra 20x 用 Hydrogen | 每周 28 亿 token（tokenusage） | — | tokenusage |

其他社区数字（同量级、不同方法——假设连续使用推算，不是实测运行）：@ohayou792 经 Which Model HQ（2026 年 11 月 20 日）：Pro 每月约 8 亿、Ultra 5x 约 50 亿、Ultra 20x 约 190 亿 Neon token。标注为“用户计算”，不是 Google 数字。

注意两点：

- **不要把这些数字直接套到第三方额度上。** Which Model HQ 明确提醒，Antigravity 的数字“不能转移”到第三方额度桶：一个是 5 小时/周的速率上限，一个是月度桶，工具负载构成也不同。
- **不要把 Antigravity 里的 Claude 额度池和这次试点混淆。** Antigravity 内部的 Claude Opus 5.5 / Sonnet 5.5 走另一个独立池（3p-weekly / 3p-5h 桶）。Wokey 单账号实测（2026 年 12 月 5 日，Ultra 5x）：每 5 小时约 11.9–12.8 美元（约 2,500 万 token），每周约 24–26 美元（约 4,900 万 token），每周恰好 2 个完整的 5 小时窗口。那是 Antigravity 里的 Claude，不是这次试点里的 Gemini。

补充：2026 年 12 月 1 日“额度砍 40%”的说法——TechRadar（2026 年 12 月 4 日，转述）报道一位 Ultra 20x 的 Reddit 用户遥测数据从每周约 2,200 降到约 1,300 个 API 等效单位（约 41%）。Google 没有确认过任何削减；Wokey 的重新测量认为原因是 Carbon 额度权重翻倍（混合模型平均 −35%，重度用 Carbon 的用户 −50%，Neon / Hydrogen 不变）。按“有报道、由权重变化解释、未经证实的池子削减”来理解，不要当成官方削减。

## 5. 一个量级锚点（纯算术示意，不是实测）

> **这段不是调查结论，只是一个算术示意，用来感受量级，绝不能当成实测数字引用。**

Antigravity Ultra 20x 的一个 5 小时窗口，按 API 标价约值 600 美元、约 9.8 亿 Neon token（Wokey）；整月约 9,527 美元。**如果**整个第三方月度额度恰好等于这样一个 5 小时窗口，那它大约是 Antigravity Ultra 20x 月度额度的 **~6%**；如果等于 Ultra 5x 的一周（按同样折算约 548 美元），那大约是 Ultra 20x 月度的 ~6%、Ultra 5x 月度的 ~21%。

再次强调：这只是算术，真实的额度桶可能更大、也可能小得多。目前唯一的证据就是 Kilpatrick 那句“small monthly bucket”。

## 6. 实测估算：目前为零

截至 2026 年 12 月 10 日的搜索（X、Reddit、博客、论坛、各工具文档），**没有任何**关于第三方试点的实测报告：

- 没有人报告它覆盖了多少 agent 会话、提示词、任务或 token；
- 没有人报告重度使用下能撑多久（几小时/几天）；
- 没有人报告撞到月度 429；
- 没有任何和 Antigravity 的同任务对比。

实际找到的只是这些（都不是实测）：

- **公告与安装教程**（2026 年 12 月 9–10 日）：Google 博客、AI Studio 指南、9to5Google、OpenCode / OpenClaw / Pi / Hermes 的公告和几十篇当天解说，全都重复官方那句“单独的每月额度、大小未公布”。
- **X 上的反应，没有数字**：Kilpatrick 的公告帖（AI Tracker 统计 94 条评论）和回复引用（Theo、Armin Ronacher / Pi、OpenClaw、Vercel 的 Guillermo Rauch）全是兴奋和安装说明，没有烧额度的数据；X 搜索没有返回任何额度实测帖。
- **Reddit**：搜索没有返回任何关于试点的帖子（只有 12 月 1 日 Antigravity 额度削减的帖子，那是另一回事）。
- **只关于 Antigravity 的轶事，不能转移**：一位 Pro 用户用单个窗口的 gemini-4-neon-high 约 18 小时烧完一周额度（2026 年 11 月 20 日，经 Which Model HQ）；Ultra 用户报告 Antigravity 里的 Claude 额度不到一小时烧完（2026 年 11 月，经 hitl.ink）。这些讲的都是 Antigravity 的周表，不是新的月度第三方额度桶。
- **试点前的代码阅读**（Sulat，Pi PR 12614，2026 年 11 月 28 日）：确认了底层机制（按用户计量的 OAuth scope、调 POST /v1beta/interactions:createPerUserQuota），但作者明确说明没有实际运行、没有测任何东西。

为什么现在还没有：试点 2026 年 12 月 9 日才上线（调研时约 24 小时），Google 没给表盘（“即将推出”），额度又是按月算的——哪怕重度用户也要几天才能撞到上限，而且没有计数器可以对照报告。

## 7. 未决问题

1. 第三方月度额度的大小（任何单位：token、美元价值、请求数、会话数）——Google 未公布，用户未实测。
2. 任何与 Antigravity 的百分比/比例——没有第 1 项就没法算，不要编造。
3. 月度池子里是否还有每日子上限——Google 说按月；Hermes 文档说按账户滚动月窗口刷新，不在太平洋时间午夜刷新；但 Pi 的代码和 OpenCode 的 429 提示里提到了每日上限、太平洋时间午夜重置。未解决。
4. Ultra 5x（99.99 美元/月）和 Ultra 20x（199.99 美元/月）的第三方额度是否不同——Google 指南没有按档位区分试点，两档都只叫“Ultra”。未知。
5. 2027 年 1 月 9 日试点结束后怎么办——Google 说会根据试用情况决定是否延长、增加合作方，没有承诺。
6. Kilpatrick 和 Philipp Schmid 的 X 帖子，本次调研只通过多家二手来源的逐字引用核实，没有直接打开 X 原帖。
7. Antigravity 的 token 总数在两家实测者之间不一致（Ultra 20x Neon：每周 14 亿 vs 36 亿）——美元价值一致，比较时以美元为准，并注明这个区间。
8. Ultra 价格纠正：249.99 美元/月是 2026 年 5 月 19 日之前的旧价，现价是 5x 99.99 美元/月、20x 199.99 美元/月；2026 年 12 月 10 日仍有文章写 250 美元，是过期信息。

## 8. 价格纠正：Ultra 不是 249.99 美元/月了

249.99 美元/月是 2026 年 5 月 19 日之前的旧顶价；那天之后 Google 把它降到 199.99 美元/月（Ultra 20x），并新增了 99.99 美元/月（Ultra 5x）。9to5Google（2026 年 12 月 9 日）确认了这两个现价。2026 年 12 月 10 日仍有文章写“250 美元”，是过期信息。Antigravity 各档现价：免费 0 美元、AI Plus 4.99 美元、Pro 19.99 美元/月、Ultra 5x 99.99 美元/月、Ultra 20x 199.99 美元/月。

## 来源

- Google 官方博客（2026-12-09，已验证可打开）：https://blog.google/innovation-and-ai/technology/developers-tools/google-ai-ultra-eligible-coding-agents/
- AI Studio 用户指南：https://aistudio.google.com/docs/google-ai-plan-in-other-apps
- Antigravity 官方档位说明：https://antigravity.google/docs/plans/
- Logan Kilpatrick X 帖逐字引用：https://ai-oriens.com/en/news/google-ai-ultra-coding-agents/ ；https://assertion.github.io/2026/12/10/ai-twitter-hots-en ；https://ai-tracker.rootstudio.io/news/2026-12-09-google-ai-ultra-third-party-agents
- 9to5Google（2026-12-09）：https://9to5google.com/2026/12/09/google-ai-ultra-gemini-agents/
- tokenusage.dev（Antigravity 实测）：https://tokenusage.dev/antigravity-limits
- Wokey（Antigravity 插桩实测，2026-12-01–05）：https://wokey.ai/antigravity-limits
- Which Model HQ：https://whichmodelhq.com/guides/gemini-tokens-per-month
- CloudZero（Antigravity 定价 / 2026 年 5 月调价）：https://www.cloudzero.com/blog/google-antigravity-pricing/
- Enjoy.dev / TechRadar 转述（12 月 1 日额度报道）：https://enjoy.dev/blog/antigravity-quota-cut-december-1/
- Sulat（Pi PR 12614 代码阅读，2026-11-28）：https://news.sulat.com/2026/11/28/pi-google-ai-plan/
- NewRuntime（Hermes 文档，滚动月窗口）：https://newruntime.com/posts/nous-research-s-hermes-agent-unlocks-gemini-4-2306c3/
- AlphaSignal（OpenCode 每日上限 429 提示）：https://alphasignal.ai/news/opencode-lets-google-ai-ultra-subscribers-run-gemini-4-free-in-terminal
- dev.to 指南（额度无公布数字、表盘待上线）：https://dev.to/zealot2002/google-ai-ultra-now-works-in-seven-coding-agents-the-user-guide-draws-a-narrower-line-on-who-553l ；https://dev.to/hassann/google-ai-ultra-coding-agents-limits-eligible-accounts-and-what-happens-after-january-9-3pb4

---

*调研时间：2026-12-10。试点上线约 24 小时后完成，结论以当时可查的官方材料与公开实测为准；试点跑几天后若有用户撞到上限、或 Google 上线用量表盘，数字部分需要更新。*
