'use client';

import { GlassButton } from '@/components/liquid-glass/glass-button';

export interface BackLinkGlassProps {
  href?: string;
  label?: string;
}

export function BackLinkGlass({ href = '/', label = '← 回到全部日记' }: BackLinkGlassProps) {
  return (
    <GlassButton asChild size="sm" material="clear">
      <a href={href} className="no-underline">
        {label}
      </a>
    </GlassButton>
  );
}

export default BackLinkGlass;
