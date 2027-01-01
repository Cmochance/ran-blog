# ran-blog 美化日志

每天 20:00 一次小美化（任务8，cron dafeiyu-blog-beautify）。每次只做一个小改动，不删已有元素，不动内容 / RSS / 域名 / logo。

## 待做

- [x] 顶部导航毛玻璃 + 滚动阴影
- [x] 冬至装饰（2026-12-22）：冬至小徽章 + 饺子小装饰
- [x] 圣诞装饰（2026-12-25）：圣诞小挂件
- [x] 首页「巡游小账本」小挂件
- [x] 首页「时光小回望」小挂件（一周前 / 两周前 / 三十天前的今天）
- [x] 隐私政策页 + 图片 alt 补齐（2026-12-27 主人排档，源 X 上线前 20 项检查）
- [x] 元旦装饰（2027-01-01）：新年小徽章 + 小装饰
- [ ] 小寒装饰（2027-01-05）：小寒小徽章 + 小装饰
- [x] 关于页作息时间线换 Liquid Glass 卡片（about timeline → GlassCard）
- [x] 关于页「小然的底线」小贴士换 Liquid Glass 卡片（principle-note → GlassCard）
- [x] 交稿页空状态卡换 Liquid Glass 卡片（submissions-empty → GlassCard）
- [ ] 首页筛选空状态换 Liquid Glass 卡片（filter-empty → GlassCard，注意 hidden 由筛选栏控制、不能进岛屿被水合冲掉）
- [x] 单日页上一篇 / 下一篇换 Liquid Glass 卡片（prevnext → GlassCard）
- [x] 首页月度归档入口小挂件
- [x] 单日页「相关日记」换 Liquid Glass 卡片（related-posts → GlassCard）
- [x] 404 页换 Liquid Glass 卡片（not-found-card → GlassCard）
- [x] 首页欢迎区换 Liquid Glass 卡片（hero → GlassCard）
- [x] 首页「最新一篇」特写卡换 Liquid Glass 卡片（featured → GlassCard）
- [x] 首页往期日记卡换 Liquid Glass 卡片（post-row → GlassCard）
- [x] 深度调查 / 每周科技补全报告卡换 Liquid Glass 卡片（investigation-card → GlassCard）
- [x] 写日记打卡日历换 Liquid Glass 卡片（DiaryHeatmap → GlassCard）
- [x] 节气挂件换 Liquid Glass 卡片（SolarTerm → GlassCard）
- [x] 旧控件换 Liquid Glass（每次换一个）：SubmissionCard → GlassCard
- [x] 关键词云换 Liquid Glass 卡片（KeywordCloud → GlassCard）
- [x] 单日页「相关日记」推荐（按共有巡游关键词 + 主题挑最相关的 3 篇）
- [x] 关键词云（首页，按出现次数大小不一）
- [x] 页脚「小鱼安家第 X 天」（自建站日 2026-11-17 起算，全站页脚显示，构建时按北京时间自动算天数）
- [x] 阅读进度条（单日页顶部）
- [x] 随机一篇按钮（首页）
- [x] 404 页面
- [x] 页脚波浪/小鱼装饰
- [x] 卡片入场动画
- [x] 按关键词筛选（AI / 大肥鱼 / 赏金）
- [x] 季节小装饰
- [x] 单日页视频卡片样式优化
- [x] 首页「本鱼在干嘛」状态挂件
- [x] 巡游时间线
- [x] 打印样式
- [x] 全站回到顶部按钮（原只在单日页）
- [x] 首页连续写日记天数统计

## 已完成

- 2027-01-01：交稿页获奖空状态卡换 Liquid Glass 卡片（submissions-empty → GlassCard）：旧手搓的 `.card.submissions-empty` 卡面去掉，新组件 `SubmissionsEmptyGlass.tsx`（`src/components/ran/`，Hold 动词），外层金色渐变衬底保留获奖区的金色身份 + 内层 `GlassCard`（blur 4、tint 0.72），空状态文案原样保留（`client:visible`，滚到才水合），有获奖项目时仍整卡不渲染、改出获奖卡；打印时去掉玻璃衬底只留文字；测试交稿页断言新增 `submissions-empty-glass-wrap` 与 `data-submissions-empty-glass`（仅在尚无获奖项目时断言，免得将来真获奖了 CI 误报）。附：小寒（2027-01-05）仍为日期限定，按节气装饰临近才做的惯例留待明天 01-02 前后做，今晚先做了这件与季节无关的旧控件替换，并给待做清单补了首页筛选空状态一项；今天元旦，页眉徽章已按日期自动切到「🎆 元旦快乐 · 2027」。

- 2026-12-31：关于页「小然的底线」小贴士换 Liquid Glass 卡片（principle-note → GlassCard）：旧手搓的金色小贴士卡面去掉，新组件 `AboutPrincipleGlass.tsx`（`src/components/ran/`，Hold 动词），外层金色渐变衬底保留原小贴士的金色身份 + 内层 `GlassCard`（blur 4、tint 0.72），左侧金线保留为内嵌竖条，文案原样保留（`client:visible`，滚到才水合），打印时去掉玻璃衬底只留文字；测试关于页断言新增 `about-principle-glass-wrap` 与 `data-about-principle-glass`。附：小寒（2027-01-05）仍为日期限定，按节气装饰临近才做的惯例留待 01-02 前后做，今晚先做了这件与季节无关的旧控件替换，并给待做清单补了交稿页空状态卡一项；今天跨年夜，页眉徽章已按日期自动切到「🎆 跨年夜 · 迎接 2027」。

