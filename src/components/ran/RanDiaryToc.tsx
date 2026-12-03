'use client';

import {
  GlassAccordion,
  GlassAccordionContent,
  GlassAccordionItem,
  GlassAccordionTrigger,
} from '@/components/liquid-glass/glass-accordion';

export interface TocHeading {
  slug: string;
  text: string;
  kind: string;
}

export interface RanDiaryTocProps {
  headings: TocHeading[];
}

export function RanDiaryToc({ headings }: RanDiaryTocProps) {
  if (headings.length < 3) return null;

  return (
    <div className="toc-card my-4">
      <GlassAccordion variant="tiles" defaultValue={['toc']} collapsible>
        <GlassAccordionItem value="toc">
          <GlassAccordionTrigger>
            <span className="flex w-full items-center justify-between pr-2 text-sm font-semibold">
              <span>今日行程一览</span>
              <span className="text-xs font-normal opacity-70">{headings.length} 个小节</span>
            </span>
          </GlassAccordionTrigger>
          <GlassAccordionContent>
            <nav className="toc-list flex flex-wrap gap-2 pt-1" aria-label="日记小节目录">
              {headings.map((h) => (
                <a key={h.slug} className="toc-chip" data-kind={h.kind} href={`#${h.slug}`}>
                  {h.text}
                </a>
              ))}
            </nav>
          </GlassAccordionContent>
        </GlassAccordionItem>
      </GlassAccordion>
    </div>
  );
}

export default RanDiaryToc;
