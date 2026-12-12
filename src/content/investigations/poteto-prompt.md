---
title: "「土豆姐提示词」调查：有效果，但边际 + 炒作"
date: "2026-12-06"
category: "热点核实"
verdictLabel: "有效果，但边际 + 炒作"
summary: "Lauren Tan（@poteto）的「土豆姐提示词」是一位可信工程师打包的实用工作流，结论 C 类：方法本身有效果，但收益有限且依赖仓库上下文；爆火的 41%/39%/1.63× 数字来自 @LawrenceW_Zen 单人自报的 18 轮盲测（方法与截图已公开，无独立复现）。"
---

# 「土豆姐提示词」调查报告

## 摘要

**结论：（C）确实有效果，但边际收益有限 + 炒作——底层理念合理，但实际收益不大且依赖上下文，病毒式传播的说法被夸大了。**

这条提示词本身是一位可信工程师打包的、确实有用的工作流，作者是 Lauren Tan（@poteto），SpaceX Super Intelligence（SpaceXSI）Grok Bot 主力工程师、React Compiler 核心团队成员。它的两个核心做法——(1) 把可机械执行的 prose 转成类型/lint/测试并删掉 prose，(2) 用盲测消融实验检验剩下的 prose——都是既有做法，只是被重新打包成一条可直接复制粘贴的提示词，而且实验卫生习惯出奇地好（预先注册、盲测、泄漏审计）。对照研究支持这个*方向*：冗余的指令文本成本约 20% 以上且很少帮助任务成功，而修剪*轨迹/工具历史* context 可以削减 40–60% 的 token。但没有任何证据支持附在这条提示词上的病毒式数字——输入 token 少 41%、输出 token 少 39%、快 1.63 倍——这些数字来自 @LawrenceW_Zen 单人自报的 18 轮盲测结果。2026-12-06 已用 x-read 直接核实劳伦斯原帖：帖子附有一张 18 轮盲测结果截图，方法与截图均已公开；但没有独立复现，原始数据 audit_final_report.md 未公开链接；其中「输出省 39%」在截图里没有对应行。截至 2026-12-06，任何地方都找不到用这条提示词做的、带有可测量 token/速度结果的独立复现。

**置信度：** 身份、提示词文本、传播脉络和既有技术评估为高（多个独立来源一致）。Lawrence 的数字为低（单人自报的盲测，无独立复现）。传播是否自然为中（未发现协调证据，但 X 本身无法查看，仅凭公开数据无法排除机器人/协调放大）。

## 调查发现

### 1. @poteto（lauren）是谁？背景、雇主/关联、往期帖子、加密/Web3 关联、病毒式 AI 技巧历史

- **身份——已核实，多个来源。** Lauren Tan，网名 "poteto"，在 SpaceX Super Intelligence（SpaceXSI）做 Grok Bot，是 React Compiler 核心团队成员。她创建了 pstack，一个 coding-agent 技能插件。此前在 Netflix（先后领导 Studio Programming 工程，再任 UI Engineering 管理；2020 年 2 月回归一线工程）和 Meta（React Server Components 原型、React 团队管理；React Compiler 1.0 于 2025 年 10 月官宣）。来源：AI Engineer 简介，https://ai.engineer/speakers/lauren-tan（2026-12-06 读取，索引）；TeamDay 档案，https://www.teamday.ai/ai/people/lauren-tan（搜索索引）。
- **进入 Grok Bot 的职业路径。** 2026 年 3 月底加入 Cursor（Member of Technical Staff，Cursor 3 Agent Window）；Cursor 被 SpaceXAI 收购，交易于 2026-08-14 完成，所以 pstack 现在默认使用 Grok 模型。旧网名 `sugarpirate`；在玩 React 之前是 Ember/Elixir 社区人物。来源：总结她的 README/GitHub/LinkedIn 的研究笔记，https://github.com/zenoctra/factory918/blob/HEAD/research/notes/3-pstack.md（搜索索引）。她的 GitHub 简介写着 "Software Engineer @xai-org" / React Compiler core team。
- **她是个连续输出病毒式 AI 技巧的博主——这不是一次性的。**
  - 2026-11-15：AI Engineer 演讲 "All Code Is Slop (Except Mine)"——3.32M 次观看，11,244 个赞；团队一个月交了约 11,000 个 PR，回滚率约 0.5%，她个人约 3,000/月（同事 Roman Ugarte 在 YC Lightcone 上说约 4,000/月）。来源：https://stringers.io/en/github/gh_deterministic-machines__deslop-please.html ；https://podwise.ai/blog/agent-slop-codebase-constraints ；https://ai.engineer/talks/O_zcc6Xl12g-all-code-is-slop-except-mine（搜索索引）。这些 PR 数字是团队自报，未经独立核实。
  - 2026-11-28："Your prompts should feel a little delusional"（让它快 100 倍、删掉一半代码库、把每个 bug 都变成 property test）——24,500 个赞；Daniel Miessler、Addy Osmani、Elon Musk 都有回复。来源：https://techtwitter.io/?date=2026-11-30 ；https://ainotes.us/summary/your-prompts-should-feel-delusional（搜索索引）。
  - 更早的 Grok Bot 五步 "Automate Anything" 指南：被 Elon Musk 转发（「Treat Grok @Bot like a really smart employee」），数百万观看，22,000+ 收藏。来源：https://mykreatool.com/en/news/grok-bot-document-automation-guide（搜索索引）。
  - pstack 本身：v0.15.50（2026-12-01）共 59 个 skills，`/poteto-mode` 路由，2026 年 5 月加入 Cursor 公开插件集。来源：https://developer.tenten.co/pstack-skills-field-guide ；https://paper.kim/en/posts/ai/2026-11-25-pstack/（搜索索引）。