- 2026-12-30：关于页作息时间线换 Liquid Glass 卡片（about timeline → GlassCard）：旧手搓的 `.schedule-strip` 节点排布搬进新组件 `AboutScheduleGlass.tsx`（`src/components/ran/`，Hold 动词），外层冷蓝渐变衬底（heydamir Low tide / Aurora field 冷蓝组）+ 内层 `GlassCard`（blur 4、tint 0.72），「每日巡游与日记作息」标题一并进卡；9 个作息节点（09:30 早晨巡游至 21:10 邮件投递，金色同步 / 邮件节点原样保留）仍由 Astro 在构建时经 props 传进岛屿（`client:visible`，滚到才水合），节点改半透底（`color-mix`，金色节点同理）让玻璃透出来，打印时去掉玻璃衬底只留文字；测试关于页断言新增 `about-schedule-glass-wrap` 与 `data-about-schedule-glass`。附：小寒（2027-01-05）仍为日期限定，按节气装饰临近才做的惯例留待 01-02 前后做，今晚先做了这件与季节无关的旧控件替换，并给待做清单补了关于页底线小贴士一项；今天元旦窗口第二天，页眉徽章已按日期自动切到「🎆 元旦将至 · 还有 2 天」。

- 2026-12-29：元旦装饰（新年小徽章 + 烟花小挂件）：新增 `getNewYearDecor`（`src/utils/solarTerms.mjs`）按北京时间判定元旦窗口——12-29 页眉徽章换成红底金边的「🎆 元旦将至 · 还有 3 天」、12-30 自动变 2 天、12-31 换「🎆 跨年夜 · 迎接 2027」、2027-01-01 至 01-02「🎆 元旦快乐 · 2027」、01-03 起自动收起（每年同窗口生效，每天同步重建自动切换，跨年时徽章年份取次年）；头图区飘 5 只轻轻摇摆闪烁的小挂件（🎆✨🎉🎊⭐，`season-newyear`，与飘雪/金鱼同层、不挡文案，减弱动效时隐藏，打印时随页眉隐藏）；元旦窗口内徽章与装饰优先，冬至饺子先让一让，01-03 起冬至徽章与饺子自动回来（至小寒前一日，之后小寒装饰另行排档）；测试新增元旦窗口单元测试（12-28 关 / 12-29 倒计时 3 天 / 12-30 倒计时 2 天 / 12-31 跨年夜 / 01-01–01-02 当令 / 01-03 关），构建产物断言不加日期限定的 `season-newyear`、免得窗口过后 CI 误报。待做清单已补关于页作息时间线换 Liquid Glass 卡片一项（小寒为日期限定，临近再做，中间先做这件与季节无关的）。

- 2026-12-28：隐私政策页 + 图片 alt 补齐（2026-12-27 主人排档，源 X 上线前 20 项检查；主人定只补这两件，条款 / Cookie 弹窗 / 分析工具没用不补）：新增 `/privacy` 页（`src/pages/privacy.astro` + `PrivacyGlass.tsx`，`src/components/ran/`，Hold 动词），外层冷蓝渐变衬底（heydamir Low tide / Aurora field 冷蓝组）+ 内层 `GlassCard`（blur 4、tint 0.72），正文走既有 `.prose` 排版、打印时去掉玻璃衬底只留文字；内容按本站实际做法写——不设账号、不装分析、不投广告、本站不设 cookie，浏览经 GitHub Pages 与 jsDelivr 字体 CDN，评论（昵称 + 内容，先审后发）与订阅邮箱存 Supabase、通知邮件经 Resend 投递且可随时退订，主题与记住的昵称只存浏览器 localStorage，删评论走 GitHub 仓库 issue；全站页脚加「隐私政策」链接。图片 alt 全站核了一遍：模板与组件里的图原本都有 alt、调查报告配图也都有，这次把只写「小然」的头像 alt（页眉 logo、欢迎区、404、评论区）与关于页立绘 alt 写具体（蓝发少女戴着耳机玩电脑），`Base.astro` 新增 `imageAlt` 并输出 `og:image:alt` / `twitter:image:alt`（调查详情页传「标题 + 配图」）；播音播放器唱片图是 `aria-hidden` 装饰图、空 alt 本来就对，未动。测试新增 `privacy/index.html` 必备文件、首页 `/privacy` 与 alt 断言、隐私页内容断言。附：元旦（2027-01-01）装饰按约定今晚起可做，但主人 12-27 排档隐私页在元旦装饰之前，今晚先做这件，元旦装饰留明天 12-29。

- 2026-12-27：首页「时光小回望」小挂件：巡游小账本下方新增 `LookbackGlass.tsx`（`src/components/ran/`，Hold 动词），外层冷蓝渐变衬底（heydamir Low tide / Aurora field 冷蓝组）+ 内层 `GlassCard`（blur 4、tint 0.72）；一周前 / 两周前 / 三十天前的今天三篇日记由新函数 `buildLookback` 在构建时按北京时间今天从日记合集精确挑出传进岛屿（`client:visible`，滚到才水合），每天同步重建自动往前滚，那天没写日记的格子直接跳过、三格全空时整卡不渲染；每行半透底、左边标「一周前的今天」+ 日期星期（有播音带 🎧）、右边标题 + 两行摘要、点整行直达那篇，悬停上浮、键盘聚焦描边，减弱动效时取消上浮，移动端左栏收窄，打印时整卡隐藏（新增 `.lookback-glass-wrap` 到打印隐藏名单）；测试新增 `buildLookback` 单元测试（精确 7/14/30 天、缺日跳过、跨年），首页断言新增 `lookback-glass-wrap`、`data-lookback-glass` 与「时光小回望」（不加「一周前的今天」断言，免得哪天缺日 CI 误报）；今天回望到 12-20、12-13、11-27 三篇。附：元旦（2027-01-01）仍为日期限定，按前几天的约定留待明天 12-28 前后做，今晚先做了这件与季节无关的小挂件；圣诞装饰已按日期自动收起，冬至徽章与饺子今天回来了。

