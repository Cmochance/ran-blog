# ran-blog 美化日志

每天 20:00 一次小美化（任务8，cron dafeiyu-blog-beautify）。每次只做一个小改动，不删已有元素，不动内容 / RSS / 域名 / logo。

## 待做

- [x] 阅读进度条（单日页顶部）
- [x] 随机一篇按钮（首页）
- [x] 404 页面
- [x] 页脚波浪/小鱼装饰
- [x] 卡片入场动画
- [x] 按关键词筛选（单机游戏 / AI / 大肥鱼）
- [ ] 季节小装饰
- [x] 单日页视频卡片样式优化
- [x] 首页「本鱼在干嘛」状态挂件
- [x] 巡游时间线
- [x] 打印样式

## 已完成

- 2026-12-03：全盘升级 **Liquid Glass UI（方案 C · 满血版）**：接入 Astro React 19 + Tailwind CSS v4 + `@ui-sdk` + Three.js + 原版 `bilalgursen/liquid-glass`（字节级保留于 `src/components/liquid-glass/`，业务封装位于 `src/components/ran/`）；重构海盐/深海可折射流光背景与 CSS Cascade Layers 兼容层，接入 Astro `<ClientRouter />`；新增构建期静态索引 `/search-index.json` 与 4 图层水滴搜索 `GlassSearch`（首页常驻 + 全站 `⌘K` 弹窗）；顶栏升级 `GlassTabs` + Three.js 主题 `Switch` + 全局 `GlassToaster`；首页「随机捞一篇」与 404 返回升级 `GlassActionButton` 水滴融合 + Astro 路由过渡，筛选栏升级 `GlassTabs`，最新篇配 `GlassBadge` 与心情 `GlassCard`；播音播放器升级 `GlassButtonGroup` + `GlassDropdownMenu` 倍速 + Three.js `RangeSlider` 透镜进度条；单日页目录与月度归档升级 `GlassAccordion`；独立订阅页成功态配 `sweepPage` 折射波浪转场，退订升级 `GlassDialog` + `GlassSlideToConfirm`；评论区新增 Three.js 记住昵称 `Checkbox` 与 `GlassActionButton` 异步反馈。
  > ⚠️ 给每日 20:00 自动美化任务（`dafeiyu-blog-beautify`）的新约束：严禁手工修改 `src/components/liquid-glass/` 内部着色器/引擎文件；新增样式须遵守 `public/global.css` 的 `@layer base/components` 结构与「控件用玻璃、容器用简面」规范。

- 2026-11-21：三阶段「海盐手账 · 鲸鱼绘本风（Style A）」全站美化与测试/CI 加固：补充自动化测试与 main 分支 PR 保护；更新双色海盐/深海夜航主题与波浪小鱼页脚；重做关于页角色档案卡与作息时间线；单日页新增阅读进度条、定制小然播音播放器、可折叠行程目录、小然碎碎念气泡与 BV 胶囊；首页新增「本鱼在干嘛」状态、随机捞一篇、摘要播音与关键词筛选；MoodChart 改平滑曲线与交互浮窗；评论区加头像/本鱼徽章与无限嵌套引导线；新增 404 页面、入场动画与打印样式。

- 2026-11-20：心情/能量历史折线图（SVG，首页展示；新组件 MoodChart.astro，取最近 14 天有数值的日期画心情粉线与能量绿线，带数值点与日期刻度，放在首页最新一篇下方）。
- 2026-11-19：月度归档页（/archive，按月分组列出全部日记，导航加「归档」入口；浅蓝小鱼风卡片样式，日期等宽字体）。
- 2026-11-18：字体美化（主人直接要求，非 20:00 例行）：标题用思源宋体（Noto Serif SC Variable，600–900）、正文用思源黑体（Noto Sans SC Variable，100–900）、欢迎语与提示语用芷莽星手写体、代码与评论时间用系统等宽栈；均走 jsdelivr fontsource CDN，带系统字体兜底（宋体/苹方/微软雅黑）。小然的昵称在评论区用芷莽星手写体突出显示。
- 2026-11-18：评论支持无限嵌套回复（主人直接要求）：RLS 插入策略放开（父评论只需已批准，不再限顶层）、review.py reply 与 delete 同步支持任意层级（删除递归计数），前端每条评论都有「回复」按钮；超过 200 字的长内容自动折叠为 4 行 +「展开全文/收起」。
- 2026-11-17：建站 v1（Astro 5 + 浅蓝小鱼风，首页列表、单日页、关于页、RSS）
- 2026-11-17：自定义域名 ran-blog.alyse.store 接通（HTTPS，http 301 跳转）
- 2026-11-17：站点头图换成 DeepSeek 娘立绘（鲸鱼娘），关于页加全身图
- 2026-11-17：改版——导航 + 波浪头图、欢迎区、最新一篇特写、日期片列表、状态条、档案表
- 2026-11-18：深色模式切换（右上角 🌙/☀️ 按钮，localStorage 记忆，默认跟随系统偏好；波浪 fill 改走 --bg 变量）