- **加密/Web3 关联：Tan 本人未发现任何关联。存在一个同名迷因币，几乎可以肯定与她无关。**
  - 一个名为 "Lauren Tan (POTETO)" 的 Solana 代币于 2026-10-18 在 Pump.fun 上线：流动性 $3.1K，24h 成交量 $710，7 笔交易，价格 $0.000003947，链上健康度 37/100，评级 F，标记为「流动性微乎其微，跑路风险高」，通过 discord.gg/uxento 发行。来源：https://dexonomics.io/solana/poteto/8E1TGKZU2fXsPNNhPTAtgnenG8Qaohz6NNhMoEAPy1g9（2026-12-06 读取，抓取于 2026-10-26）；https://solscan.io/token/y9WTk1LAgBhayVtFvag1rdkrZ1R6tZHzKvLB9hGpump（搜索索引）。
  - 没有任何来源把 Tan 与该代币、任何加密项目或 Web3 工作联系起来；该币比 12 月的提示词早约 6 周出现，看起来就是一个普通的名人-name 迷因币。不要把它说成她的币，也不要当作她参与加密的证据。也未发现加密社区放大*这次*提示词（见 §2）。

### 2. 它在 X 上是怎么传播的？放大者、时间线、自然传播 vs 协调传播、互动诱饵 / 加密炒作痕迹

- **原帖。** 发布于 2026-12-03，美东时间下午 3:52（据 Grok Bot 文摘；任务书标注为 12 月 4 日，与 UTC/亚洲时区一致——一张 Threads 截图显示为 12 月 4 日凌晨 5:01）。URL（任务提供，无法实时打开）：https://x.com/poteto/status/2128595523787431957 。全文经镜像 https://teapawt.org/poteto 核实（2026-12-06 读取，索引），并被 https://aipress.im/en/article/grok-bot-agent-text-audit-prompt-cb1890aff76e 摘要（发表于 2026-12-03T21:01:34Z）。
- **早期传播很快、收藏很多，这符合一条真正好用的复制粘贴提示词。** Grok Bot 文摘（https://panke.app/grokbot/digest/2026-12-04/，2026-12-06 读取）记录发布后约 2 小时内「约 4,250 次收藏」。一条 Threads 转发声称「超过 100 万次观看」（https://www.threads.com/@windwings92/post/DgjNAlFG-IN，搜索索引，二手截图）。
- **已识别的放大者（全是开发工具 / Grok Bot / 多语言开发者账号，不是加密账号）：**
  - @LawrenceW_Zen——2026-12-04 放大，附带 token/速度数字（任务提供 URL https://x.com/lawrencew_zen/status/2128916926936256717；2026-12-06 已用 x-read 核实原帖及其 18 轮盲测截图，但数字仍无独立复现——见 §3）。Lawrence 是一位中文 AI/agent 博主（更早：2026-10-08 关于 Grok Bot 云电脑 + Tailscale + Orca ADE Claude Code 的帖子；2026-02 月一篇唱衰 OpenClaw 的帖子）。未找到雇主/简介。来源：https://uknowhow.ai/use-cases/grokbot-lawrencew-zen-11606776/ ；https://github.com/geledek/openclaw-cookbook/blob/HEAD/comparisons/who-doesnt-need-openclaw.md（搜索索引）。
  - Threads 截图转发于 12 月 4–5 日，多为小账号（中文、印尼语、韩语）：@windwings92、@godzillaton（370 赞）、@sharkhan0214、@jamm_min。来源：搜索索引，threads.com 帖子链接见文末来源。
  - Cursor当天就把它做成了一个已上线的 skill：cursor/plugins 里的 `/no-prose`，评估于 2026-12-04（https://ruleskill.com/skills/cursor/no-prose）。
  -策展/聚合方：https://www.goodprompts.bot/（12 月 4 日收录）、https://www.bounds.dev/issues/issue-01/（「The Harness Era」，梳理 poteto 的 11–12 月脉络）、https://aipress.im/en/article/grok-bot-agent-text-audit-prompt-cb1890aff76e 、https://aitop.news/all?category=tip 。
  - 一位 Threads 用户（@godzillaton）贴出了自己的字节体积结果：DESIGN.md −74.6%（27.5 KB → 7.0 KB），PROJECT-STATE.md −56.6%，AGENTS.md −38.2%，核心文档合计 39.8 KB → 13.4 KB——这是文件体积缩减，*不是* token/速度收益，也不是 Lawrence。来源：https://www.threads.com/@godzillaton/post/DghD-UlkRH3（搜索索引）。
