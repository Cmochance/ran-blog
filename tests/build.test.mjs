import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const DIST_DIR = path.join(ROOT, 'dist');
const DIARY_DIR = path.join(ROOT, 'src', 'content', 'diary');
const INVESTIGATIONS_DIR = path.join(ROOT, 'src', 'content', 'investigations');
const WEEKLY_TECH_DIR = path.join(ROOT, 'src', 'content', 'weekly-tech');

function walkFiles(dir, extFilter) {
  const results = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...walkFiles(full, extFilter));
    } else if (!extFilter || extFilter(full)) {
      results.push(full);
    }
  }
  return results;
}

function readDist(relPath) {
  return fs.readFileSync(path.join(DIST_DIR, relPath), 'utf8');
}

function getDiaryDates() {
  return fs
    .readdirSync(DIARY_DIR)
    .filter((f) => /^\d{4}-\d{2}-\d{2}\.md$/.test(f))
    .map((f) => f.slice(0, -3))
    .sort();
}

function getInvestigationSlugs() {
  return fs
    .readdirSync(INVESTIGATIONS_DIR)
    .filter((f) => /^[a-z0-9]+(?:-[a-z0-9]+)*\.md$/.test(f))
    .map((f) => f.slice(0, -3))
    .sort();
}

function getWeeklyTechSlugs() {
  if (!fs.existsSync(WEEKLY_TECH_DIR)) return [];
  return fs
    .readdirSync(WEEKLY_TECH_DIR)
    .filter((f) => /^[a-z0-9]+(?:-[a-z0-9]+)*\.md$/.test(f))
    .map((f) => f.slice(0, -3))
    .sort();
}

test('dist contains all expected static routes and assets', () => {
  assert.ok(fs.existsSync(DIST_DIR), 'dist/ directory must exist (run npm run build first)');

  const requiredFiles = [
    'index.html',
    '404.html',
    'about/index.html',
    'archive/index.html',
    'investigations/index.html',
    'investigations/poteto-prompt/index.html',
    'investigations/blink-new/index.html',
    'investigations/dafeiyu-qq/index.html',
    'weekly-tech/index.html',
    'subscribe/index.html',
    'privacy/index.html',
    'rss.xml',
    'search-index.json',
    'CNAME',
    'global.css',
  ];

  for (const date of getDiaryDates()) {
    requiredFiles.push(`diary/${date}/index.html`);
  }

  for (const slug of getInvestigationSlugs()) {
    requiredFiles.push(`investigations/${slug}/index.html`);
  }

  for (const slug of getWeeklyTechSlugs()) {
    requiredFiles.push(`weekly-tech/${slug}/index.html`);
  }

  for (const rel of requiredFiles) {
    const p = path.join(DIST_DIR, rel);
    assert.ok(fs.existsSync(p), `Missing built artifact: dist/${rel}`);
  }
});

test('homepage retains core branding, navigation, widgets, and diary links', () => {
  const html = readDist('index.html');
  const dates = getDiaryDates();

  for (const token of [
    '小然的日记',
    'ran-backdrop',
    'astro-island',
    'id="theme-toggle"',
    'id="subscribe"',
    'jkcnrgqdiwiggiznbwfu.supabase.co/rest/v1/rpc',
    'mood-chart',
    'mood-tooltip',
    'mood-chart-glass',
    '心情 · 能量小曲线',
    'solar-term-glass',
    'subscribe-glass',
    'keyword-cloud-glass',
    'data-keyword-cloud-glass',
    '关键词云',
    'diary-heatmap-glass',
    'post-glass-wrap',
    'data-post-glass',
    'featured-glass-wrap',
    'data-featured-glass',
    'hero-glass-wrap',
    'data-hero-glass',
    'data-diary-heatmap-glass',
    '写日记打卡',
    'monthly-archive-glass-wrap',
    'data-monthly-archive-glass',
    '月度归档',
    '/archive/#month-',
    'patrol-ledger-glass-wrap',
    'data-patrol-ledger-glass',
    '巡游小账本',
    '记下的巡游',
    'lookback-glass-wrap',
    'data-lookback-glass',
    '时光小回望',
    '今日节气',
    '再过',
    'nav-bar',
    'wave-back',
    'season-fish',
    'season-badge',
    'footer-whale',
    'filter-bar',
    'id="random-post-btn"',
    'fish-status',
    '累计字数',
    '/archive',
    '/about',
    'href="/subscribe"',
    'href="/privacy"',
    '隐私政策',
    'og:image:alt',
    '小然头像：蓝发少女戴着耳机玩电脑',
    'subscribe_email',
    '/rss.xml',
  ]) {
    assert.ok(html.includes(token), `dist/index.html missing required content: ${token}`);
  }

  for (const date of dates) {
    assert.ok(html.includes(`/diary/${date}/`), `dist/index.html missing link to /diary/${date}/`);
  }
});

