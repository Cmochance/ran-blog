'use client';

import { useEffect } from 'react';
import { GlassToaster } from '@/components/liquid-glass/glass-toast';

export function GlassToasterHost() {
  useEffect(() => {
    let cancelled = false;
    const triggerRefresh = () => {
      if (cancelled) return;
      window.dispatchEvent(new Event('resize'));
    };

    if ('fonts' in document && document.fonts?.ready) {
      document.fonts.ready.then(triggerRefresh).catch(() => {});
    }

    document.addEventListener('astro:page-load', triggerRefresh);
    return () => {
      cancelled = true;
      document.removeEventListener('astro:page-load', triggerRefresh);
    };
  }, []);

  return (
    <GlassToaster
      side="top"
      align="end"
      title="小然消息"
      labels={{ less: '收起', clear: '清空' }}
      aria-label="页面通知"
    />
  );
}

export default GlassToasterHost;