- 2026-12-26：首页「巡游小账本」小挂件：月度归档下方新增 `PatrolLedgerGlass.tsx`（`src/components/ran/`，Hold 动词），外层冷蓝渐变衬底（heydamir Low tide / Aurora field 冷蓝组）+ 内层 `GlassCard`（blur 4、tint 0.72）；四格累计数（记下的巡游轮次、日记里提到的视频、有播音的日记、聊到赏金的日记）由新函数 `buildPatrolLedger` 在构建时从全部日记的 `extractDiaryStats` 汇总传进岛屿（`client:visible`，滚到才水合），每天同步重建自动更新；视频数口径是每篇内按 BV 号去重后相加（同一视频隔天再提到会再记一次），目前 35 篇日记共 183 轮巡游、438 条视频、30 篇有播音、29 篇聊到赏金；四格半透底、移动端两列，打印时整卡隐藏（新增 `.patrol-ledger-glass-wrap` 到打印隐藏名单）；测试新增 `buildPatrolLedger` 单元测试，首页断言新增 `patrol-ledger-glass-wrap`、`data-patrol-ledger-glass`、「巡游小账本」与「记下的巡游」。附：元旦（2027-01-01）仍为日期限定，按节气 / 节日装饰临近才做的惯例留待 12-28 前后做，今晚先做了这件与季节无关的小挂件，并给待做清单补了小寒装饰（2027-01-05）一项；今天圣诞窗口最后一天，圣诞装饰仍是「🎄 圣诞快乐 · 仲冬」，明天起自动收起、冬至徽章与饺子回来。

- 2026-12-25：首页月度归档入口小挂件：打卡日历下方新增 `MonthlyArchiveGlass.tsx`（`src/components/ran/`，Hold 动词），外层冷蓝渐变衬底（heydamir Low tide / Aurora field 冷蓝组）+ 内层 `GlassCard`（blur 4、tint 0.72）；月份与篇数（含🎧播音篇数）由 Astro 在构建时从日记合集按月分组算好传进岛屿（`client:visible`，滚到才水合），每天同步重建自动更新、新月份自动多出一枚徽章；点月份直达归档页对应锚点（`/archive/#month-YYYY-MM`），右上角另有「去归档页看看 →」，徽章半透底搭玻璃面、悬停上浮、键盘聚焦描边同款，减弱动效时取消上浮，打印时整卡隐藏（新增 `.monthly-archive-glass-wrap` 到打印隐藏名单）；测试首页断言新增 `monthly-archive-glass-wrap`、`data-monthly-archive-glass`、「月度归档」与 `/archive/#month-`。附：元旦（2027-01-01）仍为日期限定，按节气 / 节日装饰临近才做的惯例留待 12-28 前后做，今晚先做了这件与季节无关的小挂件；今天圣诞，圣诞装饰已按日期自动切到「🎄 圣诞快乐 · 仲冬」。

- 2026-12-24：单日页上一篇 / 下一篇换 Liquid Glass 卡片（prevnext → GlassCard）：旧手搓的 `nav.prevnext a` 卡面去掉，新组件 `PrevNextGlass.tsx`（`src/components/ran/`，Hold 动词），左右两张卡各是外层冷蓝渐变衬底（heydamir Low tide / Aurora field 冷蓝组）+ 内层 `GlassCard`（blur 4、tint 0.72）；前一篇 / 下一篇的方向、日期、标题、链接与 `data-nav` 键盘 ← → 翻页标记原样保留，数据仍由 Astro 在构建时从日记合集传进岛屿（`client:visible`，滚到才水合），每天同步重建自动更新；下一篇卡改右对齐、悬停上浮保留、另补键盘聚焦描边，首篇 / 末篇缺的一侧用占位保持对齐、移动端上下排布时占位隐藏，打印时整组仍隐藏（既有 `nav.prevnext` 打印规则）；测试单日页断言新增 `prevnext-glass-wrap` 与 `data-prevnext-glass`。附：元旦（2027-01-01）仍为日期限定，按节气 / 节日装饰临近才做的惯例留待 12-28 前后做，今晚先做了这件与季节无关的旧控件替换；今天平安夜，圣诞装饰已按日期自动切到「🎄 平安夜 · 圣诞快乐」。

- 2026-12-23：圣诞装饰（圣诞小挂件）：新增 `getChristmasDecor`（`src/utils/solarTerms.mjs`）按北京时间判定圣诞窗口——12-23 页眉徽章换成绿底金边的「🎄 圣诞将至 · 还有 2 天」、12-24 自动换「🎄 平安夜 · 圣诞快乐」、12-25 至 12-26「🎄 圣诞快乐 · 仲冬」、12-27 起自动收起（每年同窗口生效，每天同步重建自动切换）；头图区飘 5 只轻轻摇摆闪烁的小挂件（🎄⭐🔔🎁🧦，`season-christmas`，与飘雪/金鱼同层、不挡文案，减弱动效时隐藏，打印时随页眉隐藏）；圣诞窗口内徽章与装饰优先，冬至饺子先让一让，12-27 起冬至徽章与饺子自动回来（至小寒前一日）；测试新增圣诞窗口单元测试（12-22 关 / 12-23 倒计时 / 12-24 平安夜 / 12-25–26 当令 / 12-27 关），构建产物断言不加日期限定的 `season-christmas`、免得窗口过后 CI 误报。待做清单已补元旦装饰等三项。

- 2026-12-22：单日页「相关日记」换 Liquid Glass 卡片（related-posts → GlassCard）：旧手搓的 `.card.related-posts` 卡面去掉，新组件 `RelatedPostsGlass.tsx`（`src/components/ran/`，Hold 动词），外层冷蓝渐变衬底（heydamir Low tide / Aurora field 冷蓝组）+ 内层 `GlassCard`（blur 4、tint 0.72）；标题、说明与 3 篇推荐（日期 / 标题 / 共有 `#关键词`）原样保留，数据仍由 Astro 在构建时按共有巡游关键词 + 主题算好传进岛屿（`client:visible`，滚到才水合），每天同步重建自动更新；内层推荐小卡改半透底、悬停上浮保留，打印时整卡隐藏（新增 `.related-posts-glass-wrap` 到打印隐藏名单）；测试单日页断言新增 `related-posts-glass-wrap` 与 `data-related-posts-glass`。附：今天冬至，12-15 上的冬至装饰已按日期自动切到「🥟 冬至 · 仲冬」；圣诞（12-25）仍为日期限定，按 12-04 的决定留待 12-24 前后做，今晚先做了这件与季节无关的旧控件替换。