test('diary post page retains audio, comments, subscribe, and prev/next nav', () => {
  const html = readDist('diary/2026-11-20/index.html');
  for (const token of [
    '<article',
    '/audio/2026-11-20.mp3',
    'id="comments"',
    'jkcnrgqdiwiggiznbwfu.supabase.co/rest/v1/comments',
    'id="subscribe"',
    'prevnext',
    'reading-progress',
    'audio-player',
    'toc-card',
    'prose',
    '播音进度',
    '切换深色模式',
  ]) {
    assert.ok(html.includes(token), `dist/diary/2026-11-20/index.html missing: ${token}`);
  }
  assert.ok(!html.includes('<astro-slot>'), 'BackLinkGlass must render real React <a>, not <astro-slot>');
  assert.ok(!html.includes('text-neutral-500 tabular-nums">0<'), 'RangeSlider must hide numeric showValue label');
  // Meters 玻璃版：2026-11-21 有心情/饥饿度/能量数值，应出现玻璃卡片
  const html1121 = readDist('diary/2026-11-21/index.html');
  assert.ok(html1121.includes('meters-glass'), 'dist/diary/2026-11-21/index.html missing meters-glass');
  assert.ok(html1121.includes('饥饿度'), 'dist/diary/2026-11-21/index.html missing 饥饿度 meter');
  // 相关日记：2026-11-20 与多篇共享 DeepSeek Harness 等关键词，应出现推荐区
  assert.ok(html.includes('related-posts'), 'dist/diary/2026-11-20/index.html missing related-posts section');
  assert.ok(html.includes('related-posts-glass-wrap') && html.includes('data-related-posts-glass'), 'related posts must use the Liquid Glass card');
  assert.ok(html.includes('prevnext-glass-wrap') && html.includes('data-prevnext-glass'), 'prev/next nav must use the Liquid Glass card');
  assert.ok(html.includes('相关日记'), 'dist/diary/2026-11-20/index.html missing 相关日记 heading');
});

test('investigations list and detail pages contain verdict, key figures, figure and source links', () => {
  const listHtml = readDist('investigations/index.html');
  for (const token of [
    '深度调查',
    'report-glass-wrap',
    'data-report-glass',
    '/investigations/poteto-prompt/',
    '结论 C',
    '有效果，但边际 + 炒作',
    '2026-12-06',
  ]) {
    assert.ok(listHtml.includes(token), `dist/investigations/index.html missing: ${token}`);
  }

  const postHtml = readDist('investigations/poteto-prompt/index.html');
  for (const token of [
    '「土豆姐提示词」调查：有效果，但边际 + 炒作',
    '结论 C',
    '24,291 B',
    '2,690 B',
    '-88.9%',
    '247 万',
    '146 万',
    '317.9',
    '194.5',
    '95.25',
    '93.50',
    '730 KB',
    'audit_final_report.md',
    'arXiv:2602.11988v3',
    '/investigations/poteto-prompt-lawrence-blind-test.jpg',
    '劳伦斯原帖附图：18 轮盲测结果',
    'https://teapawt.org/poteto',
    'https://x.com/poteto/status/2128595523787431957',
    'https://x.com/lawrencew_zen/status/2128916926936256717',
  ]) {
    assert.ok(postHtml.includes(token), `dist/investigations/poteto-prompt/index.html missing: ${token}`);
  }
});

test('weekly-tech list and detail pages contain source attribution and episode info', () => {
  const listHtml = readDist('weekly-tech/index.html');
  for (const token of [
    '每周科技补全',
    'report-glass-wrap',
    'data-report-glass',
    '/weekly-tech/131/',
    '第 131 期',
    '来源 玄离199',
    '2026-12-06',
  ]) {
    assert.ok(listHtml.includes(token), `dist/weekly-tech/index.html missing: ${token}`);
  }

  const postHtml = readDist('weekly-tech/131/index.html');
  for (const token of [
    '科技补全131',
    '来源：玄离199',
    'https://www.bilibili.com/video/BV1HskYzWEUP',
    '第 131 期',
    '来源验证',
    '资料补充',
    '综合分析',
  ]) {
    assert.ok(postHtml.includes(token), `dist/weekly-tech/131/index.html missing: ${token}`);
  }
});

