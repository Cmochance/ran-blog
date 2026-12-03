import { toast } from '@/components/liquid-glass/glass-toast';

export type RanToastKind = 'default' | 'success' | 'error' | 'info';

export interface RanToastPayload {
  title: string;
  description?: string;
  kind?: RanToastKind;
}

export function pushRanToast({ title, description, kind = 'default' }: RanToastPayload): void {
  if (typeof window === 'undefined') return;
  const options = description ? { description } : undefined;
  if (kind === 'success') {
    toast.success(title, options);
  } else if (kind === 'error') {
    toast.error(title, options);
  } else if (kind === 'info') {
    toast.info(title, options);
  } else {
    toast(title, options);
  }
}

export const SUBSCRIBE_SWEEP_COLORS = ['#1d6b57', '#2a9d78', '#5ecfa8', '#c8f7e6'] as const;