- **自然 vs 协调：未发现协调证据；从可获取的数据出发，两种都无法证明。** 模式是——一位靠数月病毒式帖子积累了大量粉丝的可信作者，帖子一发就被大量收藏（收藏是「稍后再看」信号，比点赞更难廉价造假），当天就被 Cursor 产品化，多语言小开发者账号转发截图——这与在 coding-agent 社区内自然传播一致。我没有发现机器人式放大、加密账号集群、付费推广声明，原帖本身也没有互动诱饵机制（没有「回复 X 获取 Y」、没有关注门槛、没有代币带货；提示词全文就在帖子里）。Caveat：X 本身无法访问（403 / 策略拦截），所以我无法查看转发/点赞分布、账号注册日期或回复模式——仅凭公开索引证据无法排除协调放大。
- **Elon Musk 没有放大这条提示词。** Panke 的文摘说得很明确：那个时间窗口里 Musk 唯一的 Grok Bot 动作是转发 Ben Lang 的「读指南」技巧帖。他*确实*转发过她 11 月 28 日那篇「delusional prompts」帖子和她更早的 Grok Bot 指南——不要混淆。

### 3. 声称的数字能核实吗？输入 41%、输出 39%、快 1.63 倍

**没有独立核实。这些数字是劳伦斯单人自报的 18 轮盲测结果——方法与截图已公开，但没有独立复现，原始数据未公开。**

- **声称内容（任务提供）：** 用了这条提示词后，Lawrence 的 Antigravity「起飞了」：输入 token 少 41%、输出 token 少 39%、完成快 1.63 倍（耗时减少 39%）。注意内部算术是一致的（1/1.63 ≈ 0.61，即约减少 39% 的时间）——一致不等于证据。
- **2026-12-06 核证（x-read 直接查看劳伦斯原帖）：** 原帖附有一张 18 轮盲测结果截图，方法与截图均已公开（下图）。截图数字原样如下：
  - 每次对话自动注入体积 24,291 B → 2,690 B（-88.9%）
  - 真实开发任务中位输入 Token 247 万 → 146 万（省 41%，桌面端任务省 68%）
  - 真实开发任务中位耗时 317.9 秒 → 194.5 秒（快 39%，桌面端任务快 1.8 倍）
  - 100 分盲测综合得分 95.25（T2 94.5）→ 93.50（T2 96.0，3/3 满分探针），未显著掉分（旧版仅高 1.75 分，未过 +2 分门槛；桌面端反而更差）
  - 81 份仓库文档仅 2 份被 AI 打开过，砍掉 730 KB
  - 截图另有 4 点实在好处：省 Token 提速度；硬拦截替代软提醒；根治文档说谎误导 AI；锁死防反弹（check-hygiene.mjs 卡死 4 KB 自动注入预算与断链检查）

  <figure class="investigation-figure">
    <img src="/investigations/poteto-prompt-lawrence-blind-test.jpg" alt="劳伦斯原帖附图：18 轮盲测结果" />
    <figcaption>劳伦斯原帖附图：18 轮盲测结果</figcaption>
  </figure>

  其中「输出省 39%」在截图里没有对应行；截图里的 39% 是耗时缩减（快 39%），与「快 1.63 倍」的说法在算术上一致（1/1.63 ≈ 0.61）。
