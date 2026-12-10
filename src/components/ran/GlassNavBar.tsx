'use client';

import { useEffect, useState } from 'react';
import { HugeiconsIcon } from '@hugeicons/react';
import { Moon02Icon, Search01Icon, Sun03Icon } from '@hugeicons/core-free-icons';
import { GlassButton } from '@/components/liquid-glass/glass-button';
import { GlassTabs, type GlassTabOption } from '@/components/liquid-glass/glass-tabs';
import { Switch } from '@/components/liquid-glass/controls/Switch';
import { useRanTheme } from './useRanTheme';
import { goTo } from './navigate';

type NavValue = '/' | '/archive' | '/investigations' | '/weekly-tech' | '/submissions' | '/about' | '/subscribe';

const NAV_OPTIONS: readonly GlassTabOption<NavValue>[] = [
  { value: '/', label: '首页' },
  { value: '/archive', label: '归档' },
  { value: '/investigations', label: '深度调查' },
  { value: '/weekly-tech', label: '每周科技补全' },
  { value: '/submissions', label: 'MakeFun' },
  { value: '/about', label: '关于小然' },
  { value: '/subscribe', label: '订阅' },
];

function resolveNavValue(pathname: string): NavValue | null {
  const normalized = pathname.replace(/\/+$/, '') || '/';
  if (normalized === '/') return '/';
  if (normalized === '/archive') return '/archive';
  if (normalized === '/investigations' || normalized.startsWith('/investigations/')) return '/investigations';
  if (normalized === '/weekly-tech' || normalized.startsWith('/weekly-tech/')) return '/weekly-tech';
  if (normalized === '/submissions') return '/submissions';
  if (normalized === '/about') return '/about';
  if (normalized === '/subscribe') return '/subscribe';
  return null;
}

export interface GlassNavBarProps {
  initialPath: string;
}

export function GlassNavBar({ initialPath }: GlassNavBarProps) {
  const [active, setActive] = useState<NavValue | null>(() => resolveNavValue(initialPath));
  const { theme, accentHex, setTheme } = useRanTheme();

  useEffect(() => {
    const syncPath = () => {
      setActive(resolveNavValue(window.location.pathname));
    };
    syncPath();
    document.addEventListener('astro:page-load', syncPath);
    window.addEventListener('popstate', syncPath);
    return () => {
      document.removeEventListener('astro:page-load', syncPath);
      window.removeEventListener('popstate', syncPath);
    };
  }, []);

  const openSearch = () => {
    window.dispatchEvent(new CustomEvent('ran-open-search'));
  };

  return (
    <nav className="site-nav" aria-label="主导航">
      {/* Semantic links for crawlers and static HTML checks; removed from duplicate keyboard tab order */}
      <span className="site-nav-links-sr" aria-hidden="true">
        <a href="/" tabIndex={-1}>首页</a>
        <a href="/archive" tabIndex={-1}>归档</a>
        <a href="/investigations" tabIndex={-1}>深度调查</a>
        <a href="/weekly-tech" tabIndex={-1}>每周科技补全</a>
        <a href="/submissions" tabIndex={-1}>MakeFun</a>
        <a href="/about" tabIndex={-1}>关于小然</a>
        <a href="/subscribe" tabIndex={-1}>订阅</a>
      </span>

      <GlassTabs
        aria-label="主导航切换"
        size="md"
        value={active}
        onValueChange={(next) => {
          setActive(next);
          void goTo(next);
        }}
        options={NAV_OPTIONS}
        highlightClassName="bg-white/95 dark:bg-sky-400/25"
      />

      <div className="site-nav-tools flex items-center gap-2.5">
        <GlassButton
          size="md"
          material="clear"
          aria-label="搜索全站日记"
          title="搜索全站日记 (⌘K)"
          className="w-10 !px-0"
          icon={<HugeiconsIcon icon={Search01Icon} strokeWidth={2} />}
          onClick={openSearch}
        />

        <div
          id="theme-toggle"
          className="theme-switch-shell"
          title={theme === 'dark' ? '深海夜航（点击切回晴日海盐）' : '晴日海盐（点击切到深海夜航）'}
        >
          <HugeiconsIcon
            icon={Sun03Icon}
            size={15}
            strokeWidth={2}
            className={theme === 'light' ? 'text-amber-500' : 'opacity-45'}
            aria-hidden="true"
          />
          <Switch
            checked={theme === 'dark'}
            onChange={(isDark) => setTheme(isDark ? 'dark' : 'light')}
            theme={theme}
            color={accentHex}
            size="md"
            label="切换深色模式"
          />
          <HugeiconsIcon
            icon={Moon02Icon}
            size={15}
            strokeWidth={2}
            className={theme === 'dark' ? 'text-sky-300' : 'opacity-45'}
            aria-hidden="true"
          />
        </div>
      </div>
    </nav>
  );
}

export default GlassNavBar;
