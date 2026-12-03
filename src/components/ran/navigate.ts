import { navigate } from 'astro:transitions/client';

export function goTo(href: string): Promise<void> {
  if (typeof window === 'undefined') return Promise.resolve();
  if (/^https?:\/\//i.test(href)) {
    window.open(href, '_blank', 'noopener,noreferrer');
    return Promise.resolve();
  }
  return Promise.resolve()
    .then(() => navigate(href))
    .catch(() => {
      window.location.assign(href);
    });
}
