---
title: "Gemini Web 代码审查实测：Chat 与 Tasks、思考档位 12 组全矩阵"
date: "2026-12-12"
type: "investigation"
verdict: "A"
verdictLabel: "Tasks 模式 100% 召回 0 假阳性；Chat 中档是性价比默认；高档长流易断应淘汰"
summary: "用三份跨语言真实代码审查包（Python / TypeScript / Rust，256–458 KB）对 Gemini Web 的 Chat 与 Tasks 两种模式、Chat 低/中/高三档思考做 12 组全矩阵实测：Tasks 模式深层缺陷召回 100%（20/20）、0 假阳性，平均 586.7 秒；Chat 中档召回 82.5%、0 假阳性、418.6 秒，是日常默认；Chat 低档只要 97.1 秒但召回仅 52.5% 且出现 1 条 HIGH 假阳性，只配做增量初筛；Chat 高档召回不升反降且一半样本 JSON 截断，应淘汰。"
---

# Gemini Web 代码审查模式与思考档位 12 组全矩阵实测报告

**测试时间：** 2026-12-12

**结论先行：审查深度要拉满，用 Tasks 模式；日常审查用 Chat 中档；低档只做增量初筛；高档淘汰。** 三份跨语言真实审查包、12 组正式样本实测下来：Tasks 模式把 20 条经源码核验的深层真值缺陷全部检出（100%），且 0 假阳性，代价是平均 586.7 秒；Chat 中档召回 82.5%、同样 0 假阳性，耗时少约三成；Chat 低档快是真快（97.1 秒），但召回只有 52.5%，还误报了 1 条 HIGH；Chat 高档思考最久（纯思考均值 469.6 秒），召回却只有 80.0%，4 次尝试里 2 次断流丢 JSON——多想的那些时间没有换来质量，只换来了断流风险。

<div class="bench-kpi-grid">
<div class="bench-kpi"><div class="bench-kpi-head"><span class="bench-kpi-title">Chat · Carbon 低</span><span class="bench-badge">R2 / 极速初筛</span></div><div class="bench-kpi-big">97.1s</div><div class="bench-kpi-sub">三文档平均总耗时（思考均值 13.6s）</div><div class="bench-kpi-metrics"><div class="bench-metric"><span>核心深层真值召回</span><b>52.5% (10.5/20)</b></div><div class="bench-metric"><span>假阳性（幻觉误报）</span><b>1 条 HIGH</b></div><div class="bench-metric"><span>首思考响应 TTFT</span><b>10.4 ~ 29.7s</b></div><div class="bench-metric"><span>单流直出成功率</span><b>3/4 (75%)</b></div></div></div>
<div class="bench-kpi"><div class="bench-kpi-head"><span class="bench-kpi-title">Chat · Carbon 中</span><span class="bench-badge">Standard R1 默认</span></div><div class="bench-kpi-big">418.6s</div><div class="bench-kpi-sub">三文档平均总耗时（思考均值 ~356s）</div><div class="bench-kpi-metrics"><div class="bench-metric"><span>核心深层真值召回</span><b>82.5% (16.5/20)</b></div><div class="bench-metric"><span>假阳性（幻觉误报）</span><b>0 条 (100% 精准)</b></div><div class="bench-metric"><span>首思考响应 TTFT</span><b>10.2 ~ 11.7s</b></div><div class="bench-metric"><span>完结率（含刷新回捞）</span><b>3/3 正式全收</b></div></div></div>
<div class="bench-kpi"><div class="bench-kpi-head"><span class="bench-kpi-title">Chat · Carbon 高</span><span class="bench-badge bench-badge--warn">淘汰（长流易断）</span></div><div class="bench-kpi-big">511.5s</div><div class="bench-kpi-sub">三文档平均总耗时（纯思考 469.6s）</div><div class="bench-kpi-metrics"><div class="bench-metric"><span>核心深层真值召回</span><b>80.0% (16/20*)</b></div><div class="bench-metric"><span>假阳性（幻觉误报）</span><b>0 条</b></div><div class="bench-metric"><span>首思考响应 TTFT</span><b>8.4 ~ 16.2s</b></div><div class="bench-metric"><span>JSON 完整收敛率</span><b>2/4 (50% 截断)</b></div></div></div>
<div class="bench-kpi"><div class="bench-kpi-head"><span class="bench-kpi-title">Tasks · Carbon</span><span class="bench-badge bench-badge--teal">Thorough R1 旗舰</span></div><div class="bench-kpi-big">586.7s</div><div class="bench-kpi-sub">三文档平均总耗时（40+ 步核验 ~542s）</div><div class="bench-kpi-metrics"><div class="bench-metric"><span>核心深层真值召回</span><b>100.0% (20/20)</b></div><div class="bench-metric"><span>假阳性（主动证伪）</span><b>0 条 (100% 精准)</b></div><div class="bench-metric"><span>首思考响应 TTFT</span><b>4.6 ~ 6.5s</b></div><div class="bench-metric"><span>完结率（含刷新回捞）</span><b>3/3 (100%)</b></div></div></div>
</div>