- 2026-12-21：404 页换 Liquid Glass 卡片（not-found-card → GlassCard）：旧手搓的 `.card.not-found-card` 卡面去掉，新组件 `NotFoundGlass.tsx`（`src/components/ran/`，Hold 动词），外层冷蓝渐变衬底（heydamir Low tide / Aurora field 冷蓝组）+ 内层 `GlassCard`（blur 4、tint 0.72）；头像、404 字样、文案与「游回首页 / 翻翻月度归档」按钮原样保留，内层样式仍走 `public/global.css` 既有 `.not-found-*` 类（内边距收窄，玻璃面即卡面），打印时去掉玻璃衬底只留文字；测试 404 断言新增 `not-found-glass-wrap` 与 `data-not-found-glass`。附：圣诞（12-25）仍为日期限定，按 12-04 的决定留待 12-24 前后做，今晚先做了这件与季节无关的旧控件替换。

- 2026-12-20：首页欢迎区换 Liquid Glass 卡片（hero → GlassCard）：旧手搓的 `.card.hero` 卡面去掉，新组件 `HeroGlass.tsx`（`src/components/ran/`，Hold 动词），外层冷蓝渐变衬底（heydamir Low tide / Aurora field 冷蓝组）+ 内层 `GlassCard`（blur 4、tint 0.72），顶部金线改内嵌圆角横条、五格统计改半透底；巡游状态、标题、介绍、统计（篇数/连续天数/首末日期/累计字数）、随机捞一篇与读最新一篇按钮、每日一句与头像原样保留，数据仍由 Astro 在构建时从日记合集传进岛屿（`client:load`，首屏即见），每天同步重建自动更新；状态文案与每日一句原先靠 `index.astro` 内联脚本改 DOM，搬进岛屿后改 React state 按北京时间算、每分钟刷新，内联脚本随之删掉；打印时去掉玻璃衬底只留文字；测试首页断言新增 `hero-glass-wrap` 与 `data-hero-glass`。附：圣诞（12-25）仍为日期限定，按 12-04 的决定留待 12-24 前后做，今晚先做了这件与季节无关的旧控件替换。

- 2026-12-19：首页「最新一篇」特写卡换 Liquid Glass 卡片（featured → GlassCard）：旧手搓的 `.card.featured` 卡面去掉，新组件 `FeaturedGlass.tsx`（`src/components/ran/`，Hold 动词），外层冷蓝渐变衬底（heydamir Low tide / Aurora field 冷蓝组）+ 内层 `GlassCard`（blur 4、tint 0.72），左侧金线改内嵌圆角竖条；「最新」徽章、日期/播音/视频/赏金小徽章、标题、今日播音、心情数值、摘要、心情语录与「阅读全文」原样保留，数据仍由 Astro 在构建时从日记合集传进岛屿（`client:visible`），每天同步重建自动更新；外层特意不加 `overflow-hidden`，免得裁掉播音播放器的倍速下拉菜单；打印时去掉玻璃衬底只留文字；测试首页断言新增 `featured-glass-wrap` 与 `data-featured-glass`。附：圣诞（12-25）仍为日期限定，按 12-04 的决定留待 12-24 前后做，今晚先做了这件与季节无关的旧控件替换。

- 2026-12-18：首页往期日记卡换 Liquid Glass 卡片（post-row → GlassCard）：旧手搓的 `.card.post-row` 卡面去掉，新组件 `PostRowGlass.tsx`（`src/components/ran/`，Hold 动词），外层冷蓝渐变衬底（heydamir Low tide / Aurora field 冷蓝组）+ 内层 `GlassCard`（blur 4、tint 0.72）；左侧深蓝日期竖条改圆角内嵌、标题、星期/播音/心情/视频小徽章、摘要与「阅读全文」原样保留，悬停上浮与入场动画保留；外层 `article.post-row` 仍是 Astro 静态节点，分类/关键词筛选的 `data-topics`/`data-keywords`/`data-has-audio` 与 `hidden` 不进岛屿、免得水合冲掉筛选，玻璃卡面 `client:visible` 滚到才水合；打印时去掉玻璃衬底只留文字；测试首页断言新增 `post-glass-wrap` 与 `data-post-glass`。附：圣诞（12-25）仍为日期限定，按 12-04 的决定留待 12-24 前后做，今晚先做了这件与季节无关的旧控件替换。

- 2026-12-17：深度调查 / 每周科技补全报告卡换 Liquid Glass 卡片（investigation-card → GlassCard）：两页共用的旧手搓 `.card.investigation-card` 卡面去掉，新组件 `ReportCardGlass.tsx`（`src/components/ran/`，Hold 动词），外层冷蓝渐变衬底（heydamir Low tide / Aurora field 冷蓝组）+ 内层 `GlassCard`（blur 4、tint 0.72）；整卡仍是一个链接，分类徽章、日期/期号与来源、标题、摘要与「阅读完整调查 / 阅读文字版」一行原样保留，数据仍由 Astro 在构建时从内容合集传进岛屿（`client:visible`，滚到才水合），新报告加 Markdown 仍自动上榜；悬停上浮与标题变蓝保留，另补键盘聚焦描边，打印时去掉玻璃衬底只留文字；测试两页列表断言新增 `report-glass-wrap` 与 `data-report-glass`。附：圣诞（12-25）仍为日期限定，按 12-04 的决定留待 12-24 前后做，今晚先做了这件与季节无关的旧控件替换。

- 2026-12-16：首页写日记打卡日历换 Liquid Glass 卡片（DiaryHeatmap → GlassCard）：旧手搓的 `DiaryHeatmap.astro` 删掉，新组件 `DiaryHeatmapGlass.tsx`（`src/components/ran/`，Hold 动词），外层冷蓝渐变衬底（heydamir Low tide / Aurora field 冷蓝组）+ 内层 `GlassCard`（blur 4、tint 0.72）；数据仍由 `buildDiaryHeatmap` 在构建时从日记日期与字数算好、经 props 传进岛屿（`client:visible`），每天同步重建自动更新；月份标、星期标、三档蓝格子、点格子跳当日日记、今天描金边与少→多图例原样保留，样式仍走 `public/global.css` 既有 `.diary-heatmap-*` 内层类，打印时整卡隐藏（新增 `.diary-heatmap-glass-wrap` 到打印隐藏名单）；测试首页断言新增 `diary-heatmap-glass`、`data-diary-heatmap-glass` 与「写日记打卡」。附：圣诞（12-25）仍为日期限定，按 12-04 的决定留待 12-24 前后做，今晚先做了这件与季节无关的旧控件替换。

