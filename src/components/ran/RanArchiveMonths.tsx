'use client';

import {
  GlassAccordion,
  GlassAccordionContent,
  GlassAccordionItem,
  GlassAccordionTrigger,
} from '@/components/liquid-glass/glass-accordion';

export interface ArchiveEntryItem {
  date: string;
  title: string;
  weekday: string;
  hasAudio: boolean;
  mood?: number;
  videoCount: number;
}

export interface ArchiveMonthGroup {
  key: string;
  label: string;
  audioCount: number;
  entries: ArchiveEntryItem[];
}

export function RanArchiveMonths({ groups }: { groups: ArchiveMonthGroup[] }) {
  return (
    <GlassAccordion
      variant="tiles"
      multiple
      defaultValue={groups.map((g) => g.key)}
      className="archive-accordion"
    >
      {groups.map((g) => (
        <GlassAccordionItem key={g.key} value={g.key}>
          <GlassAccordionTrigger>
            <span
              id={`month-${g.key}`}
              className="flex w-full scroll-mt-24 flex-wrap items-center justify-between gap-2 pr-2"
            >
              <span className="archive-month-title text-base font-bold">{g.label}</span>
              <span className="flex items-center gap-2 text-xs font-normal opacity-80">
                <span>{g.entries.length} 篇日记</span>
                {g.audioCount > 0 && <span>· 🎧 {g.audioCount} 篇播音</span>}
              </span>
            </span>
          </GlassAccordionTrigger>
          <GlassAccordionContent>
            <ul className="archive-list archive-timeline">
              {g.entries.map((entry) => (
                <li key={entry.date} className="archive-item">
                  <span className="archive-dot" aria-hidden="true" />
                  <span className="archive-date">{entry.date.slice(5)}</span>
                  {entry.weekday && <span className="archive-weekday">{entry.weekday}</span>}
                  <a className="archive-link" href={`/diary/${entry.date}/`}>
                    {entry.title}
                  </a>
                  <span className="archive-badges">
                    {entry.hasAudio && <span className="mini-badge mini-badge--audio">🎧</span>}
                    {entry.mood !== undefined && (
                      <span className="mini-badge mini-badge--mood">💗 {entry.mood}</span>
                    )}
                    {entry.videoCount > 0 && (
                      <span className="mini-badge">📺 {entry.videoCount}</span>
                    )}
                  </span>
                </li>
              ))}
            </ul>
          </GlassAccordionContent>
        </GlassAccordionItem>
      ))}
    </GlassAccordion>
  );
}

export default RanArchiveMonths;