<div class="bench-two-col">
<div class="bench-panel"><h3>耗时拆解：内部思考 / 沙盒核验 vs 正文输出（三文档均值）</h3>
<div class="bench-bar-row"><span>Chat · Carbon 低</span><div class="bench-track"><div class="bench-seg bench-seg--think" style="width:3.9%"></div><div class="bench-seg bench-seg--output" style="width:12.6%"></div></div><b>1m 37s</b></div>
<div class="bench-bar-row"><span>Chat · Carbon 中</span><div class="bench-track"><div class="bench-seg bench-seg--think" style="width:59.8%"></div><div class="bench-seg bench-seg--output" style="width:11.5%"></div></div><b>6m 59s</b></div>
<div class="bench-bar-row"><span>Chat · Carbon 高</span><div class="bench-track"><div class="bench-seg bench-seg--danger" style="width:80.0%"></div><div class="bench-seg bench-seg--output" style="width:7.2%"></div></div><b>8m 31s</b></div>
<div class="bench-bar-row"><span>Tasks · Carbon</span><div class="bench-track"><div class="bench-seg bench-seg--verify" style="width:92.4%"></div><div class="bench-seg bench-seg--output" style="width:7.6%"></div></div><b>9m 47s</b></div>
<div class="bench-legend"><span><span class="bench-dot" style="background:#3b82f6"></span>Chat 内部思考</span><span><span class="bench-dot" style="background:#e11d48"></span>Chat 高档超长思考（断流高危区）</span><span><span class="bench-dot" style="background:#0d9488"></span>Tasks 多步工具/沙盒证伪</span><span><span class="bench-dot" style="background:#94a3b8"></span>正文与 JSON 输出</span></div></div>
<div class="bench-panel"><h3>核心深层真值缺陷召回率（按项目与语言栈）</h3>
<div class="bench-bar-row"><span>CHX-94 · Chat 低</span><div class="bench-track"><div class="bench-seg bench-seg--recall-low" style="width:71.4%"></div></div><b>71% (5/7)</b></div>
<div class="bench-bar-row"><span>CHX-94 · 中/高/Tasks</span><div class="bench-track"><div class="bench-seg bench-seg--recall" style="width:100%"></div></div><b>93% / 86% / 100%</b></div>
<div class="bench-bar-row"><span>CHX-88 · Chat 低</span><div class="bench-track"><div class="bench-seg bench-seg--recall-low" style="width:40%"></div></div><b>40% (2/5)</b></div>
<div class="bench-bar-row"><span>CHX-88 · 中/高/Tasks</span><div class="bench-track"><div class="bench-seg bench-seg--recall" style="width:100%"></div></div><b>80% / 100% / 100%</b></div>
<div class="bench-bar-row"><span>CHX-101 · Chat 低</span><div class="bench-track"><div class="bench-seg bench-seg--recall-low" style="width:43.8%"></div></div><b>44% (3.5/8)</b></div>
<div class="bench-bar-row"><span>CHX-101 · 中/高/Tasks</span><div class="bench-track"><div class="bench-seg bench-seg--recall" style="width:100%"></div></div><b>75% / 63%* / 100%</b></div>
<div class="bench-legend"><span><span class="bench-dot" style="background:#f59e0b"></span>Chat 低档召回</span><span><span class="bench-dot" style="background:#3b82f6"></span>中/高/Tasks 区间（条长按最高档）</span></div></div>
</div>