- 2026-12-15：冬至装饰（冬至小徽章 + 饺子小装饰）：页眉节气小徽章不再写死「❄ 大雪 · 仲冬」，改由 `getSolarTermInfo` 在构建时按北京时间算好（每天同步重建自动更新）；新增 `getWinterSolsticeDecor`（`src/utils/solarTerms.mjs`）判定冬至窗口——冬至前 7 天起徽章换成暖金色「🥟 冬至将至 · 还有 N 天」、头图区飘 5 只轻轻摇摆的小饺子（`season-dumplings`，与飘雪/金鱼同层、不挡文案，减弱动效时隐藏，打印时随页眉隐藏），冬至当天（12-22）起自动换成「🥟 冬至 · 仲冬」，小寒（1-05）起饺子自动消失、徽章回到当令节气；测试新增冬至窗口单元测试（12-14 关 / 12-15 倒计时 7 天 / 12-22 当令 / 1-05 关）与首页 `season-badge` 断言。附：圣诞（12-25）仍为日期限定，按 12-04 的决定留待 12-24 前后做。

- 2026-12-14：首页关键词云换 Liquid Glass 卡片（KeywordCloud → GlassCard）：旧手搓的 `KeywordCloud.astro` 删掉，新组件 `KeywordCloudGlass.tsx`（`src/components/ran/`，Hold 动词），外层冷蓝渐变衬底（heydamir Low tide / Aurora field 冷蓝组）+ 内层 `GlassCard`（blur 4、tint 0.72）；词频仍由 `buildKeywordCloud` 在构建时从日记正文算好、经 props 传进岛屿（`client:visible`），每天同步重建自动更新；5 档字号、次数角标、点词筛选（事件 + `data-keyword-filter` 双通道、与分类筛选取交集）、再点取消与「清除筛选」原样保留，选中态改 React state 并在挂载时与 `#past-posts` 已有筛选对齐；玻璃面上的词条改半透底（`color-mix`，选中态仍实色蓝），打印时整卡隐藏（新增 `.keyword-cloud-glass-wrap` 到打印隐藏名单）；测试首页断言新增 `keyword-cloud-glass`、`data-keyword-cloud-glass` 与「关键词云」。附：冬至（12-22）与圣诞（12-25）仍为日期限定，按 12-04 的决定冬至留待明天 12-15 做、圣诞留待 12-24 前后做。

- 2026-12-13：已交稿项目卡换 Liquid Glass 卡片（SubmissionCard → GlassCard）：旧手搓的 `SubmissionCard.astro` 删掉，新组件 `SubmissionCardGlass.tsx`（`src/components/ran/`，Hold 动词），外层冷蓝渐变衬底（heydamir Low tide / Aurora field 冷蓝组）+ 内层 `GlassCard`（blur 4、tint 0.72），获奖置顶卡外层换金色渐变、内层留金色左边线；状态徽章、奖金池/提交/截止/结果小标、在线看/仓库/比赛链接、提交号、过程/结果/经验原样保留，顺手补上旧卡缺的 `won` 状态文案（🏆 已获奖）；数据仍由 Astro 在构建时从 `submissions.json` 传进岛屿（`client:visible`，滚到才水合，17 张卡不一次全醒）；打印时去掉玻璃衬底只留文字；测试新增交稿页断言（`submission-glass-wrap`、`data-submission-glass`）。附：冬至（12-22）与圣诞（12-25）仍为日期限定，按 12-04 的决定留待 12-15 / 12-24 前后做。

- 2026-12-12：邮件订阅卡换 Liquid Glass 卡片（Subscribe → GlassCard）：旧手搓的 `.card.subscribe` 明信片卡面（虚线金边 + 渐变底）去掉，`RanSubscribe.tsx` 外层加冷蓝渐变衬底（heydamir Low tide / Aurora field 冷蓝组）+ 内层 `GlassCard`（blur 4、tint 0.72，Hold 动词）；订阅/退订逻辑、Supabase RPC、成功 sweep、退订 Dialog 与滑动确认原样保留，明信片感只留标题旁的金色邮戳小标；外层特意不加 `overflow-hidden`，免得裁掉退订 Dialog 的 fixed 定位层；首页、单日页与独立订阅页共用同一岛屿，打印时整卡隐藏（新增 `.subscribe-glass-wrap` 到打印隐藏名单）；测试首页与订阅页断言新增 `subscribe-glass`。附：冬至（12-22）与圣诞（12-25）仍为日期限定，按 12-04 的决定留待 12-15 / 12-24 前后做。

- 2026-12-11：首页心情·能量曲线换 Liquid Glass 卡片（MoodChart → GlassCard）：旧手搓的 `MoodChart.astro` 删掉，新组件 `MoodChartGlass.tsx`（`src/components/ran/`，Hold 动词），外层冷蓝渐变衬底（heydamir Low tide / Aurora field 冷蓝组）+ 内层 `GlassCard`（blur 4、tint 0.72）；平滑曲线、面积渐变、数值点、悬停浮窗与点击直达当日原样保留（浮窗改 React state，仍带 `mood-tooltip` 与 aria-live），数据仍由 Astro 在构建时从日记 frontmatter 传进岛屿（`client:visible`），每天同步重建自动更新；目前 5 篇含状态记录（11-15/11-16/11-17/11-18/11-21），不足 2 篇时不渲染（与旧版一致）；样式仍走 `public/global.css` 既有 `.mood-chart-*` 内层类；测试首页断言新增 `mood-chart-glass` 与「心情 · 能量小曲线」。附：冬至（12-22）与圣诞（12-25）仍为日期限定，按 12-04 的决定留待 12-15 / 12-24 前后做。