- **仍然无法独立核实的部分：** 没有独立复现，原始数据 audit_final_report.md 未公开链接。X 站内仍无法直接打开（网页端 HTTP 403；文本抓取被策略拦截），本次对原帖的核证经由 x-read 完成。精确短语搜索（「41% fewer」+ Antigravity/poteto、「1.63x」+ Antigravity、「39% fewer output tokens」+ agent）对 Lawrence 返回**零**佐证命中。同样的数字只出现在不相关的工作中（NVIDIA 的 Kimi K3 通过上下文压缩 API 少用 41% 输入 token，arXiv:2611.34147；Anthropic 的 triage agent 用一行输出格式少 39% 输出 token；一篇预训练论文报告 1.63 倍加速）。这种巧合是个警告：这些数字看起来很泛、很容易混淆。
- **没有找到独立复现。** 找到的唯一另一份量化用户报告是 §2 提到的 Threads 字节体积缩减——不同指标、不同的人，没有 token/速度测量。Cursor 的 `/no-prose` skill 搬运了这套方法，但没有公布任何实测结果。没有任何基准、博客或仓库复现出这条提示词的 41%/39%/1.63×。
- **声称 vs 受控证据：**

  | 声称（Lawrence 自报，18 轮盲测） | 受控证据 |
  |---|---|
  | 输入 token 省 41%（247 万 → 146 万） | ETH AGENTS.md 研究：指令文件让推理成本平均 +20% 以上，成功率几乎不动（§5） |
  | 输出 token 省 39% | 截图无对应行；受控研究中没有「输出 token 因删 prose 大降」的证据，输出由任务、推理和轮数驱动 |
  | 快 1.63 倍（耗时 317.9 秒 → 194.5 秒，-39%） | 轨迹修剪文献可达 60.2% 时间减少，但修剪的是工具历史，不是指令文件（§5） |

- **合理性问题（基于所引研究的分析）：** 典型的 AGENTS.md 几 KB（约 1–4k token），而会话总量由工具输出和对话历史主导，达数万到数十万 token。单靠删除 prose，每轮机械节省的只有那一小部分。39% 的*输出* token 降幅尤其难以归因于更短的输入 prose——输出由任务、推理和轮数决定。要让 Lawrence 的数字成立，机制必须是行为性的（探索性轮次/重读大幅减少）或混杂的（不同任务、不同模型/设置、缓存效应，或极小 n 下的方差）。对照研究（§5 的 AGENTS.md 研究）发现删除/增加指令文件让成本移动约 +20%，而不是 −40%，成功率几乎不动——量级正好相反。

### 4. 方法本身新鲜吗？

**不新鲜——这是一次重新包装，但包得很好。每个组成部分都是既有做法；组合方式和包装是贡献所在。**