## 1. 四种配置总览

| 配置 | 平均总耗时 | 核心深层真值召回 | 假阳性 | 首思考响应 TTFT | 完结情况 | 定位 |
|---|---|---|---|---|---|---|
| Chat · Carbon 低 | 97.1s（思考均值 13.6s） | 52.5%（10.5/20） | 1 条 HIGH | 10.4 ~ 29.7s | 单流直出 3/4（75%） | R2 极速初筛 |
| Chat · Carbon 中 | 418.6s（思考均值 ~356s） | 82.5%（16.5/20） | 0 条 | 10.2 ~ 11.7s | 3/3 正式全收（含刷新回捞） | Standard R1 默认 |
| Chat · Carbon 高 | 511.5s（纯思考 469.6s） | 80.0%（16/20*） | 0 条 | 8.4 ~ 16.2s | JSON 完整收敛 2/4（50% 截断） | 淘汰（长流易断） |
| Tasks · Carbon | 586.7s（40+ 步核验 ~542s） | 100.0%（20/20） | 0 条（主动证伪） | 4.6 ~ 6.5s | 3/3（100%，含刷新回捞） | Thorough R1 旗舰 |

> 注：Chat 高档召回的星号是因为 CHX-101 一组正文截断、无 JSON，召回按残文计（见第 3 节）。

耗时结构上差异很说明问题：低档的时间几乎都花在输出正文上（思考 13.6s、输出 83.5s），中档思考占大头（~352s 对 ~67s），高档纯思考 469.6s 逼近 6~10 分钟的前台流超时墙，Tasks 则把 ~542s 花在服务端多步沙盒工具核验上、最后约 45s 落库生成报告。换句话说，Tasks 的慢是「慢在核验」，高档的慢是「慢在空想」，这正是两者召回差距的来源。

## 2. 按语言栈看召回

| 审查包 | Chat 低 | Chat 中 | Chat 高 | Tasks |
|---|---|---|---|---|
| CHX-94（Python · 256 KB） | 71%（5/7） | 93% | 86% | 100% |
| CHX-88（TypeScript Node SSE + React · 437 KB） | 40%（2/5） | 80% | 100% | 100% |
| CHX-101（Rust + JXA/DOM · 458 KB） | 44%（3.5/8） | 75% | 63%*（截断） | 100% |

低档在 Python 包上还勉强（71%），一到 TS 和 Rust 的深水区就掉到四成出头；中档三包都在 75% 以上；只有 Tasks 三包全满。

## 3. 12 组正式测试原始遥测总表

含断流重跑与刷新回捞记录。检出分布为 HIGH / MEDIUM / LOW 条数。

