'use client';

import { useEffect, useState } from 'react';
import { GlassTabs, type GlassTabOption } from '@/components/liquid-glass/glass-tabs';

type FilterValue = 'all' | 'audio' | 'AI' | '大肥鱼' | '赏金';

const FILTER_OPTIONS: readonly GlassTabOption<FilterValue>[] = [
  { value: 'all', label: '全部' },
  { value: 'audio', label: '有播音' },
  { value: 'AI', label: 'AI' },
  { value: '大肥鱼', label: '大肥鱼' },
  { value: '赏金', label: '赏金' },
];

export function DiaryFilterBar() {
  const [filter, setFilter] = useState<FilterValue>('all');
  const [keyword, setKeyword] = useState('');

  // 关键词云（KeywordCloud.astro）发来的筛选：事件 + #past-posts 的
  // data-keyword-filter 属性双通道，云先点、栏后水合也不会丢。
  useEffect(() => {
    const container = document.getElementById('past-posts');
    const initial = container?.getAttribute('data-keyword-filter') || '';
    if (initial) setKeyword(initial);
    const onKeyword = (e: Event) => {
      const kw = (e as CustomEvent<{ keyword: string }>).detail?.keyword || '';
      setKeyword(kw);
    };
    window.addEventListener('ran:keyword-filter', onKeyword);
    return () => window.removeEventListener('ran:keyword-filter', onKeyword);
  }, []);

  useEffect(() => {
    const container = document.getElementById('past-posts');
    const countEl = document.getElementById('filter-count');
    const emptyEl = document.getElementById('filter-empty');
    if (!container) return;

    const cards = Array.from(container.querySelectorAll<HTMLElement>('.post-row'));
    let shown = 0;

    for (const card of cards) {
      const topics = (card.getAttribute('data-topics') || '').split(',').filter(Boolean);
      const keywords = (card.getAttribute('data-keywords') || '').split(',').filter(Boolean);
      const hasAudio = card.getAttribute('data-has-audio') === '1';
      const topicMatch =
        filter === 'all' ||
        (filter === 'audio' ? hasAudio : topics.includes(filter));
      const keywordMatch = keyword === '' || keywords.includes(keyword);
      const match = topicMatch && keywordMatch;
      card.hidden = !match;
      if (match) shown += 1;
    }

    if (countEl) countEl.textContent = `共 ${shown} 篇`;
    if (emptyEl) emptyEl.hidden = shown > 0;
  }, [filter, keyword]);

  return (
    <div className="filter-bar mb-4 overflow-x-auto py-1" role="region" aria-label="按关键词筛选往期日记">
      <GlassTabs
        aria-label="往期日记分类筛选"
        size="md"
        value={filter}
        onValueChange={setFilter}
        options={FILTER_OPTIONS}
        highlightClassName="bg-white/95 dark:bg-sky-400/25"
      />
    </div>
  );
}

export default DiaryFilterBar;