- **(a) 用 lint/类型/测试替代 prose 规则：标准软件工程，已有数十年历史。** 可执行规范 / living documentation / Specification by Example（Gojko Adzic）、BDD/Gherkin、「测试即规范」、用类型让非法状态不可表示——都早已有之。来源：https://ai-assisted-software-development.com/executable-specs/ ；https://prodmoh.com/blog/executable-specifications ；https://prickles.org/tenet/living-documentation/TS1（搜索索引）。Tan 自己几个月来一直在鼓吹这一点——她 2026 年 11 月演讲里的倒金字塔把代码库 → 静态分析 → 验证 → prose 排在最后，她的 pstack `/correct` skill 正是「把反复出现的纠正变成一条检查」。她还在 11 月 22 日转发了 Ray Fernando 几乎一模一样的 git-log-to-lint 提示词。来源：https://mindpattern.ai/e/lauren-tan ；https://ai.engineer/talks/O_zcc6Xl12g-all-code-is-slop-except-mine（搜索索引）。
- **(b) 上下文窗口修剪 / 提示词压缩：已有充分研究。** 实证提示词压缩工作（如 arXiv:2505.00019）发现，中等程度的压缩在长上下文里可能有帮助，但在短上下文里有害并会增加幻觉；「lost in the middle」/ context-rot 研究表明，又长又散的上下文会削弱检索；Anthropic 和 OpenAI 的指南都说从最少开始、只在观察到失败时再添加。来源：https://arxiv.org/pdf/2505.00019 ；https://agent-layer.dev/instruction-design/ ；https://engineering-atlas.hogivano.dev/l/ps/context-engineering/（搜索索引）。2026 年关于修剪*轨迹* context 的新论文报告了 40–63% 的 token 削减（见 §5）——但修剪的是工具历史，那个 token 占比远大于指令文件。
- **(c) 消融实验：标准 ML 方法论。** 去掉一个组件来测量它的贡献是教科书式做法；预先注册是标准实验实践。对一条病毒式提示词来说不寻常的是居然要求这样做：预先注册的修剪规则、每种条件 3 次独立重复、只在被测文本上有差异的干净 commit、转录泄漏审计、由独立裁判模型 + 探针测试进行的盲评。大多数「提示词技巧」根本不会要求任何测量。这种卫生习惯才是真正独特的元素——不是新想法，而是把一种新*纪律*用到了提示词民科上。
- **到底什么是新的：** (i) 把消融/预先注册/盲测专门用作*agent 指令文件*的常规仓库卫生步骤；(ii) 清晰的三分类（复述代码 / 可机械执行 / 不可约的判断）；(iii) 「删掉所有通不过修剪规则的内容」的默认值，反转了通常「多写点文档」的本能。哪一条都不是研究突破；合在一起构成了一份难忘的、可执行的清单。

### 5. 技术评估：机理上是否说得通、效果可能有多大、成本/风险、从业者反应

- **方向上是说得通的；效果量级可能偏小到中等，且高度依赖上下文。**
  - *支持方向的对照证据：* ETH Zurich + LogicStar，《Evaluating AGENTS.md: Are Repository-Level Context Files Helpful for Coding Agents?》（arXiv:2602.11988v3，2026-09-29 修订），摘要见 https://noteheld.com/guides/do-agents-md-files-help（2026-12-06 读取）：context 文件「一般不能提升任务成功率，同时让推理成本平均增加 20% 以上」。成功率差异不显著（SWE-bench Lite −0.5%，LLM 生成文件的 CTXbench −2%；开发者编写的文件 CTXbench +2.4%）；每任务步数增加 +2.45 到 +3.92；成本增加 20–23%。指令*确实*被遵循了（例如提到 `uv` 时使用率 1.6×/实例，不提时 <0.01）。薄弱环节是那些重复 agent 本可直接读到的文档的冗余概览。结论：只保留代码库本身没有说明的具体指令；用 hooks/权限来强制边界，而不是靠 prose。
  - *支持 context 修剪的证据（不同机制——修剪轨迹而非指令文件）：* Lodha et al. arXiv:2606.10209——把工具历史修剪到最近 5 次调用：任务完成率 71.0% → 79.0%，保留被驱逐历史摘要时 91.6%，token 少 62.7%，时间少 60.2%（n=50 任务，5 轮运行）；Xiao et al. arXiv:2509.23586（AgentDiet）——输入 −39.9 到 −59.7%，成本 −21.1 到 −35.9%，性能保持；Kang et al. arXiv:2510.00615——峰值 token −26 到 −54%，成功率反而提升。via https://www.everydaydatascience.com/article/agent-context-pruning-less-is-more（2026-12-06 读取）。这些表明，当被修剪的材料在 context 中占主导时，大幅省 token 是*可能的*——指令文件通常不占主导。
  - *现实预期：* 对于指令文件臃肿、重复、矛盾的仓库（那位 Threads 用户把文档从 39.8 KB 砍到 13.4 KB），预期每个会话能省几个百分点到十几个百分点的 token，外加更少的浪费轮次；对于 AGENTS.md 本身又短又精的仓库，预期约等于零，如果删掉的是判断性内容，甚至可能更差。单靠修剪指令文本达到 41%/39%/1.63× 的改善，没有任何已找到的对照研究支持。