| 审查包 | 模式与档位 | TTFT | 思考/核验 | 总耗时 | 完成路径 / 稳定性 | 正文长度 | JSON | 检出 (H/M/L) | 真值召回 | 假阳性 |
|---|---|---|---|---|---|---|---|---|---|---|
| CHX-94 Python · 255.8 KB | Chat 低 | 10.37s | 7.26s | 66.56s | 一次直出完结 | 10,438 | 有效 | 6 (1/4/1) | 5.0/7 (71%) | 0 |
| CHX-94 | Chat 中 | 11.04s | 279.15s | 291.10s | 首试 102.2s 半句断流（未启用 reload）；复测直出完结 | 12,854 | 有效 | 7 (2/4/1) | 6.5/7 (93%) | 0 |
| CHX-94 | Chat 高 | 16.17s | 347.47s (38步) | 375.95s | 首试 401.2s 纯思考阶段断流零正文；复测直出完结 | 12,652 | 有效 | 6 (2/3/1) | 6.0/7 (86%) | 0 |
| CHX-94 | Tasks | 6.20s | 494.68s | 563.51s | 一次完成（命中僵尸 aria-busy JSON 回捞） | 15,371 | 有效 | 7 (2/4/1) | 7.0/7 (100%) | 0 |
| CHX-88 TS/SSE/React · 437.2 KB | Chat 低 | 29.65s | 20.75s | 136.10s | 首试 138.5s 断流；复测直出完结 | 11,376 | 有效 | 6 (1/3/2) | 2.0/5 (40%)* | 0 |
| CHX-88 | Chat 中 | 10.18s | ~365s+ (6步) | 473.73s | 前台流断连 → reload 单次刷新 100% 无损找回 | 10,243 | 有效（F2 枚举漂移） | 4 (1/3/0) | 4.0/5 (80%) | 0 |
| CHX-88 | Chat 高 | 12.18s | 465.53s (40步) | 516.42s | 直出完结 | 12,700 | 有效 | 6 (1/3/2) | 5.0/5 (100%) | 0 |
| CHX-88 | Tasks | 4.56s | ~530s+ | 599.02s | 前台流断连 → reload 单次刷新 100% 无损找回 | 10,429 | 有效 | 6 (1/3/2) | 5.0/5 (100%) | 0 |
| CHX-101 Rust + JXA · 457.9 KB | Chat 低 | 11.95s | 12.84s | 88.69s | 一次直出完结 | 13,167 | 有效 | 7 (3/3/1) | 3.5/8 (44%) | 1 (HIGH) |
| CHX-101 | Chat 中 | 11.69s | 425.05s | 491.03s | 一次直出完结（JSON 字符串内嵌标记词触发 rfind 边界） | 15,386 | 外层有效 | 8 (4/3/1) | 6.0/8 (75%) | 0 |
| CHX-101 | Chat 高 | 15.23s | 595.66s | 642.01s | 思考近 10 分钟后在正文第 5 条半句截断，服务端亦未落库 JSON | 6,733 | 缺失（截断） | 残文 5 条 | 5.0/8（无 JSON） | 0 |
| CHX-101 | Tasks | 6.52s | 589.27s (43步) | 597.55s | 一次直出完结（43 步工具核验 + 主动排除假阳性） | 16,719 | 外层有效 | 8 (6/2/0) | 8.0/8 (100%) | 0 |

## 4. 深水区真值缺陷逐条命中矩阵

全部经本地源码核验。这一节是整份报告含金量最高的部分：它说明的不是「谁分高」，而是「哪类缺陷只有哪种配置能抓到」。

### CHX-94（linear-idx，Python）

| 缺陷 | Chat 低 | Chat 中 | Chat 高 | Tasks |
|---|---|---|---|---|
| H1 `graphql_request` 放行非回环明文 `http://` + 默认重定向处理跨源转发 `Authorization` 头泄露 API Key | 完整命中 | 半命中（仅明文 HTTP） | 完整命中 | 完整命中 |
| H2 macOS `/tmp → private/tmp` 系统软链触发 `atomic_write_text` 软链检查，致标准示例 `doc get --out /tmp/plan.md` 100% 失败 | 漏检 | 命中 (F1 HIGH) | 命中 (F2 HIGH) | 命中 (F2 HIGH) |
| M1..M4 二阶段失败丢 slugId/url、HTTP 400 吞错误体、首行契约违背、列表静默截断 | 4/4 全中 | 4/4 全中 | 4/4 全中 | 4/4 全中 |
| L1 URL 子路由误提取为 `"edit"` | 漏检 | 命中 (F7) | 漏检 | 命中 (F7) |