test('about, archive, and rss output contain expected content', () => {
  const aboutHtml = readDist('about/index.html');
  assert.ok(aboutHtml.includes('/xiaoran-full.png'), 'about page must reference /xiaoran-full.png');
  assert.ok(aboutHtml.includes('about-sheet'), 'about page must use Character Sheet layout');
  assert.ok(aboutHtml.includes('schedule-strip'), 'about page must include patrol schedule strip');
  assert.ok(aboutHtml.includes('about-schedule-glass-wrap') && aboutHtml.includes('data-about-schedule-glass'), 'about page must use the Liquid Glass schedule card');
  assert.ok(aboutHtml.includes('about-principle-glass-wrap') && aboutHtml.includes('data-about-principle-glass'), 'about page must use the Liquid Glass principle card');

  const archiveHtml = readDist('archive/index.html');
  assert.ok(archiveHtml.includes('archive-timeline'), 'archive page must include timeline');

  const notFoundHtml = readDist('404.html');
  assert.ok(notFoundHtml.includes('404') && notFoundHtml.includes('href="/"'), '404 page must render 404 and link home');
  assert.ok(notFoundHtml.includes('not-found-glass-wrap') && notFoundHtml.includes('data-not-found-glass'), '404 page must use the Liquid Glass card');

  const rssXml = readDist('rss.xml');
  for (const token of ['<rss', '<channel>', 'https://ran-blog.alyse.store/rss.xml', '<content:encoded>']) {
    assert.ok(rssXml.includes(token), `dist/rss.xml missing: ${token}`);
  }
  assert.ok(!rssXml.includes('<html'), 'rss.xml must stay a feed, not an HTML page');

  const subscribeHtml = readDist('subscribe/index.html');
  for (const token of ['id="subscribe"', 'subscribe-glass', 'subscribe_email', 'unsubscribe_email', '你的邮箱', '确认退订']) {
    assert.ok(subscribeHtml.includes(token), `dist/subscribe/index.html missing: ${token}`);
  }
  assert.ok(!subscribeHtml.includes('rss-ticket'), 'subscribe page must not show the RSS ticket');
  assert.ok(!subscribeHtml.includes('打开原始 XML'), 'subscribe page must not link to raw XML');

  const privacyHtml = readDist('privacy/index.html');
  for (const token of ['privacy-glass-wrap', 'data-privacy-glass', '隐私政策', '不设账号', 'Supabase', 'localStorage', 'og:image:alt', '小然全身立绘：蓝发少女戴着耳机玩电脑']) {
    assert.ok(privacyHtml.includes(token), `dist/privacy/index.html missing: ${token}`);
  }
  assert.ok(aboutHtml.includes('alt="小然全身立绘：蓝发少女戴着耳机玩电脑"'), 'about portrait must carry descriptive alt text');

  const submissionsHtml = readDist('submissions/index.html');
  for (const token of ['submission-glass-wrap', 'data-submission-glass', '已交稿项目', '奖金池']) {
    assert.ok(submissionsHtml.includes(token), `dist/submissions/index.html missing: ${token}`);
  }
  // Winners empty-state glass card only renders while nobody has won yet.
  const submissionsData = JSON.parse(
    fs.readFileSync(path.join(ROOT, 'src', 'data', 'submissions.json'), 'utf8'),
  );
  if (!submissionsData.some((s) => s.status === 'won')) {
    for (const token of ['submissions-empty-glass-wrap', 'data-submissions-empty-glass']) {
      assert.ok(submissionsHtml.includes(token), `dist/submissions/index.html missing: ${token}`);
    }
  }

  for (const date of getDiaryDates()) {
    assert.ok(archiveHtml.includes(`/diary/${date}/`), `archive missing /diary/${date}/`);
    assert.ok(rssXml.includes(`/diary/${date}/`), `rss.xml missing /diary/${date}/`);
  }
});

