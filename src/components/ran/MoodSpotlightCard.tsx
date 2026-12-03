'use client';

import { GlassBadge } from '@/components/liquid-glass/glass-badge';
import { GlassCard } from '@/components/liquid-glass/glass-card';

export function LatestGlassBadge() {
  return (
    <GlassBadge className="bg-[#244785] text-white dark:bg-[#4e87d6] dark:text-white">
      最新
    </GlassBadge>
  );
}

export interface MoodSpotlightCardProps {
  label?: string;
  quote: string;
}

export function MoodSpotlightCard({ label = '鱼的心情', quote }: MoodSpotlightCardProps) {
  return (
    <div className="relative my-3 overflow-hidden rounded-[24px] bg-gradient-to-r from-sky-200/70 via-amber-100/60 to-pink-200/60 p-2 dark:from-sky-900/50 dark:via-indigo-900/45 dark:to-rose-900/45">
      <GlassCard blur={4} tint={0.72} className="rounded-[20px] px-4 py-3">
        <p className="m-0 text-sm leading-relaxed">
          <span className="signature-hand mr-1.5 text-base font-normal text-[#244785] dark:text-sky-200">
            {label}：
          </span>
          <span>{quote}</span>
        </p>
      </GlassCard>
    </div>
  );
}

export default MoodSpotlightCard;