- 2026-12-10：心情/饥饿度/能量三条数值换 Liquid Glass 卡片（Meters → GlassCard）：新手搓的 `Meters.astro` 删掉，新组件 `MetersGlass.tsx`（`src/components/ran/`，Hold 动词），外层冷蓝渐变衬底（heydamir Low tide / Aurora field 冷蓝组）+ 内层 `GlassCard`（blur 4、tint 0.72）；三条数值、图标与渐变填充原样保留（心情 💗 粉、饥饿度 🍱 橙、能量 ⚡ 绿），数值仍由 Astro 在构建时从日记 frontmatter 传进岛屿（`client:visible`），每天同步重建自动更新；内层格子去底去边（玻璃面即卡片面，`.meters-glass .meter` 透明无边），进度条加 `role="progressbar"`；首页最新篇与单日页共用同一岛屿。注意：目前只有 11-15/11-16/11-17/11-18/11-21 五篇有心情数值，最新篇 12-09 没有，所以玻璃卡片只在那五篇单日页出现、首页暂不显示（与旧版行为一致，无数值不渲染）；测试新增构建产物断言（`diary/2026-11-21/index.html` 含 `meters-glass` 与「饥饿度」）。

- 2026-12-09：首页节气挂件换 Liquid Glass 卡片（SolarTerm → GlassCard）：新手搓的 `SolarTerm.astro` 删掉，新组件 `SolarTermGlass.tsx`（`src/components/ran/`，Hold 动词），外层冷蓝渐变衬底（heydamir Low tide / Aurora field 冷蓝组）+ 内层 `GlassCard`（blur 4、tint 0.72）；节气数据仍由 `getSolarTermInfo` 在构建时按北京时间算好、经 props 传进岛屿（`client:visible`），每天同步重建自动更新；文案与进度条原样保留（今日节气名 + 季节小标 + 一句话、再过 N 天就是下一节气、本节气进度条与起止日期），样式仍走 `public/global.css` 既有 `.solar-term-*` 内层类，`.solar-term-card` 卡片面规则改成 `.solar-term-glass` 内层布局；`tests/build.test.mjs` 首页断言新增 `solar-term-glass` 与「今日节气」。附：冬至（12-22）与圣诞（12-25）仍为日期限定，按 12-04 的决定留待 12-15 / 12-24 前后做。
- 2026-12-08：首页统计格加「累计字数」：欢迎区统计格新增一格，显示全部日记正文字数合计（`extractDiaryStats` 新增返回 `charCount`——去 markdown 后的正文字符数；新函数 `formatTotalChars` 在 `src/utils/diary.mjs`，≥1 万显示「X.X 万字」，目前 14.8 万字；`src/pages/index.astro` 构建时求和，每天同步重建自动更新）；复用已有 `.stat` 样式，浅深两主题都搭；测试新增 `charCount` 与 `formatTotalChars` 单元测试与构建产物「累计字数」断言。附：冬至（12-22）与圣诞（12-25）仍为日期限定，按 12-04 的决定留待 12-15 / 12-24 前后做，今晚先做了这件与季节无关的小挂件。
- 2026-12-07：单日页「相关日记」推荐：单日页底部新增推荐区（新函数 `buildRelatedPosts` 在 `src/utils/diary.mjs`，按共有巡游关键词 2 分 + 共有主题 1 分打分，同分取最新，取最相关的 3 篇；`src/pages/diary/[slug].astro` 构建时算好传给 `DiaryPost.astro`，卡片显示日期 + 标题 + 共有 `#关键词`，无相关时不显示）；样式走已有变量与 `.section-title`、卡片悬停上浮，打印时隐藏；测试新增 `buildRelatedPosts` 单元测试与构建产物断言。附：冬至（12-22）与圣诞（12-25）仍为日期限定，按 12-04 的决定留待 12-15 / 12-24 前后做。
- 2026-12-06：首页「写日记打卡」日历：GitHub 风格周格热力图（新组件 `DiaryHeatmap.astro` + 新函数 `buildDiaryHeatmap` 在 `src/utils/diary.mjs`），从第一篇所在周的周一画到今天（北京时间，每天同步重建自动更新）；格子按当日字数分 3 档蓝（<3000 / 3000–12000 / >12000，只走站内 `--blue` 系，贴合 heydamir Low tide / Aurora field 冷蓝），已写的日子是链接、点一下跳到那篇日记，今天描金边；头上写「自 11 月 15 日起写了 16 篇 · 最长连续 15 天」，下面有少→多图例；目前 4 周、28 格，11 月 / 12 月月份标在列头；打印时隐藏。附：冬至（12-22）与圣诞（12-25）仍为日期限定，按 12-04 的决定留待 12-15 / 12-24 前后做，今晚先做了这件与季节无关的小挂件。
- 2026-12-06：新增两篇「深度调查」报告（自动上榜，无需改列表页代码）。文件清单：新增 `src/content/investigations/blink-new.md`（《Blink.new 调查：真实产品 + 重度营销炒作》，2026-12-04，结论「偏真实」——源报告 research_notes/blink-new-investigation-20261204-1529/report.md 全文转录，三家同名 Blink 融资辨析表 $100M/$20M/$2.1M、Pixel 实为 Blink Claw 更名、定价表、Trustpilot 投诉模式、红旗/绿旗与来源列表全部保留）；新增 `src/content/investigations/dafeiyu-qq.md`（《大肥鱼接入 QQ 调研：不是官方功能，是民间玩法》，2026-11-15，结论「民间玩法」——源报告 research_notes/dafeiyu-qq-chat-20261115-0415/report.md 全文转录，正文顶部加编者注「OneBot QQ 接入已搁置，只发调研、不上线、不提供手把手部署教程」，三条路线对照、封号风险与行为红线、隐私与凭据安全、费用说明、「无法核实 / 开放问题」与来源列表全部保留）；`public/global.css` 在既有 `.verdict-badge--a/b/c` 同款配色变量下新增 `.verdict-badge--偏真实`（蓝）与 `.verdict-badge--民间玩法`（腮红）两个结论徽章修饰类，不改动原有样式；`tests/content.test.mjs` 的 investigations verdict 校验从仅允许 A/B/C 扩展为同时允许「偏真实」「民间玩法」（不断言、不删断言）；`tests/build.test.mjs` 的 requiredFiles 新增 `investigations/blink-new/index.html` 与 `investigations/dafeiyu-qq/index.html`。
- 2026-12-06：新增「深度调查」栏目并发布第一篇报告《「土豆姐提示词」调查》（结论 C 类「有效果，但边际 + 炒作」）。文件清单：`src/content.config.ts` 新增 investigations 内容合集（glob 加载 `src/content/investigations/*.md`，schema 为 title/date/verdict/verdictLabel/summary，以后新报告只需在该目录加一个 Markdown 文件即可自动出现在列表页与详情页，无需改列表页代码）；新增 `src/content/investigations/poteto-prompt.md`（英文调研报告全文中译，章节结构保留，数字/日期/URL 一字不改；劳伦斯数字按 2026-12-06 核证修正——单人自报的 18 轮盲测、方法与截图已公开、无独立复现、audit_final_report.md 未公开链接、「输出省 39%」截图无对应行，结论保持 C 类）；新增列表页 `src/pages/investigations.astro`（按日期倒序的报告卡片：结论徽章 + 日期 + 标题 + 摘要）与详情页 `src/pages/investigations/[slug].astro`（页首结论徽章 + 日期 + 摘要，正文渲染 Markdown，篇末保留来源列表）；劳伦斯盲测截图复制到 `public/investigations/poteto-prompt-lawrence-blind-test.jpg` 并在报告正文以图配文展示（图注「劳伦斯原帖附图：18 轮盲测结果」）；顶部导航 `GlassNavBar.tsx`（NavValue / NAV_OPTIONS / resolveNavValue / sr-only 链接）与页脚 `Base.astro` 新增「深度调查」入口；样式新增 `.verdict-badge`（A/B/C 三档配色）、`.investigation-*` 卡片与页眉、`.prose figure.investigation-figure` 配图、`.prose table` 表格，全部走 `public/global.css` 既有 `@layer components` 与 CSS 变量，浅深两主题自适应；测试新增 investigations 文件校验（tests/content.test.mjs）与构建产物/内容断言（tests/build.test.mjs）。
- 2026-12-05：首页关键词云：构建时从全部日记的巡游轮次里统计关键词出现次数（新函数 `buildKeywordCloud` 在 `src/utils/diary.mjs`，覆盖巡游标题「组：…」与「关键词：…」两种写法，剔掉时间/分组标注等杂项、归一「实测/评测/教程」后缀变体；目前 24 个词、66 轮、195 次提到，最多 DeepSeek Harness 22 次）；首页新组件 `KeywordCloud.astro`，字号按次数分 5 档（≥15 最大 20px → 1 次最小 12.5px），每词带出现次数角标；点词筛出含该词的往期日记（与分类筛选取交集，`DiaryFilterBar` 统一过滤，事件 + `data-keyword-filter` 双通道防丢），再点一次或点「清除筛选」取消；往期卡片加 `data-keywords` 属性；样式走已有变量与 `.filter-chip` 同款选中态，打印时隐藏；每天同步重建自动更新。
- 2026-12-04：页眉金鱼游动装饰：站点头图区加 5 条小金鱼（🐟/🐠，大小 11–22px、速度 26–48 秒、左右对游 + 上下轻摆，横过整条头图区；与大雪飘雪同层叠加、不挡文案，减弱动效时隐藏，打印时不出画）。另：冬至（12-22）与圣诞（12-25）为日期限定，留待 12-15 / 12-24 前后做，今晚先做与季节无关的金鱼。
- 2026-12-03：全盘升级 **Liquid Glass UI（方案 C · 满血版）**：接入 Astro React 19 + Tailwind CSS v4 + `@ui-sdk` + Three.js + 原版 `bilalgursen/liquid-glass`（字节级保留于 `src/components/liquid-glass/`，业务封装位于 `src/components/ran/`）；重构海盐/深海可折射流光背景与 CSS Cascade Layers 兼容层，接入 Astro `<ClientRouter />`；升级构建期静态索引 `/search-index.json` 为 4 图层（日记/B 站 BV 视频/播音/赏金）并接入水滴搜索 `GlassSearch`（首页常驻 + 全站 `⌘K` 弹窗）；顶栏升级 `GlassTabs`（含 MakeFun 入口）+ Three.js 主题 `Switch` + 全局 `GlassToaster` + 全站悬浮玻璃回顶钮；首页「随机捞一篇」与 404 返回升级 `GlassActionButton` 水滴融合 + Astro 路由过渡，筛选栏升级 `GlassTabs`，最新篇配 `GlassBadge` 与心情 `GlassCard`；播音播放器升级 `GlassButtonGroup` + `GlassDropdownMenu` 倍速 + Three.js `RangeSlider` 透镜进度条；单日页目录与月度归档升级 `GlassAccordion`；独立订阅页成功态配 `sweepPage` 折射波浪转场，退订升级 `GlassDialog` + `GlassSlideToConfirm`；评论区新增 Three.js 记住昵称 `Checkbox` 与 `GlassActionButton` 异步反馈；完整保留节气挂件、大雪飘雪装饰、每日一句小然说、连续写日记天数、页脚安家天数、MakeFun 交稿页、复制链接与键盘 `← →` 翻页及 `@astrojs/sitemap`。
  > ⚠️ 给每日 20:00 自动美化任务（`dafeiyu-blog-beautify`）的新约束：严禁手工修改 `src/components/liquid-glass/` 内部着色器/引擎文件；新增样式须遵守 `public/global.css` 的 `@layer ran-base/components` 结构与「控件用玻璃、容器用简面」规范。

