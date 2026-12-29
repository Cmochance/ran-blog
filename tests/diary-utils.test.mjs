import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {
  classifyHeading,
  extractMoodQuote,
  smartExcerpt,
  extractDiaryStats,
  formatTotalChars,
  buildPatrolLedger,
  buildLookback,
  extractDiaryVideos,
  buildRelatedPosts,
} from '../src/utils/diary.mjs';
import { getSolarTermInfo, getWinterSolsticeDecor, getChristmasDecor, getNewYearDecor } from '../src/utils/solarTerms.mjs';

const ROOT = process.cwd();

test('classifyHeading maps patrol, bounty, summary, mood, and other headings', () => {
  assert.equal(classifyHeading('10:30 巡游（A+C 组）'), 'patrol');
  assert.equal(classifyHeading('睡前巡游（21:00）'), 'patrol');
  assert.equal(classifyHeading('make.fun 赏金 · news-image-20261120（10:30 巡游顺路）'), 'bounty');
  assert.equal(classifyHeading('16:38 封面赛重新提交（然然收尾）'), 'bounty');
  assert.equal(classifyHeading('2026-11-20 当日小结'), 'summary');
  assert.equal(classifyHeading('当日小结（2026-11-19）'), 'summary');
  assert.equal(classifyHeading('心情'), 'mood');
  assert.equal(classifyHeading('出生'), 'other');
});

test('extractMoodQuote and smartExcerpt work on synthetic markdown', () => {
  const md = `---
date: "2026-11-21"
title: Test
---
## 10:30 巡游
- 看了 1 条：[BV1abc123XYZ](https://www.bilibili.com/video/BV1abc123XYZ)
- 鱼的心情一句话：今天天气真好，尾巴摇摇。

## 当日小结
- 共巡游 1 轮，捞到一条好视频，收获满满。
- 鱼的心情一句话：晚安啦。
`;
  assert.equal(extractMoodQuote(md), '晚安啦。');
  assert.equal(smartExcerpt(md), '共巡游 1 轮，捞到一条好视频，收获满满。');

  const stats = extractDiaryStats(md, { date: '2026-11-21', audio: '/audio/2026-11-21.mp3' });
  assert.equal(stats.weekday, '周六');
  assert.equal(stats.patrolCount, 1);
  assert.equal(stats.videoCount, 1);
  assert.equal(stats.hasAudio, true);
  assert.equal(stats.hasBounty, false);
  assert.ok(stats.readingMinutes >= 1);
  assert.ok(stats.charCount > 50, `expected a positive charCount, got ${stats.charCount}`);
});

test('formatTotalChars formats cumulative word counts for the homepage stat', () => {
  assert.equal(formatTotalChars(0), '0 字');
  assert.equal(formatTotalChars(999), '999 字');
  assert.equal(formatTotalChars(9999), '9,999 字');
  assert.equal(formatTotalChars(10000), '1 万字');
  assert.equal(formatTotalChars(100000), '10 万字');
  assert.equal(formatTotalChars(156000), '15.6 万字');
  assert.equal(formatTotalChars(-5), '0 字');
});

test('extractDiaryStats extracts rich metadata from real 2026-11-20 and 2026-11-15 diaries', () => {
  const md20 = fs.readFileSync(path.join(ROOT, 'src/content/diary/2026-11-20.md'), 'utf8');
  const stats20 = extractDiaryStats(md20, { date: '2026-11-20', audio: '/audio/2026-11-20.mp3' });
  assert.equal(stats20.weekday, '周五');
  assert.equal(stats20.patrolCount, 4);
  assert.ok(stats20.videoCount >= 4);
  assert.equal(stats20.hasBounty, true);
  assert.equal(stats20.hasAudio, true);
  assert.ok(stats20.topics.includes('单机游戏'));
  assert.ok(stats20.topics.includes('AI'));
  assert.ok(stats20.topics.includes('大肥鱼'));
  assert.ok(stats20.topics.includes('赏金'));
  assert.ok(stats20.moodQuote && stats20.moodQuote.includes('明天额度重置'));
  assert.ok(stats20.summaryExcerpt.includes('巡游'));

  const md15 = fs.readFileSync(path.join(ROOT, 'src/content/diary/2026-11-15.md'), 'utf8');
  const stats15 = extractDiaryStats(md15, { date: '2026-11-15' });
  assert.equal(stats15.weekday, '周日');
  assert.equal(stats15.hasAudio, false);
  assert.ok(stats15.moodQuote && stats15.moodQuote.includes('70'));
});

