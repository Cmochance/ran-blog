import { useEffect, useState } from 'react';

export type RanTheme = 'light' | 'dark';

export const RAN_THEME_EVENT = 'ran-theme-change';

export function readRanTheme(): RanTheme {
  if (typeof document === 'undefined') return 'light';
  return document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light';
}

export function applyRanTheme(next: RanTheme): void {
  if (typeof document === 'undefined') return;
  document.documentElement.dataset.theme = next;
  document.documentElement.classList.toggle('dark', next === 'dark');
  document.documentElement.style.colorScheme = next;
  try {
    localStorage.setItem('ran-theme', next);
  } catch {
    // ignore storage errors in private mode
  }
  window.dispatchEvent(new CustomEvent<RanTheme>(RAN_THEME_EVENT, { detail: next }));
}

export function useRanTheme(): { theme: RanTheme; accentHex: string; setTheme: (next: RanTheme) => void } {
  const [theme, setThemeState] = useState<RanTheme>('light');

  useEffect(() => {
    const sync = () => setThemeState(readRanTheme());
    sync();

    const observer = new MutationObserver(sync);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['data-theme', 'class'],
    });

    const onCustom = () => sync();
    window.addEventListener(RAN_THEME_EVENT, onCustom);
    document.addEventListener('astro:after-swap', onCustom);

    return () => {
      observer.disconnect();
      window.removeEventListener(RAN_THEME_EVENT, onCustom);
      document.removeEventListener('astro:after-swap', onCustom);
    };
  }, []);

  const accentHex = theme === 'dark' ? '#7aa7e8' : '#3b6fb6';

  return {
    theme,
    accentHex,
    setTheme: (next: RanTheme) => {
      applyRanTheme(next);
      setThemeState(next);
    },
  };
}
