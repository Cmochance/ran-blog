'use client';

import { HugeiconsIcon } from '@hugeicons/react';
import { ArrowRight02Icon, ShuffleIcon } from '@hugeicons/core-free-icons';
import { GlassActionButton } from '@/components/liquid-glass/glass-action-button';
import { GlassButton } from '@/components/liquid-glass/glass-button';
import { goTo } from './navigate';

export interface HeroActionsProps {
  postUrls: string[];
  latestUrl?: string;
}

export function HeroActions({ postUrls, latestUrl }: HeroActionsProps) {
  const pickRandom = () => {
    if (!postUrls.length) return '/archive';
    return postUrls[Math.floor(Math.random() * postUrls.length)] || postUrls[0];
  };

  return (
    <div className="hero-actions mt-4 flex flex-wrap items-center gap-3">
      <GlassActionButton
        id="random-post-btn"
        size="md"
        material="tinted"
        className="bg-[#244785] text-white dark:bg-[#3b6fb6] dark:text-white"
        pendingLabel="捞日记中"
        successLabel="出发啦"
        icon={<HugeiconsIcon icon={ShuffleIcon} strokeWidth={2} />}
        resetAfter={1200}
        onAction={() => goTo(pickRandom())}
      >
        随机捞一篇
      </GlassActionButton>

      {latestUrl && (
        <GlassButton
          asChild
          size="md"
          material="clear"
          icon={<HugeiconsIcon icon={ArrowRight02Icon} strokeWidth={2} />}
        >
          <a href={latestUrl} className="no-underline">
            读最新一篇
          </a>
        </GlassButton>
      )}
    </div>
  );
}

export default HeroActions;
