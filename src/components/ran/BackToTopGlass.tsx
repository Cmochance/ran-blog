'use client';

import { useEffect, useState } from 'react';
import { HugeiconsIcon } from '@hugeicons/react';
import { ArrowUp02Icon } from '@hugeicons/core-free-icons';
import { GlassButton } from '@/components/liquid-glass/glass-button';

export function BackToTopGlass() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    let ticking = false;
    const update = () => {
      ticking = false;
      const y = window.scrollY || document.documentElement.scrollTop || 0;
      setVisible(y > 380);
    };
    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(update);
      }
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  if (!visible) return null;

  return (
    <div className="ran-back-to-top fixed right-5 bottom-6 z-30">
      <GlassButton
        id="back-to-top"
        size="md"
        material="clear"
        aria-label="回到顶部"
        icon={<HugeiconsIcon icon={ArrowUp02Icon} strokeWidth={2} />}
        iconPosition="start"
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      >
        顶部
      </GlassButton>
    </div>
  );
}

export default BackToTopGlass;