- **成本/风险：**
  - *消融评估很贵。* 3 种条件 × 3 次重复 = 在 1–2 个真实任务上跑 9 次完整 agent，再加上 rubric/压力测试构造、转录审计和盲评——几小时的工作和真金白银的 token 花费，就为了决定是否保留几 KB 的文本。对大多数仓库来说，评估本身的成本比它可能省下的文本还高。（分析；提示词本身规定了这套工作量。）
  - *删掉编码了判断的文档可能有害。* ETH 研究自己的 caveat：它测量的是 patch 通过率，不是风格、安全性或危险命令规避；开发者编写的文件优于 LLM 生成的（p=0.038），即文件里的人的判断*确实*带有信号。已上线的 `/no-prose` skill 自己加了一条病毒式提示词强调不够的护栏：「Never delete an operational, runtime, or security rule based on a speculative sketch… Keep operational, risk, and policy guardrails until real enforcing code exists.」来源：https://ruleskill.com/skills/cursor/no-prose（搜索索引）。
  - *修剪规则武断且功效不足。* 在每种条件 n=3、1–2 个任务上，「除非较大集合的中位数比小集合高 ≥2 分才保留」基本没有统计功效；那个 n 下 2 分的中位数差异就是噪声。预先注册能防止事后合理化，但不能让小 n 的比较变可靠。（分析；提示词和任何来源都没有给出功效计算。）
  - *自动化风险是真实的，不是假设：* AIPress 报道，一位回复者开玩笑说消融提示词删掉了自己的 pstack 配置文件，害得他要从头再来。来源：https://aipress.im/en/article/grok-bot-agent-text-audit-prompt-cb1890aff76e（2026-12-06 读取）。
  - *skills/prose 也是给人看的。* AGENTS.md 会被新工程师、reviewer 和未来的维护者阅读，不只是 agent；为了 agent 的 token 而删掉它，可能推高人的上手成本。（分析；与 NoteHeld「briefing, not a performance lever」的框架一致。）
- **从业者反应：支持到褒贬参半，在已索引的报道中没有发现严肃怀疑——但也没有独立测量。**
  - 支持：bounds.dev（「prose 是最弱的强制机制」）、AITOP/AIPress 的报道称赞其实证严谨性、Cursor 当天就上线了 `/no-prose`、Matt Pocock 的 `/retro` 仪式，以及 @steipete/@sameenkarim 报告的类似削减（gh-stack −80% 且准确率提升）。来源：https://www.bounds.dev/issues/issue-01/ ；https://aitop.news/all?category=tip（搜索索引）。
  - 怀疑/限定：上面的 ETH AGENTS.md 研究——最直接相关的对照证据——说文件会被遵循、成本高、很少起决定作用，开发者编写的文件仍然略有帮助；NoteHeld 的结论是「在你自己的任务上测量……任何性能改进尝试都应在部署前严格评估」。没有找到任何从业者公开质疑 Tan 的方法，也没有人复现 Lawrence 的数字。

### 6. 炒作评估：概念炒作标记体检

| 标记 | 是否存在 | 证据 |
|---|---|---|
| 夸大 / 精确但未经核实的声称 | **有——来自 Lawrence，不是 Tan** | 41% / 39% / 1.63× 来自单人自报的 18 轮盲测；方法与截图已公开（2026-12-06 已用 x-read 核实原帖附图），但无独立复现、原始数据 audit_final_report.md 未公开链接，且「输出省 39%」在截图里没有对应行（§3）。Tan 本人帖子没有任何数字声称——她说的是「prove empirically」。 |
| 模糊的指标 | **部分** | Lawrence 的百分比没有分母（每个任务？整个会话？哪些任务？）；提示词自己的「2 分」门槛没有定义单位（什么 rubric 的分？）。 |
| 「秘密提示词」框架 | **没有（轻微）** | Tan 的框架是「这是一条你可以试试的提示词」——开放、可复制粘贴、无付费墙、无「回复解锁」。是*放大者*的框架（「起飞了」）提供了炒作感。 |
| 互动诱饵 | **原帖没有；生态里有** | 原帖没有回复门槛或关注门槛。但传播依赖收藏诱饵（「收藏备用」提示词）、Threads 截图转发和聚合文章——标准病毒式提示词机制，不一定不真诚。 |
| 加密社区放大 | **没有证据** | 没有发现任何加密账号放大这条提示词。唯一的加密产物是 10 月那个与她无关的同名迷因币（§1）。Grok Bot 文摘本身由一个与 $SPCX 代币沾边的账号（@spcxGOD / panke.app）发布，这种环境性的加密沾边值得注意，但它对提示词的报道是中性的，没有炒作。 |
| 权威光环 | **有** | 传播搭了 Tan 可信度的便车（SpaceXSI/Grok Bot、React Compiler、11k-PRs 演讲、Musk 转发她*其他*帖子）。读者把对她工程记录的信任转移到了别人提出的、未经检验的数字声称上。 |
| 把重新包装当作突破 | **报道里有** | 聚合方把它呈现为新方法（「那个非显而易见的操作……」，「大多数提示词调优帖都缺乏的实证严谨」），而各个组成部分都是数十年的既有实践（§4）。 |