### CHX-88（runs-spa，TypeScript）

| 缺陷 | Chat 低 | Chat 中 | Chat 高 | Tasks |
|---|---|---|---|---|
| H1 活跃 SSE 连接无停机中断信号，阻塞 `server.close()` 满 8 秒触发强退 | 漏检 | 命中 (F1 HIGH) | 命中 (F1 HIGH) | 命中 (F1 HIGH) |
| M1+M2 重连忽略 `hello.version` 致状态永久陈旧、详情页缺离线降级轮询 | 0/2 全漏 | 2/2 全中 | 2/2 全中 | 2/2 全中 |
| M3+L1 积压任务饿死 RUNNING 且丢守卫、同毫秒变更标记漏推 | 2/2 全中 | 1/2（漏 L1） | 2/2 全中 | 2/2 全中 |
| 额外独立真值：前端路由正则拒大写（低档独占）/ CSP 死参数（Tasks 独占） | 命中路由正则 | — | — | 命中 CSP 死参 |

### CHX-101（chrome-drv，Rust + JXA）

| 缺陷 | Chat 低 | Chat 中 | Chat 高 | Tasks |
|---|---|---|---|---|
| H1+H4+H5 域名前缀欺骗注入、空编辑器假发送死等 1 小时、跨资料卡误拦与无 Sync 串窗 | 2.5/3（漏无 Sync） | 3/3 全中 | 3/3（后文断流） | 3/3 全中 |
| H2 向上爬 5 层父节点越界进入侧栏总容器误删用户置顶对话 + 折叠/懒加载未就绪静默假归档 | 漏检 | 半命中（漏越界误删） | 完整命中 (F3) | 完整命中 (F6) |
| H3+M1 僵尸 aria-busy 熔断误丢已产出 JSON、文件名前 10 字符查重致附件假阳性 | 0/2 全漏 | 2/2 全中 | 1/2（F6 前截断） | 2/2（+短超时死循环） |
| H6+H7 空对象 `getAttribute` 抛 TypeError 崩溃、`chrome_jxa.rs:265` 在 exit 0 时嗅探 stdout 误杀正常报告 | 0/2 漏检 | 0/2 漏检 | 截断未触及 | 2/2 全场独占检出 |
| 假阳性控制：误报 JXA `chrome.windows.byId(string)` 必抛 -1728（实测自动桥接字符串数值 ID） | 误报 1 条 HIGH (F2) | 0 误报 | 0 误报 | 第 7 步主动核验证伪 |

两个细节值得单说。一是 H6+H7 这类「要跑起来才知道」的缺陷，Chat 三档全军覆没，只有带沙盒工具核验的 Tasks 抓到了——这是工具型核验对纯推理的代差，不是思考时长能补的。二是假阳性那条：低档误报、中高档沉默、Tasks 主动花一步去核验并证伪。审查工具最怕的不是漏报而是误报 HIGH 让人白忙，Tasks 在这点上是唯一有「证伪」动作的。

## 5. 落地决策：adaptive-review 分级路由

实测结论直接落成了 adaptive-review 技能的自动路由（`gemini_mode: "auto"` + `gemini_thinking: "auto"`）：

- **thorough 档 R1** → 自动切 **Tasks + Carbon**（100% 召回 + 40 步主动证伪 0 假阳性）；
- **standard 档 R1** → 自动切 **Chat + Carbon（中）**（82.5% 召回 + 0 假阳性，省 Tasks 配额且提速 20%~48%）；
- **R2 增量清单核验**（及 `--force-web` 下的 quick）→ 自动切 **Chat + Carbon（低）**（1~2 分钟极速核验闭合情况）。