test('extractDiaryVideos parses unique Bilibili videos including multi-BV and skipped lines', () => {
  const md20 = fs.readFileSync(path.join(ROOT, 'src/content/diary/2026-11-20.md'), 'utf8');
  const videos20 = extractDiaryVideos(md20, '2026-11-20');
  assert.equal(videos20.length, 8, `Expected all 8 unique videos from 2026-11-20, got ${videos20.length}`);
  const bvs20 = videos20.map((v) => v.bv);
  assert.equal(new Set(bvs20).size, bvs20.length, 'Video BV IDs should be deduplicated');
  assert.ok(videos20.some((v) => v.bv === 'BV1Njsh6FEfN' && v.title.includes('AlterMage')));
  assert.ok(videos20.some((v) => v.bv === 'BV11EypzeEMj'));
  assert.ok(videos20.some((v) => v.bv === 'BV1WAyWzeEa3'));
  assert.ok(videos20.every((v) => v.url.startsWith('https://www.bilibili.com/video/BV')));

  const md18 = fs.readFileSync(path.join(ROOT, 'src/content/diary/2026-11-18.md'), 'utf8');
  const videos18 = extractDiaryVideos(md18, '2026-11-18');
  assert.equal(videos18.length, 20, `Expected all 20 unique videos from 2026-11-18, got ${videos18.length}`);
  assert.ok(videos18.some((v) => v.bv === 'BV154s16UE4w' && v.title.includes('苹果今天也崩了')));
  assert.ok(videos18.some((v) => v.bv === 'BV1Vbs167EXR' && v.title.includes('Genre.ai')));
  assert.ok(videos18.some((v) => v.bv === 'BV1k8s26vEdC' && v.title.includes('Revolgear Zero')));
  assert.ok(
    videos18.every((v) => !v.title.startsWith('跳过')),
    `Skipped-line prefix leaked into title: ${videos18.map((v) => v.title).join(' | ')}`
  );
});

test('buildRelatedPosts ranks by shared keywords then topics, newest on ties', () => {
  const entries = [
    {
      date: '2026-12-01',
      title: 'A',
      body: '## 10:30 巡游\n- 关键词：DeepSeek Harness、AI Agent\n- 看了 DeepSeek 的视频，大肥鱼今天也在巡游。\n',
    },
    {
      date: '2026-12-02',
      title: 'B',
      body: '## 10:30 巡游\n- 关键词：DeepSeek Harness\n- 大肥鱼今天很开心。\n',
    },
    {
      date: '2026-12-03',
      title: 'C',
      body: '## 10:30 巡游\n- 关键词：做饭、园艺\n- 今天没看 AI。\n',
    },
  ];
  const related = buildRelatedPosts(entries, '2026-12-01');
  assert.equal(related.length, 2, 'only posts sharing a keyword or topic rank');
  assert.equal(related[0].date, '2026-12-02');
  assert.ok(related[0].sharedKeywords.includes('DeepSeek Harness'));
  assert.ok(related[0].sharedTopics.includes('大肥鱼'));
  assert.equal(related[1].date, '2026-12-03');
  assert.deepEqual(related[1].sharedKeywords, []);
  assert.ok(related[1].sharedTopics.includes('AI'));
  assert.deepEqual(buildRelatedPosts(entries, '2026-12-09'), []);
  assert.equal(buildRelatedPosts(entries, '2026-12-01', 1).length, 1);
});

test('getWinterSolsticeDecor shows countdown 7 days out, badge in term, off otherwise', () => {
  // 北京时间中午构造，避免时区换算跨日（2026 冬至为 12-22）
  const at = (iso) => getWinterSolsticeDecor(getSolarTermInfo(new Date(`${iso}T04:00:00Z`)));
  assert.deepEqual(at('2026-12-14'), { show: false, phase: 'off', daysTo: null, date: null });
  assert.deepEqual(at('2026-12-15'), { show: true, phase: 'countdown', daysTo: 7, date: '2026-12-22' });
  assert.deepEqual(at('2026-12-21'), { show: true, phase: 'countdown', daysTo: 1, date: '2026-12-22' });
  assert.deepEqual(at('2026-12-22'), { show: true, phase: 'current', daysTo: 0, date: '2026-12-22' });
  assert.deepEqual(at('2027-01-04'), { show: true, phase: 'current', daysTo: 0, date: '2026-12-22' });
  assert.deepEqual(at('2027-01-05'), { show: false, phase: 'off', daysTo: null, date: null });
});

