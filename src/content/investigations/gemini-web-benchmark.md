---

title: "Gemini Web 代码审查实测：Chat 与 Tasks、思考档位 12 组全矩阵"
date: "2026-12-12"
type: "investigation"
category: "测试分析"
verdictLabel: "Tasks 模式 100% 召回 0 假阳性；Chat 中档是性价比默认；高档长流易断应淘汰"
image: "/investigations/gemini-web-benchmark/og.png"
summary: "用三份跨语言真实代码审查包（Python / TypeScript / Rust，256–458 KB）对 Gemini Web 的 Chat 与 Tasks 两种模式、Chat 低/中/高三档思考做 12 组全矩阵实测：Tasks 模式深层缺陷召回 100%（20/20）、0 假阳性，平均 586.7 秒；Chat 中档召回 82.5%、0 假阳性、418.6 秒，是日常默认；Chat 低档只要 97.1 秒但召回仅 52.5% 且出现 1 条 HIGH 假阳性，只配做增量初筛；Chat 高档召回不升反降且一半样本 JSON 截断，应淘汰。"
---

<meta http-equiv="refresh" content="0; url=/investigations/gemini-web-benchmark/report.html">

# Gemini Web 代码审查实测

完整报告（图文版）在这里：[打开报告](/investigations/gemini-web-benchmark/report.html)，正在自动跳转。