配套的工程不变量（都是实测踩出来的）：

1. **UI 切换顺序**：Tasks 模式下 Gemini Web 无「思考等级」二级菜单；准备新会话必须先切换「对话 / 任务」模式，再选模型与思考等级（仅 Chat 模式展开思考子菜单），末尾强制点击 `.cdk-overlay-backdrop` 清理遮罩，确保无悬空菜单挡住无障碍树中的「发送」按钮。
2. **长耗时流断连自动 reload 回捞**：超过 6 分钟的任务常遇前台流静默断开，但 Google 服务端后台已完成落库；轮询器在判定会话无输出停止前，对已获会话 slug 的会话自动执行一次刷新重采，可消除假超时（本实验 2 例实测成功，前提见第 6 节）。
3. **顺带修复两项解析与驱动边界**：`chrome_jxa.rs` 仅在进程非零退出时才判定 Apple Events JS 被禁用；`extract_review_json` 处理报告 JSON 字符串值内部引用字面量标记词时的外层标记定位。

## 6. 方法与局限

**测试环境**：macOS 本地 Google Chrome 158.0.8127.109，独立单标签后台窗口，`orca computer` 原生 AXPress 点击 + JXA DataTransfer 挂载 + `@adaptive-review` 技能芯片。样本为 Google Drive `OrcaSync/` 三份跨语言真实审查包：CHX-94（Python · 256 KB）、CHX-88（TypeScript Node SSE + React · 437 KB）、CHX-101（Rust + JXA/DOM · 458 KB）。

**控制变量**：共执行 15 次真实提交（12 组正式入表 + 3 次接入 reload 前的前台断流初试），在相同 Google 账号资料卡（Profile 2）独立单标签后台窗口串行执行，避免同账号并发排队干扰 TTFT 与总耗时。收敛情况：Chat 低直出 3/4；Chat 中 4 次尝试中接入 reload 后 2/2 收敛；Chat 高 4 次尝试中 2 次断流丢 JSON，收敛率 2/4 = 50%；Tasks 3/3 收敛。

**判定方式**：每条候选 Finding 均回到对应版本真实源码逐行核验，区分真阳性（CONFIRMED）与假阳性（REFUTED）。测试产生的网页临时会话均已在评测结束后清理。

**局限（读这份报告时要注意）**：

- **样本量小**：每种配置只有 3 个样本（每包 1 次），召回率的个位数百分点差异不具备统计显著性；能下的结论是量级性的（Tasks 满召回、低档深水区腰斩、高档断流），不是精确排名。
- **reload 回捞只验证了 2 例**（CHX-88 的 Chat 中与 Tasks），且生效前提是浏览器前台流断开但服务端后台已落库；若服务端自身中止生成，刷新后仍无完整标记则应正常判败，不承诺普遍无损。
- **低档耗时是上界参考**：66.6s~136.1s 测自 R1 全量包，未直接测量 R2 增量包的闭合率；实际 R2 仍配合本地独立对抗 Verifier 兜底。
- **单账号单环境**：全部测试在同一 Google 账号、同一台机器、同一天完成，配额状态、服务端负载、模型版本漂移都可能影响复现；报告中的模型档位名称（Carbon 低/中/高、Tasks）以测试当天的 Gemini Web 界面为准。
- **真值集是事后构建的**：20 条深层真值缺陷来自各模式检出结果与源码核验的并集，未被任何模式检出的缺陷不在分母里，所以 100% 召回的含义是「已知真值全检出」，不等于「代码里没有别的缺陷」。

## 7. 一句话总结

Gemini Web 做代码审查，模式选择比思考档位重要得多：Tasks 的沙盒核验带来了 Chat 任何档位都补不上的召回与证伪能力；Chat 内部中档是甜点位，低档只配初筛，高档是纯亏——思考更久、召回更低、还更容易断流。