test('all root-relative href and src links in built HTML resolve inside dist/', () => {
  const htmlFiles = walkFiles(DIST_DIR, (p) => p.endsWith('.html'));
  assert.ok(htmlFiles.length > 0, 'Expected built HTML files under dist/');

  const attrRe = /<(?:a|link|script|img|audio|source|video|iframe)\b[^>]*?\b(?:href|src)=["']([^"']+)["']/gi;

  for (const file of htmlFiles) {
    const raw = fs.readFileSync(file, 'utf8').replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, '');
    let match;
    while ((match = attrRe.exec(raw)) !== null) {
      const target = match[1];
      if (
        !target.startsWith('/') ||
        target.startsWith('//') ||
        target.startsWith('/#')
      ) {
        continue;
      }

      const clean = target.split('#')[0].split('?')[0];
      let resolved = false;
      if (clean === '/') {
        resolved = fs.existsSync(path.join(DIST_DIR, 'index.html'));
      } else {
        const rel = clean.replace(/^\/+/, '').replace(/\/+$/, '');
        const direct = path.join(DIST_DIR, rel);
        const indexHtml = path.join(DIST_DIR, rel, 'index.html');
        const dotHtml = path.join(DIST_DIR, `${rel}.html`);
        resolved =
          (fs.existsSync(direct) && fs.statSync(direct).isFile()) ||
          (fs.existsSync(indexHtml) && fs.statSync(indexHtml).isFile()) ||
          (fs.existsSync(dotHtml) && fs.statSync(dotHtml).isFile());
      }

      assert.ok(
        resolved,
        `Broken internal reference "${target}" in ${path.relative(ROOT, file)}`
      );
    }
  }
});

test('built global.css has balanced braces and dual-theme selectors', () => {
  const css = readDist('global.css');
  assert.ok(css.includes('@layer properties, theme, base, ran-base, components, utilities;'), 'global.css must declare full Tailwind v4 cascade layer order');
  assert.ok(css.includes(':root'), 'global.css must define :root variables');
  assert.ok(css.includes('html[data-theme="dark"]'), 'global.css must define dark theme rules');
  assert.ok(css.includes('list-style: disc;'), 'global.css must restore .prose ul bullets over Tailwind Preflight');
  assert.ok(css.includes('@media print'), 'global.css must define print styles');

  const stripped = css
    .replace(/\/\*[\s\S]*?\*\//g, '')
    .replace(/"(?:\\.|[^"\\])*"/g, '""')
    .replace(/'(?:\\.|[^'\\])*'/g, "''");

  let depth = 0;
  for (const ch of stripped) {
    if (ch === '{') depth += 1;
    else if (ch === '}') depth -= 1;
    assert.ok(depth >= 0, 'global.css has unexpected closing brace "}"');
  }
  assert.equal(depth, 0, 'global.css has unbalanced braces');
});

test('built search-index.json contains valid multi-layer entries with resolvable hrefs', () => {
  const raw = readDist('search-index.json');
  const idx = JSON.parse(raw);

  assert.ok(Array.isArray(idx.diaries) && idx.diaries.length === getDiaryDates().length, 'diaries layer must match diary count');
  assert.ok(Array.isArray(idx.videos) && idx.videos.length >= 50, `videos layer must include multi-BV entries, got ${idx.videos?.length}`);
  assert.ok(Array.isArray(idx.audio) && idx.audio.length >= 1, 'audio layer must contain audio diaries');
  assert.ok(Array.isArray(idx.bounty) && idx.bounty.length >= 1, 'bounty layer must contain bounty diaries');
  assert.ok(
    idx.diaries.some((d) => Array.isArray(d.keywords) && d.keywords.some((k) => k.includes('Qwen4'))),
    'diaries keywords must index summaryExcerpt text for GlassSearch'
  );
  assert.ok(
    idx.videos.some((v) => v.value === 'video:BV154s16UE4w'),
    'videos layer must include multi-BV entries from skipped lines'
  );

  for (const layer of [idx.diaries, idx.videos, idx.audio, idx.bounty]) {
    for (const item of layer) {
      assert.ok(item.value && item.label && item.href, `Incomplete search entry: ${JSON.stringify(item)}`);
      const rel = item.href.replace(/^\/+/, '').replace(/\/+$/, '');
      assert.ok(
        fs.existsSync(path.join(DIST_DIR, rel, 'index.html')),
        `Unresolvable search href "${item.href}"`
      );
    }
  }
});
