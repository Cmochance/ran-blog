import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { extractDiaryStats, extractDiaryVideos } from '../utils/diary.mjs';

export interface SearchRecord {
  value: string;
  label: string;
  description: string;
  href: string;
  keywords: string[];
}

export interface SearchIndexPayload {
  diaries: SearchRecord[];
  videos: SearchRecord[];
  audio: SearchRecord[];
  bounty: SearchRecord[];
}

export const GET: APIRoute = async () => {
  const posts = await getCollection('diary');
  posts.sort((a, b) => (a.data.date < b.data.date ? 1 : -1));

  const diaries: SearchRecord[] = [];
  const videos: SearchRecord[] = [];
  const audio: SearchRecord[] = [];
  const bounty: SearchRecord[] = [];
  const seenBv = new Set<string>();

  for (const post of posts) {
    const body = post.body || '';
    const { date, title, mood, energy } = post.data;
    const stats = extractDiaryStats(body, post.data);
    const href = `/diary/${date}/`;
    const metaParts = [date, stats.weekday, stats.videoCount ? `${stats.videoCount} 条视频` : ''].filter(Boolean);
    const diaryRecord: SearchRecord = {
      value: `diary:${date}`,
      label: title,
      description: `${metaParts.join(' · ')} — ${stats.summaryExcerpt}`,
      href,
      keywords: [
        date,
        stats.weekday,
        ...stats.topics,
        stats.hasAudio ? '播音 音频' : '',
        mood !== undefined ? `心情 ${mood}` : '',
        energy !== undefined ? `能量 ${energy}` : '',
        stats.summaryExcerpt,
        stats.moodQuote || '',
      ].filter(Boolean),
    };

    diaries.push(diaryRecord);

    if (stats.hasAudio) {
      audio.push({
        ...diaryRecord,
        value: `audio:${date}`,
        description: `🎧 小然播音 · ${date}${stats.weekday ? ` ${stats.weekday}` : ''} — ${stats.summaryExcerpt}`,
      });
    }

    if (stats.hasBounty) {
      bounty.push({
        ...diaryRecord,
        value: `bounty:${date}`,
        description: `🏆 赏金动态 · ${date}${stats.weekday ? ` ${stats.weekday}` : ''} — ${stats.summaryExcerpt}`,
      });
    }

    for (const v of extractDiaryVideos(body, date)) {
      if (seenBv.has(v.bv)) continue;
      seenBv.add(v.bv);
      videos.push({
        value: `video:${v.bv}`,
        label: v.title,
        description: `${v.date} · ${v.bv}${v.excerpt ? ` · ${v.excerpt}` : ''}`,
        href,
        keywords: [v.bv, v.date, title, ...stats.topics, v.excerpt].filter(Boolean),
      });
    }
  }

  const payload: SearchIndexPayload = { diaries, videos, audio, bounty };
  return new Response(JSON.stringify(payload), {
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
  });
};
