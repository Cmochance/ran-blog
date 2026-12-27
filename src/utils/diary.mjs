const WEEKDAYS = ['周日', '周一', '周二', '周三', '周四', '周五', '周六'];

/**
 * Classify a diary H2 section heading into a visual timeline category.
 * @param {string} text
 * @returns {'patrol' | 'bounty' | 'summary' | 'mood' | 'other'}
 */
export function classifyHeading(text) {
  const s = String(text || '').trim();
  if (/make\.fun|赏金|封面赛/i.test(s)) return 'bounty';
  if (/当日小结|小结/.test(s)) return 'summary';
  if (/^心情/.test(s)) return 'mood';
  if (/巡游|^\d{1,2}:\d{2}/.test(s)) return 'patrol';
  return 'other';
}

/**
 * Strip common inline Markdown syntax into clean plain text.
 * @param {string} text
 * @returns {string}
 */
export function stripMarkdown(text) {
  return String(text || '')
    .replace(/!\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/^#{1,6}\s*/gm, '')
    .replace(/^\s*[-*+]\s+/gm, '')
    .replace(/^\s*\d+\.\s+/gm, '')
    .replace(/[*_`~>|]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

/**
 * Remove YAML frontmatter block if present.
 * @param {string} raw
 * @returns {string}
 */
function stripFrontmatter(raw) {
  return String(raw || '')
    .replace(/\r\n/g, '\n')
    .replace(/^---\n[\s\S]*?\n---\n?/, '');
}

/**
 * Split markdown body (without frontmatter) into H2 sections.
 * @param {string} body
 */
function parseH2Sections(body) {
  const lines = stripFrontmatter(body).split('\n');
  const sections = [];
  let current = { heading: '', lines: [] };
  for (const line of lines) {
    const m = line.match(/^##\s+(.+)$/);
    if (m) {
      if (current.heading || current.lines.length) sections.push(current);
      current = { heading: m[1].trim(), lines: [] };
    } else {
      current.lines.push(line);
    }
  }
  if (current.heading || current.lines.length) sections.push(current);
  return sections;
}

/**
 * Extract the last "鱼的心情一句话" line, or fall back to a "## 心情" section.
 * @param {string} body
 * @returns {string | null}
 */
export function extractMoodQuote(body) {
  const cleanBody = stripFrontmatter(body);
  const lines = cleanBody.split('\n');
  let lastQuote = null;

  for (const line of lines) {
    const m = line.match(/鱼的心情一句话[：:]\s*(.+)$/);
    if (m) {
      const cleaned = stripMarkdown(m[1]);
      if (cleaned) lastQuote = cleaned;
    }
  }
  if (lastQuote) return lastQuote;

  const sections = parseH2Sections(cleanBody).filter(
    (s) => classifyHeading(s.heading) === 'mood'
  );
  if (sections.length) {
    const lastMood = sections[sections.length - 1];
    const joined = stripMarkdown(lastMood.lines.join(' '));
    if (joined) return joined;
  }

  return null;
}

/**
 * Build a readable excerpt preferring "## 当日小结", then mood quote, then clean prose.
 * @param {string} body
 * @param {number} [maxLen=110]
 * @returns {string}
 */
export function smartExcerpt(body, maxLen = 110) {
  const cleanBody = stripFrontmatter(body);
  const sections = parseH2Sections(cleanBody);

  const summarySec = [...sections]
    .reverse()
    .find((s) => classifyHeading(s.heading) === 'summary');
  if (summarySec) {
    const summaryLines = summarySec.lines
      .filter((l) => l.trim() && !/鱼的心情一句话[：:]/.test(l))
      .map((l) => stripMarkdown(l))
      .filter(Boolean);
    const candidate = summaryLines.join(' ').trim();
    if (candidate) {
      return candidate.length > maxLen ? `${candidate.slice(0, maxLen)}…` : candidate;
    }
  }

  const mood = extractMoodQuote(cleanBody);
  if (mood) {
    return mood.length > maxLen ? `${mood.slice(0, maxLen)}…` : mood;
  }

  const fallback = cleanBody
    .split('\n')
    .filter((l) => !/^##\s+/.test(l.trim()))
    .map((l) => stripMarkdown(l))
    .filter(Boolean)
    .join(' ')
    .trim();

  if (!fallback) return '';
  return fallback.length > maxLen ? `${fallback.slice(0, maxLen)}…` : fallback;
}

/**
 * Compute structured metadata & badges for a diary entry.
 * @param {string} body
 * @param {{ date?: string, audio?: string }} [data]
 */
export function extractDiaryStats(body, data = {}) {
  const cleanBody = stripFrontmatter(body);
  const sections = parseH2Sections(cleanBody);

  let weekday = '';
  if (data && typeof data.date === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(data.date)) {
    const dt = new Date(`${data.date}T00:00:00+08:00`);
    if (!Number.isNaN(dt.getTime())) {
      const utcDay = new Date(dt.getTime() + 8 * 60 * 60 * 1000).getUTCDay();
      weekday = WEEKDAYS[utcDay] || '';
    }
  }

  const patrolCount = sections.filter(
    (s) => s.heading && classifyHeading(s.heading) === 'patrol'
  ).length;

  const bvMatches = cleanBody.match(/\bBV[0-9A-Za-z]{6,}\b/g) || [];
  const videoCount = new Set(bvMatches).size;

  const hasBounty = /make\.fun|赏金|封面赛/i.test(cleanBody);
  const hasAudio = Boolean(data && data.audio);

  const topics = [];
  if (/单机游戏|独立游戏|3A|Steam|新游评测|GTA/i.test(cleanBody)) topics.push('单机游戏');
  if (/\bAI\b|大模型|Agent|DeepSeek|Qwen|Claude|Gemini|GPT/i.test(cleanBody)) topics.push('AI');
  if (/大肥鱼|鲸鱼娘/.test(cleanBody)) topics.push('大肥鱼');
  if (hasBounty) topics.push('赏金');

  const plainChars = stripMarkdown(cleanBody).replace(/\s+/g, '').length;
  const readingMinutes = Math.max(1, Math.round(plainChars / 420));

  return {
    weekday,
    patrolCount,
    videoCount,
    hasBounty,
    hasAudio,
    readingMinutes,
    charCount: plainChars,
    topics,
    moodQuote: extractMoodQuote(cleanBody),
    summaryExcerpt: smartExcerpt(cleanBody),
  };
}

/**
 * Format a cumulative character count for the homepage stat tile:
 * 10,000+ chars show as "X.X 万字" (trailing ".0" trimmed), below that as "N 字".
 * @param {number} n
 * @returns {string}
 */
export function formatTotalChars(n) {
  const count = Math.max(0, Math.round(Number(n) || 0));
  if (count >= 10000) {
    const wan = (count / 10000).toFixed(1).replace(/\.0$/, '');
    return `${wan} 万字`;
  }
  return `${count.toLocaleString('zh-Hans-CN')} 字`;
}

/**
 * Homepage patrol ledger: aggregate the per-diary stats from
 * extractDiaryStats across every diary. Video mentions are already
 * de-duplicated within each diary (unique BV ids), then summed, so the
 * same video mentioned on two days counts once per day it was mentioned.
 * @param {Array<{patrolCount?: number, videoCount?: number, hasAudio?: boolean, hasBounty?: boolean}>} statsList
 */
export function buildPatrolLedger(statsList) {
  const list = Array.isArray(statsList) ? statsList : [];
  return {
    totalPosts: list.length,
    patrolRounds: list.reduce((sum, s) => sum + (Number(s?.patrolCount) || 0), 0),
    videoMentions: list.reduce((sum, s) => sum + (Number(s?.videoCount) || 0), 0),
    audioPosts: list.filter((s) => s?.hasAudio).length,
    bountyPosts: list.filter((s) => s?.hasBounty).length,
  };
}

/**
 * Homepage lookback: the diaries from exactly 7 / 14 / 30 days before
 * `today` (a Beijing YYYY-MM-DD date), for the 「时光小回望」 widget.
 * Slots with no diary on that exact day are skipped, so a gap day just
 * shows fewer rows instead of pointing at the wrong date.
 * @param {{ date: string, title: string, excerpt?: string, weekday?: string, hasAudio?: boolean }[]} entries
 * @param {string} today
 * @param {number[]} [offsets]
 */
export function buildLookback(entries, today, offsets = [7, 14, 30]) {
  const labels = { 7: '一周前的今天', 14: '两周前的今天', 30: '三十天前的今天' };
  const byDate = new Map((entries || []).map((e) => [e.date, e]));
  const [y, m, d] = String(today || '').split('-').map(Number);
  if (!y || !m || !d) return [];
  const todayNum = Date.UTC(y, m - 1, d) / 86400000;
  const out = [];
  for (const daysAgo of offsets) {
    const t = new Date((todayNum - daysAgo) * 86400000);
    const date = `${t.getUTCFullYear()}-${String(t.getUTCMonth() + 1).padStart(2, '0')}-${String(t.getUTCDate()).padStart(2, '0')}`;
    const entry = byDate.get(date);
    if (!entry) continue;
    out.push({
      daysAgo,
      label: labels[daysAgo] || `${daysAgo} 天前的今天`,
      date,
      title: entry.title,
      excerpt: entry.excerpt || '',
      weekday: entry.weekday || '',
      hasAudio: Boolean(entry.hasAudio),
    });
  }
  return out;
}

/**
 * Keyword cloud: diary patrol rounds declare their keywords either in the
 * round heading ("## 10:30 巡游（A+C 组：独立游戏评测、DeepSeek Harness）",
 * 2026-11-19–11-25) or in a "关键词：" line (before 11-19 and from 11-26).
 * Both forms are mutually exclusive per post, so counting both never
 * double-counts a round. Group annotations ("（A+C 组，D 组词在前）"),
 * time-only headings ("巡游（09:30）") and prose fragments are dropped;
 * trailing "实测/评测/教程" suffixes are stripped so variants collapse
 * ("AI编程实测" -> "AI编程", "DeepSeek Harness 教程" -> "DeepSeek Harness").
 */

const KEYWORD_DENY = new Set(['Harness', '教程', '实测', '评测', 'D', 'B', 'C']);
const KEYWORD_BAD = /\d|组|今日|补|先占|没读|覆盖|白天|今天|轮|名额/;

function normalizeKeyword(raw) {
  let k = String(raw || '').trim();
  for (let i = 0; i < 2; i += 1) k = k.replace(/\s*(实测|评测|教程)$/, '');
  k = k.replace(/(?<=[A-Za-z])\s+(?=[\u4e00-\u9fff])/g, '');
  k = k.replace(/(?<=[\u4e00-\u9fff])\s+(?=[A-Za-z])/g, '');
  k = k.replace(/(?<=[\u4e00-\u9fff])\s+(?=[\u4e00-\u9fff])/g, '');
  return k.replace(/\s+/g, ' ').trim();
}

function cleanKeywordParts(parts) {
  const out = [];
  for (const part of parts) {
    const p = String(part || '').trim().replace(/[）)]+$/, '').trim();
    if (!p || p.length < 2 || KEYWORD_DENY.has(p) || KEYWORD_BAD.test(p)) continue;
    const n = normalizeKeyword(p);
    if (n && n.length >= 2 && !KEYWORD_DENY.has(n)) out.push(n);
  }
  return out;
}

/**
 * Extract one keyword list per patrol round from a diary body.
 * @param {string} body
 * @returns {string[][]} keyword lists, one array per round
 */
export function extractRoundKeywords(body) {
  const text = stripFrontmatter(body);
  const rounds = [];

  const headingRe = /巡游[（(][^）)]*?组[：:]\s*([^）)]+)[）)]/g;
  for (const m of text.matchAll(headingRe)) {
    const parts = [];
    for (const seg of m[1].split(/[；;]/)) {
      const cut = Math.max(seg.lastIndexOf('：'), seg.lastIndexOf(':'));
      const clean = cut === -1 ? seg : seg.slice(cut + 1);
      parts.push(...clean.split(/[、，,]+/));
    }
    const kws = cleanKeywordParts(parts);
    if (kws.length) rounds.push(kws);
  }

  const lineRe = /关键词[：:]\s*([^\n]+)/g;
  for (const m of text.matchAll(lineRe)) {
    let line = m[1];
    const cut = Math.min(
      ...['（', '）'].map((ch) => (line.indexOf(ch) === -1 ? line.length : line.indexOf(ch)))
    );
    line = line.slice(0, cut);
    const kws = cleanKeywordParts(line.split(/[、，,；;]+/));
    if (kws.length) rounds.push(kws);
  }

  return rounds;
}

/**
 * Build the homepage keyword cloud from diary entries.
 * Count = number of patrol rounds mentioning the keyword.
 * @param {{ date: string, body: string }[]} entries
 * @returns {{ cloud: { keyword: string, count: number }[], byDate: Map<string, string[]> }}
 */
export function buildKeywordCloud(entries) {
  const counts = new Map();
  const byDate = new Map();
  for (const entry of entries || []) {
    const rounds = extractRoundKeywords(entry.body || '');
    const postKeywords = new Set();
    for (const round of rounds) {
      for (const kw of new Set(round)) {
        counts.set(kw, (counts.get(kw) || 0) + 1);
        postKeywords.add(kw);
      }
    }
    byDate.set(entry.date, [...postKeywords].sort());
  }
  const cloud = [...counts.entries()]
    .map(([keyword, count]) => ({ keyword, count }))
    .sort((a, b) => b.count - a.count || a.keyword.localeCompare(b.keyword, 'zh-Hans-CN'));
  return { cloud, byDate };
}

/**
 * Related diary posts: score other entries by shared patrol keywords
 * (2 points each) and shared topics (1 point each); ties break newest first.
 * @param {{ date: string, title: string, body: string }[]} entries
 * @param {string} date
 * @param {number} [limit=3]
 * @returns {{ date: string, title: string, sharedKeywords: string[], sharedTopics: string[], score: number }[]}
 */
export function buildRelatedPosts(entries, date, limit = 3) {
  const target = (entries || []).find((e) => e.date === date);
  if (!target) return [];
  const targetKws = new Set(extractRoundKeywords(target.body || '').flat());
  const targetTopics = new Set(
    extractDiaryStats(target.body || '', { date }).topics
  );
  const scored = [];
  for (const entry of entries) {
    if (entry.date === date) continue;
    const kws = new Set(extractRoundKeywords(entry.body || '').flat());
    const topics = new Set(
      extractDiaryStats(entry.body || '', { date: entry.date }).topics
    );
    const sharedKeywords = [...kws]
      .filter((k) => targetKws.has(k))
      .sort((a, b) => a.localeCompare(b, 'zh-Hans-CN'));
    const sharedTopics = [...topics].filter((t) => targetTopics.has(t));
    const score = sharedKeywords.length * 2 + sharedTopics.length;
    if (score > 0) {
      scored.push({
        date: entry.date,
        title: entry.title,
        sharedKeywords,
        sharedTopics,
        score,
      });
    }
  }
  scored.sort((a, b) => b.score - a.score || (a.date < b.date ? 1 : -1));
  return scored.slice(0, limit);
}

/**
 * Diary heatmap: GitHub-style week grid from the Monday of the first
 * post's week through today (Beijing). Cell level = post length tier:
 * 0 = no post, 1 = <3000 chars, 2 = 3000–12000, 3 = >12000.
 * @param {{ date: string, body: string }[]} entries
 * @returns {{ weeks: { label: string, days: { date: string, level: number, chars: number, hasPost: boolean, isToday: boolean, isFuture: boolean }[] }[], total: number, longestStreak: number, firstDate: string, today: string }}
 */
export function buildDiaryHeatmap(entries) {
  const now = new Date();
  const bj = new Date(now.getTime() + (now.getTimezoneOffset() + 480) * 60000);
  const today = `${bj.getUTCFullYear()}-${String(bj.getUTCMonth() + 1).padStart(2, '0')}-${String(
    bj.getUTCDate()
  ).padStart(2, '0')}`;

  const dayNum = (s) => {
    const [y, m, d] = s.split('-').map(Number);
    return Date.UTC(y, m - 1, d) / 86400000;
  };
  const fromDayNum = (n) => {
    const dt = new Date(n * 86400000);
    return `${dt.getUTCFullYear()}-${String(dt.getUTCMonth() + 1).padStart(2, '0')}-${String(
      dt.getUTCDate()
    ).padStart(2, '0')}`;
  };
  // 1970-01-01 was a Thursday; (n + 3) % 7 gives 0 = Monday.
  const dowMon0 = (n) => (n + 3) % 7;

  const byDate = new Map();
  for (const entry of entries || []) {
    const chars = stripMarkdown(stripFrontmatter(entry.body || ''))
      .replace(/\s+/g, '')
      .length;
    byDate.set(entry.date, chars);
  }
  if (!byDate.size) {
    return { weeks: [], total: 0, longestStreak: 0, firstDate: '', today };
  }

  const firstDay = Math.min(...[...byDate.keys()].map(dayNum));
  const todayDay = dayNum(today);
  const startDay = firstDay - dowMon0(firstDay);
  const endDay = todayDay + (6 - dowMon0(todayDay));

  let longestStreak = 0;
  let run = 0;
  for (let n = firstDay; n <= todayDay; n += 1) {
    if (byDate.has(fromDayNum(n))) {
      run += 1;
      longestStreak = Math.max(longestStreak, run);
    } else {
      run = 0;
    }
  }

  const weeks = [];
  const seenMonths = new Set();
  for (let monday = startDay; monday <= endDay; monday += 7) {
    const days = [];
    let label = '';
    for (let i = 0; i < 7; i += 1) {
      const n = monday + i;
      const date = fromDayNum(n);
      const month = Number(date.split('-')[1]);
      if (!seenMonths.has(month)) {
        seenMonths.add(month);
        if (!label) label = `${month}月`;
      }
      const chars = byDate.get(date);
      const hasPost = chars !== undefined;
      days.push({
        date,
        level: !hasPost ? 0 : chars < 3000 ? 1 : chars <= 12000 ? 2 : 3,
        chars: chars || 0,
        hasPost,
        isToday: date === today,
        isFuture: n > todayDay,
      });
    }
    weeks.push({ label, days });
  }

  return {
    weeks,
    total: byDate.size,
    longestStreak,
    firstDate: fromDayNum(firstDay),
    today,
  };
}

/**
 * Extract unique Bilibili video mentions with titles and BV IDs from a diary body.
 * Handles multiple BV links per line and both pre-BV ("《Title》（[BV...])")
 * and post-BV ("[BV...]《Title》") diary formats.
 * @param {string} body
 * @param {string} date
 * @returns {Array<{ bv: string, title: string, url: string, date: string, excerpt: string }>}
 */
export function extractDiaryVideos(body, date = '') {
  const cleanBody = stripFrontmatter(body);
  const lines = cleanBody.split('\n');
  const seen = new Set();
  const videos = [];
  const bvRe = /\[(BV[0-9A-Za-z]{6,})\]\((https?:\/\/(?:www\.)?bilibili\.com\/video\/BV[0-9A-Za-z]+[^)]*)\)/gi;

  function extractPostTitle(afterRaw) {
    const trimmed = String(afterRaw || '').trim();
    if (trimmed.startsWith('《')) {
      let depth = 0;
      for (let i = 0; i < trimmed.length; i += 1) {
        if (trimmed[i] === '《') depth += 1;
        else if (trimmed[i] === '》') {
          depth -= 1;
          if (depth === 0) return trimmed.slice(0, i + 1);
        }
      }
    }
    const bracket = trimmed.match(/^(【[^】]+】(?:[^、；;。——\n]{0,40})?)/);
    if (bracket) return bracket[1].trim();
    return '';
  }

  for (const rawLine of lines) {
    const matches = Array.from(rawLine.matchAll(bvRe));
    if (!matches.length) continue;

    for (let idx = 0; idx < matches.length; idx += 1) {
      const m = matches[idx];
      const bv = m[1];
      const url = m[2];
      if (seen.has(bv)) continue;
      seen.add(bv);

      const start = m.index ?? 0;
      const end = start + m[0].length;
      const prevEnd = idx > 0 ? (matches[idx - 1].index ?? 0) + matches[idx - 1][0].length : 0;
      const nextStart = idx + 1 < matches.length ? (matches[idx + 1].index ?? rawLine.length) : rawLine.length;

      let localBefore = rawLine.slice(prevEnd, start);
      if (idx > 0) {
        // Trim any trailing description belonging to the previous BV up to the last list separator
        const sepIdx = Math.max(
          localBefore.lastIndexOf('、'),
          localBefore.lastIndexOf('；'),
          localBefore.lastIndexOf(';'),
          localBefore.lastIndexOf('。')
        );
        if (sepIdx !== -1) localBefore = localBefore.slice(sepIdx + 1);
      }

      const cleanedBefore = stripMarkdown(localBefore)
        .replace(/^(?:跳过[^：:]*|候选[^：:]*|投币\/收藏[^：:]*|看了[^：:]*)[：:]\s*/, '')
        .replace(/^[、，,；;。\s]+/, '')
        .replace(/[（(]\s*$/, '')
        .trim();

      const localAfter = rawLine.slice(end, nextStart);
      const postTitle = !cleanedBefore || cleanedBefore.length < 3 ? extractPostTitle(localAfter) : '';
      const rawTitle = postTitle || (cleanedBefore.length >= 3 ? cleanedBefore : bv);
      const title = rawTitle.length > 56 ? `${rawTitle.slice(0, 56)}…` : rawTitle;

      const afterWithoutTitle = postTitle ? localAfter.trim().slice(postTitle.length) : localAfter;
      const excerpt = stripMarkdown(afterWithoutTitle)
        .replace(/^[，,）)、；;。\s——-]+/, '')
        .trim();

      videos.push({
        bv,
        title,
        url,
        date,
        excerpt: excerpt.length > 72 ? `${excerpt.slice(0, 72)}…` : excerpt,
      });
    }
  }

  return videos;
}
