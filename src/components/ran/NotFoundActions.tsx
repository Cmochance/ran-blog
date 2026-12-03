'use client';

import { HugeiconsIcon } from '@hugeicons/react';
import { ArchiveIcon, Home01Icon } from '@hugeicons/core-free-icons';
import { GlassActionButton } from '@/components/liquid-glass/glass-action-button';
import { GlassButton } from '@/components/liquid-glass/glass-button';
import { goTo } from './navigate';

export function NotFoundActions() {
  return (
    <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
      <GlassActionButton
        size="md"
        material="tinted"
        className="bg-[#244785] text-white dark:bg-[#3b6fb6] dark:text-white"
        pendingLabel="游回首页"
        successLabel="到家啦"
        icon={<HugeiconsIcon icon={Home01Icon} strokeWidth={2} />}
        resetAfter={1200}
        onAction={() => goTo('/')}
      >
        游回首页
      </GlassActionButton>

      <GlassButton
        asChild
        size="md"
        material="clear"
        icon={<HugeiconsIcon icon={ArchiveIcon} strokeWidth={2} />}
        iconPosition="start"
      >
        <a href="/archive" className="no-underline">
          翻翻月度归档
        </a>
      </GlassButton>
    </div>
  );
}

export default NotFoundActions;