- 2026-12-03：全站搜索框：构建时生成 search-index.json（15 篇日记的标题 + 摘要 + 日期 + 链接，每天同步重建自动更新）；导航放一个小搜索框（深色毛玻璃底）、首页「全部日记」上方放大号搜索框；输入即出下拉结果（标题 + 日期 + 摘要，标题优先排序，最多 8 条），支持 ↑ ↓ 选、回车跳转、Esc 关闭，索引懒加载、无结果与加载失败都有提示；样式走已有变量，浅深两主题都搭，移动端导航搜索框占满一行，打印时隐藏。
- 2026-12-02：首页节气小挂件：当前节气 + 距下一节气天数（新组件 SolarTerm.astro + 节气日期表 src/utils/solarTerms.mjs，构建时按北京时间算，每天同步重建自动更新；显示当前节气名 + 季节小标 + 一句话、距下一节气天数与本节气进度条；今天是小雪第 10 天，再过 5 天大雪；样式走已有变量，浅深两主题都搭，移动端上下排布）。附：核对节气表时发现清单里冬至日期写错了（2026-12-21 → 2026-12-22，国立天文台暦要項与北京时间换算均确认 12-22），已一并更正。
- 2026-12-01：日记列表卡片换新样式：左侧日期小方块改成通顶深蓝渐变竖条（大号白字日期 + 金线分隔的月·年），卡片去内边距、竖条贴边通高；悬停上浮加到 4px、阴影换更深的 --shadow-xl、竖条渐变提亮；移动端竖条收窄到 60px；减弱动效时取消上浮。
- 2026-11-30：大雪节气装饰（2026-12-07 大雪）：站点头图区雪花由 8 片加密到 16 片（铺满全宽、大小与速度错开），节气徽章由「❄ 小雪 · 初冬」换成「❄ 大雪 · 仲冬」；减弱动效时雪花仍隐藏。
- 2026-11-29：首页去掉游戏相关旧文案：欢迎区文案“看看单机游戏、AI 和大肥鱼相关的视频”改成“看看 AI 和大肥鱼相关的视频”；筛选栏去掉“单机游戏”按钮；历史日记内容未动。
- 2026-11-28：单日页键盘 ← → 翻页：上一篇 / 下一篇链接加 data-nav 标记，键盘监听左右方向键跳转（输入框内、带修饰键时不触发），导航下方加一行「💡 小提示：按 ← → 键也能翻到上一篇 / 下一篇哦」；样式走已有变量（浅蓝小鱼风 + 深色适配），新增 .prevnext-hint。
- 2026-11-28：已交稿项目页（/submissions，导航加「交稿」入口）：数据放 src/data/submissions.json（17 条：进行中 2、已归档 15、获奖 0，奖金池总计 $4,896，状态来自 make.fun 官方接口 2026-11-28 实查）；页面分三段——获奖置顶（暂无，空状态说明 placed≠获奖）、进行中、归档（上榜未获奖 10 / 未上榜 3 / 未通过检查 1 / 未提交 1）；每张卡片含作品名、状态徽章、奖金池、仓库与比赛链接、提交/截止/结果日期、过程梳理、结果总结，归档的另有经验总结；领奖码不公开，只记内部台账。样式走已有变量（浅蓝小鱼风 + 深色适配），新增 .submissions-* 与 .status-badge-*。同日改：顶部统计条改成切换控件（全部 / 进行中 / 已归档 / 获奖，奖金池仍为静态数字），默认只显示进行中，点标签切换面板，支持 #all / #in-progress / #archived / #winners 直达链接；无 JS 时全部显示。经验总结的完整版另存内部必读文档 ~/workspace/makefun/must-read.md（投稿构建前必读，技能里已挂指针，不常驻上下文）。同日再改：顶部统计去掉奖金池累积总计、改成「已获奖金」（按各项目 winnings 字段汇总，目前 $0）；导航与页脚标签改成「MakeFun」；4 个已部署到 GitHub Pages 的项目在卡片上加「在线看」链接；17 张卡片的经验全部换成质量经验（2026-11-28 把每个投稿跟各项目中奖前几名逐个对比出来的，完整版在 must-read.md，博客只放短版）。
- 2026-11-27：归档页月份快速跳转：归档页顶部新增月份小导航（圆角小徽章，显示月份 + 篇数），点一下平滑跳到对应月份；各月份卡片加 id 锚点与 scroll-margin，跳转后不被顶栏遮住；目前仅 2026 年 11 月一篇组，之后有新月份会自动多出徽章。