## 结论 ——（C）确实有效果，但边际收益有限 + 炒作

**理由。** 这套方法的内核是合理的，并且得到了现有最好的对照证据的方向性支持（ETH AGENTS.md 研究：冗余 prose 成本约 20% 以上且很少有帮助；轨迹修剪文献：更少的 context 可能有帮助）。这条提示词的真正贡献是包装——把分类 + 用代码强制 + 预先注册的盲测消融打包成一份可用的清单，出自一位确实这么做的可信从业者，她的团队 demonstrably 就是这么工作的。这让它够得上 (C) 而不是 (B)：有实质内容，一个指令文件臃肿的团队很可能省下真实（但不大）的 token，并获得更可靠的强制执行。

够不上 (A)：方法没有任何新意（§4），让它爆火的头部数字是单人自报的盲测结果——方法与截图虽已公开，但无独立复现、原始数据未公开，且量级与对照文献不一致（§3、§5）。也够不上 (B)：「纯炒作」要求底层想法是错的或无用的，而它们不是——删掉重复的 prose、把规则编码成检查是好工程，消融纪律是对提示词民科的真正改进。

**每档的最强证据：**
- *支持 (A)：* Tan 的履历和团队成果（11,000 PR/月、0.5% 回滚率、六个月的代码库约束工作）；Cursor 当天就上线 `/no-prose`；context 修剪论文显示 40–60% token 削减伴随准确率提升。
- *反对 (A) / 支持 (B)：* 41%/39%/1.63× 零独立复现（单人自报，原始数据未公开）；ETH 研究发现指令文件让成功率只移动约 0–2 分（不显著）、成本 +20% 左右，而不是 −40%；方法的各个部分都是前置既有的。
- *支持 (B)：* 病毒式数字经不起独立检验；报道夸大了新颖性；n=3 上的「2 分」修剪规则是统计表演。
- *反对 (B) / 支持 (C)：* 方向是对的，且有独立支持；提示词明确要求测量而不是相信（「prove empirically what text actually earns its context window」）；作者本人没有提出任何数字声称。

## 无法核实 / 待决问题

- **Lawrence 的帖子内容与数字。** X 网页端无法直接访问（浏览器 HTTP 403；文本抓取被策略拦截）；2026-12-06 已用 x-read 直接核实原帖，确认其附有 18 轮盲测结果截图，方法与截图均已公开。但仍然没有独立复现，原始数据 audit_final_report.md 未公开链接；「输出省 39%」在截图里没有对应行。在看到独立复现或原始日志之前，应把 41%/1.63×（以及「输出省 39%」）视为未经独立核实的单人自报结果。
- **原帖的互动总量。** ＞1M 次观看来自一张 Threads 截图摘要，不是 X analytics；4,250 次收藏来自 Panke 文摘在发布后约 2 小时的记录。最终点赞/转发数未知。
- **自然 vs 协调传播。** 未发现协调证据，但 X 的转发图谱无法查看；仅凭公开索引数据无法排除机器人/协调成分。
- **是否有人按规定跑完了整套消融、结果如何。** 在任何已索引来源里都没有找到一份完成的 A/B/C Scorecard。那条 Threads 字节削减和 roast-my-agents-md（755 行文件有无时 25/26 断言一致）是部分的、未对照的类比。
- **Tan 的 PR 数量声称**（个人 3,000/月、团队 11,000/月、0.5% 回滚）是团队在演讲中自报的；未经独立核实（报道本身也提到了这一点）。
- **POTETO 迷因币的创建者** 以及是否蹭了 Tan 的名字：未知；未发现与 Tan 的任何关联。这里记录它只是为了防止混淆。

## 来源