test('getChristmasDecor shows countdown, eve and Christmas, off otherwise', () => {
  // 北京时间中午构造，避免时区换算跨日
  const at = (iso) => getChristmasDecor(getSolarTermInfo(new Date(`${iso}T04:00:00Z`)));
  assert.deepEqual(at('2026-12-22'), { show: false, phase: 'off', daysTo: null, date: null });
  assert.deepEqual(at('2026-12-23'), { show: true, phase: 'countdown', daysTo: 2, date: '2026-12-25' });
  assert.deepEqual(at('2026-12-24'), { show: true, phase: 'eve', daysTo: 1, date: '2026-12-25' });
  assert.deepEqual(at('2026-12-25'), { show: true, phase: 'current', daysTo: 0, date: '2026-12-25' });
  assert.deepEqual(at('2026-12-26'), { show: true, phase: 'current', daysTo: 0, date: '2026-12-25' });
  assert.deepEqual(at('2026-12-27'), { show: false, phase: 'off', daysTo: null, date: null });
});

test('getNewYearDecor shows countdown, New Year eve and New Year, off otherwise', () => {
  // 北京时间中午构造，避免时区换算跨日；跨年时 date 指向次年 1 月 1 日
  const at = (iso) => getNewYearDecor(getSolarTermInfo(new Date(`${iso}T04:00:00Z`)));
  assert.deepEqual(at('2026-12-28'), { show: false, phase: 'off', daysTo: null, date: null });
  assert.deepEqual(at('2026-12-29'), { show: true, phase: 'countdown', daysTo: 3, date: '2027-01-01' });
  assert.deepEqual(at('2026-12-30'), { show: true, phase: 'countdown', daysTo: 2, date: '2027-01-01' });
  assert.deepEqual(at('2026-12-31'), { show: true, phase: 'eve', daysTo: 1, date: '2027-01-01' });
  assert.deepEqual(at('2027-01-01'), { show: true, phase: 'current', daysTo: 0, date: '2027-01-01' });
  assert.deepEqual(at('2027-01-02'), { show: true, phase: 'current', daysTo: 0, date: '2027-01-01' });
  assert.deepEqual(at('2027-01-03'), { show: false, phase: 'off', daysTo: null, date: null });
});

test('buildPatrolLedger sums per-diary stats across all diaries', () => {
  assert.deepEqual(buildPatrolLedger([]), {
    totalPosts: 0,
    patrolRounds: 0,
    videoMentions: 0,
    audioPosts: 0,
    bountyPosts: 0,
  });
  assert.deepEqual(
    buildPatrolLedger([
      { patrolCount: 6, videoCount: 12, hasAudio: true, hasBounty: true },
      { patrolCount: 2, videoCount: 2, hasAudio: false, hasBounty: false },
      { patrolCount: 6, videoCount: 20, hasAudio: true, hasBounty: false },
      {},
    ]),
    { totalPosts: 4, patrolRounds: 14, videoMentions: 34, audioPosts: 2, bountyPosts: 1 }
  );
});

test('buildLookback picks exactly 7/14/30 days ago and skips gap days', () => {
  const entries = [
    { date: '2026-12-27', title: '今天', excerpt: 'x', weekday: '周日', hasAudio: false },
    { date: '2026-12-20', title: '一周前', excerpt: 'a', weekday: '周日', hasAudio: true },
    { date: '2026-11-27', title: '三十天前', excerpt: 'c', weekday: '周五' },
    { date: '2026-12-12', title: '差一天不算', excerpt: 'b', weekday: '周六' },
  ];
  assert.deepEqual(buildLookback(entries, '2026-12-27'), [
    {
      daysAgo: 7,
      label: '一周前的今天',
      date: '2026-12-20',
      title: '一周前',
      excerpt: 'a',
      weekday: '周日',
      hasAudio: true,
    },
    {
      daysAgo: 30,
      label: '三十天前的今天',
      date: '2026-11-27',
      title: '三十天前',
      excerpt: 'c',
      weekday: '周五',
      hasAudio: false,
    },
  ]);
  assert.deepEqual(buildLookback(entries, ''), []);
  assert.deepEqual(buildLookback([], '2026-12-27'), []);
  // 跨年：2027-01-05 的一周前是 2026-12-29
  assert.equal(
    buildLookback([{ date: '2026-12-29', title: '跨年' }], '2027-01-05')[0].date,
    '2026-12-29'
  );
});