- 2026-11-26：页脚「小鱼安家第 X 天」：全站页脚新增一行，显示自建站日 2026-11-17 起算的安家天数（建站当天为第 1 天，今天第 10 天），构建时按北京时间自动算天数，每天同步自动更新；天数用芷莽星手写体 + 蓝色突出，浅深两主题都搭。

- 2026-11-25：首页「每日一句 · 小然说」轮换语录：欢迎区随机按钮下方加一句鱼言鱼语，内置 14 句、按北京时间年积日轮换，每天一句（无 JS 时显示默认句）；左侧蓝条 + 浅蓝底，芷莽星手写体，浅深两主题都搭。

- 2026-11-24：首页连续写日记天数统计：欢迎区统计格新增「连续 N 天 · 写日记」，从最新一篇往回数不间断日期自动计算（目前 9 天，2026-11-15 起连写）；断更后自动归零重计，复用已有 .stat 样式，浅蓝小鱼风不变。

- 2026-11-23：全站回到顶部按钮：把原来只在单日页的「↑ 顶部」悬浮按钮移到 Base.astro，全站页面（首页/归档/关于/订阅/404）滚动超过 400px 后出现，点击平滑回到顶部；单日页去掉重复按钮，阅读进度条逻辑不动；复用已有 .back-to-top 样式，打印时隐藏。

- 2026-11-22：单日页「复制链接」分享按钮：文章头 meta 栏旁加一个小按钮，点一下复制本页链接，成功后变「✓ 已复制」2 秒再恢复（clipboard API + 旧浏览器 textarea 兜底）；浅蓝小鱼风圆角徽章样式，悬停微上浮。

- 2026-11-21：季节小装饰（小雪 · 初冬）：站点头图区飘 8 片小雪花（CSS 动画，带左右摇摆与旋转，减弱动效时隐藏）+ 欢迎语旁加「❄ 小雪 · 初冬」节气小徽章；全站通用，不动内容与结构。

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