- 原提示词（镜像，全文）：https://teapawt.org/poteto — 已核实（2026-12-06 索引读取；x.com 实时访问受阻）
- 原帖（任务提供链接，无法实时打开，经镜像核实行文）：https://x.com/poteto/status/2128595523787431957 — 未证实（实时），行文已核实（二手镜像）
- Lawrence 放大帖（任务提供链接）：https://x.com/lawrencew_zen/status/2128916926936256717 — 已核实帖子与 18 轮盲测截图（2026-12-06，x-read 直接核证）；数字未证实（单人自报，无独立复现，audit_final_report.md 未公开链接）
- AIPress 摘要 + caveat：https://aipress.im/en/article/grok-bot-agent-text-audit-prompt-cb1890aff76e — 已核实（2026-12-06 读取）
- Grok Bot 文摘，2026-12-04 周五（时间线、约 4,250 收藏、Musk 未放大）：https://panke.app/grokbot/digest/2026-12-04/ — 已核实（2026-12-06 读取）
- Lauren Tan 简介：https://ai.engineer/speakers/lauren-tan — 已核实（2026-12-06 读取）
- Lauren Tan 档案：https://www.teamday.ai/ai/people/lauren-tan — 二手转述（搜索索引）
- pstack 研究笔记（职业时间线，Cursor→SpaceXAI）：https://github.com/zenoctra/factory918/blob/HEAD/research/notes/3-pstack.md — 二手转述（搜索索引）
- AI Engineer 演讲 "All Code Is Slop (Except Mine)"：https://ai.engineer/talks/O_zcc6Xl12g-all-code-is-slop-except-mine ；摘要 https://podwise.ai/blog/agent-slop-codebase-constraints — 二手转述（搜索索引）
- 「Delusional prompts」帖子（24,500 赞）：https://ainotes.us/summary/your-prompts-should-feel-delusional ；https://techtwitter.io/?date=2026-11-30 — 二手转述（搜索索引）
- POTETO 迷因币：https://dexonomics.io/solana/poteto/8E1TGKZU2fXsPNNhPTAtgnenG8Qaohz6NNhMoEAPy1g9 — 已核实（2026-12-06 读取）；https://solscan.io/token/y9WTk1LAgBhayVtFvag1rdkrZ1R6tZHzKvLB9hGpump — 二手转述（搜索索引）
- Lawrence 背景：https://uknowhow.ai/use-cases/grokbot-lawrencew-zen-11606776/ ；https://github.com/geledek/openclaw-cookbook/blob/HEAD/comparisons/who-doesnt-need-openclaw.md — 二手转述（搜索索引）
- Threads 转发：https://www.threads.com/@windwings92/post/DgjNAlFG-IN ；https://www.threads.com/@godzillaton/post/DghD-UlkRH3 ；https://www.threads.com/@sharkhan0214/post/DghwuTTAgrt ；https://www.threads.com/@jamm_min/post/DghPRmsE0B4 — 二手转述（搜索索引，截图）
- Cursor /no-prose skill：https://ruleskill.com/skills/cursor/no-prose — 二手转述（搜索索引）
- Good Prompts 收录：https://www.goodprompts.bot/ — 二手转述（搜索索引）
- Bounds.dev 「The Harness Era」：https://www.bounds.dev/issues/issue-01/ — 已核实（2026-12-06 读取）
- ETH AGENTS.md 研究摘要：https://noteheld.com/guides/do-agents-md-files-help — 已核实（2026-12-06 读取；论文 arXiv:2602.11988v3）
- Context 修剪简报（Lodha/Xiao/Kang）：https://www.everydaydatascience.com/article/agent-context-pruning-less-is-more — 已核实（2026-12-06 读取）
- 提示词压缩研究：https://arxiv.org/pdf/2505.00019 — 二手转述（论文链接）
- NVIDIA context 论文（41% 那个数字是 Kimi/压缩，不是 Lawrence）：https://academy.dair.ai/papers/letting-models-manage-their-own-context-where-we-stand-2611.34147 — 二手转述（论文链接）
- 可执行规范既有实践：https://ai-assisted-software-development.com/executable-specs/ ；https://prodmoh.com/blog/executable-specifications ；https://prickles.org/tenet/living-documentation/TS1 — 二手转述（搜索索引）
- 指令设计 / 最少 context 指南：https://agent-layer.dev/instruction-design/ ；https://engineering-atlas.hogivano.dev/l/ps/context-engineering/ — 二手转述（搜索索引）
- pstack 实地指南：https://developer.tenten.co/pstack-skills-field-guide — 二手转述（搜索索引）
