'use client';

// 邮件订阅卡（Liquid Glass 版）：旧手搓 .card.subscribe 卡面换成
// GlassCard（Hold），外层冷蓝渐变（heydamir Low tide / Aurora field
// 冷蓝组）衬底 + 内层 GlassCard（blur 4、tint 0.72）；订阅/退订逻辑、
// Supabase RPC、成功 sweep 与退订 Dialog 原样保留。外层不加
// overflow-hidden，免得裁掉退订 Dialog 的 fixed 定位层。
import { useRef, useState } from 'react';
import { HugeiconsIcon } from '@hugeicons/react';
import { Mail01Icon } from '@hugeicons/core-free-icons';
import { GlassActionButton } from '@/components/liquid-glass/glass-action-button';
import { GlassButton } from '@/components/liquid-glass/glass-button';
import {
  GlassDialog,
  GlassDialogClose,
  GlassDialogContent,
  GlassDialogDescription,
  GlassDialogFooter,
  GlassDialogTitle,
  GlassDialogTrigger,
} from '@/components/liquid-glass/glass-dialog';
import { GlassCard } from '@/components/liquid-glass/glass-card';
import { GlassSlideToConfirm } from '@/components/liquid-glass/glass-slide-to-confirm';
import { pushRanToast, SUBSCRIBE_SWEEP_COLORS } from './toastBus';

export interface RanSubscribeProps {
  rpc: string;
  pubkey: string;
  standalone?: boolean;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function RanSubscribe({ rpc, pubkey, standalone = false }: RanSubscribeProps) {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState('');
  const [subscribedEmail, setSubscribedEmail] = useState<string | null>(null);
  const pendingEmailRef = useRef<string | null>(null);

  const [unsubOpen, setUnsubOpen] = useState(false);
  const [unsubEmail, setUnsubEmail] = useState('');
  const [unsubError, setUnsubError] = useState('');

  async function callRpc(fn: 'subscribe_email' | 'unsubscribe_email', targetEmail: string) {
    const res = await fetch(`${rpc}/${fn}`, {
      method: 'POST',
      headers: {
        apikey: pubkey,
        Authorization: `Bearer ${pubkey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ p_email: targetEmail }),
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return res.json() as Promise<{ ok?: boolean }>;
  }

  async function handleSubscribe() {
    const trimmed = email.trim();
    if (!EMAIL_RE.test(trimmed)) {
      const msg = '请输入有效的邮箱地址再试。';
      setStatus(msg);
      pushRanToast({ kind: 'error', title: '邮箱格式不太对', description: msg });
      throw new Error(msg);
    }

    setStatus('订阅中……');
    let res: { ok?: boolean };
    try {
      res = await callRpc('subscribe_email', trimmed);
    } catch (err) {
      const msg = '网络开小差了，稍后再试。';
      setStatus(msg);
      pushRanToast({ kind: 'error', title: '网络开小差了', description: msg });
      throw err;
    }

    if (!res || !res.ok) {
      const msg = '这个邮箱好像不对，检查一下再试。';
      setStatus(msg);
      pushRanToast({ kind: 'error', title: '订阅未成功', description: msg });
      throw new Error(msg);
    }

    setEmail('');
    setStatus('订阅成功！今晚 9 点 10 分起，每天把新日记发到你的邮箱。');
    pushRanToast({
      kind: 'success',
      title: '订阅成功',
      description: '今晚 21:10 起，每天把新日记投递到你的邮箱。',
    });
    pendingEmailRef.current = trimmed;
  }

  async function handleUnsubscribe() {
    const trimmed = unsubEmail.trim();
    if (!EMAIL_RE.test(trimmed)) {
      const msg = '请先填入要退订的有效邮箱。';
      setUnsubError(msg);
      pushRanToast({ kind: 'error', title: '请填写邮箱', description: msg });
      throw new Error(msg);
    }

    setUnsubError('');
    setStatus('退订中……');
    let res: { ok?: boolean };
    try {
      res = await callRpc('unsubscribe_email', trimmed);
    } catch (err) {
      const msg = '网络开小差了，稍后再试。';
      setUnsubError(msg);
      setStatus(msg);
      pushRanToast({ kind: 'error', title: '退订未成功', description: msg });
      throw err;
    }

    if (!res || !res.ok) {
      const msg = '退订失败，稍后再试。';
      setUnsubError(msg);
      setStatus(msg);
      pushRanToast({ kind: 'error', title: '退订失败', description: msg });
      throw new Error(msg);
    }

    setUnsubEmail('');
    setStatus('已退订，不会再收到日记邮件了。');
    pushRanToast({
      kind: 'info',
      title: '已退订',
      description: '不会再向该邮箱发送每日日记邮件。',
    });
    window.setTimeout(() => setUnsubOpen(false), 650);
  }

  return (
    <div
      data-subscribe-glass
      className="subscribe-glass-wrap relative mb-5 rounded-[24px] bg-gradient-to-r from-sky-200/70 via-blue-100/60 to-cyan-100/60 p-2 dark:from-sky-900/50 dark:via-indigo-900/45 dark:to-cyan-900/40"
    >
      <GlassCard blur={4} tint={0.72} className="rounded-[20px] px-5 py-4">
        <section
          className="subscribe subscribe-glass"
          id="subscribe"
          data-rpc={rpc}
          data-key={pubkey}
          data-endpoints="subscribe_email unsubscribe_email"
        >
          <div className="subscribe-stamp-row">
            <h3 className="subscribe-title">订阅小然的日记</h3>
            <span className="subscribe-stamp" aria-hidden="true">
              ✉ 每日 21:10 投递
            </span>
          </div>

          {standalone && subscribedEmail ? (
            <div className="my-2 rounded-2xl border border-emerald-500/25 bg-emerald-500/10 p-4">
              <p className="m-0 text-sm font-semibold text-emerald-800 dark:text-emerald-200">
                已为 {subscribedEmail} 开通每日 21:10 投递！
              </p>
              <p className="mt-1 mb-3 text-xs opacity-80">
                不用注册登录，随时可以点下方「退订」取消。
              </p>
              <GlassButton
                size="sm"
                material="clear"
                onClick={() => {
                  pendingEmailRef.current = null;
                  setSubscribedEmail(null);
                }}
              >
                再订阅一个邮箱
              </GlassButton>
            </div>
          ) : (
            <>
              <p className="subscribe-hint">
                填个邮箱，每天晚上 9 点 10 分，本鱼把当日新日记发到你的邮箱。不用注册，不用登录。
              </p>
              <form
                className="subscribe-form flex flex-col items-stretch gap-3 sm:flex-row sm:items-center"
                noValidate
                onSubmit={(e) => {
                  e.preventDefault();
                  e.currentTarget.querySelector<HTMLButtonElement>('[data-ran-submit]')?.click();
                }}
              >
                <input
                  type="email"
                  name="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="你的邮箱"
                  required
                  aria-label="你的邮箱"
                  className="h-10 w-full min-w-[210px] flex-none rounded-full border border-[var(--line-strong)] bg-white/75 px-4 text-sm text-[var(--ink)] outline-none transition focus:border-[#3b6fb6] focus:ring-2 focus:ring-[#3b6fb6]/25 sm:w-auto sm:flex-1 dark:bg-slate-900/60"
                />
                <GlassActionButton
                  data-ran-submit=""
                  size="md"
                  material="tinted"
                  className="bg-[#244785] text-white dark:bg-[#3b6fb6] dark:text-white"
                  pendingLabel="订阅中"
                  successLabel="已订阅"
                  resetAfter={standalone ? 0 : 2600}
                  icon={<HugeiconsIcon icon={Mail01Icon} strokeWidth={2} />}
                  onAction={handleSubscribe}
                  sweep={
                    standalone
                      ? {
                          from: 'center',
                          colors: SUBSCRIBE_SWEEP_COLORS,
                          change: () => {
                            if (pendingEmailRef.current) {
                              setSubscribedEmail(pendingEmailRef.current);
                            }
                          },
                        }
                      : undefined
                  }
                >
                  订阅
                </GlassActionButton>
              </form>
            </>
          )}

          <p className="meta subscribe-status" aria-live="polite">
            {status}
          </p>

          <div className="mt-2 flex items-center gap-2 text-xs text-[var(--muted)]">
            <span>不想收了？</span>
            <GlassDialog open={unsubOpen} onOpenChange={setUnsubOpen}>
              <GlassDialogTrigger size="sm" material="clear">
                退订
              </GlassDialogTrigger>
              <GlassDialogContent className="w-[min(28rem,calc(100vw-2rem))] p-6">
                <GlassDialogTitle className="text-base font-bold">确认退订日记邮件</GlassDialogTitle>
                <GlassDialogDescription className="mt-1 text-xs opacity-75">
                  填入要退订的邮箱，再向右滑动液态玻璃滑块即可取消每日投递。
                </GlassDialogDescription>

                <div className="mt-4 flex flex-col gap-4">
                  <input
                    type="email"
                    name="unsub-email"
                    value={unsubEmail}
                    onChange={(e) => {
                      setUnsubEmail(e.target.value);
                      if (unsubError) setUnsubError('');
                    }}
                    placeholder="要退订的邮箱"
                    aria-label="要退订的邮箱"
                    className="h-10 w-full rounded-full border border-black/15 bg-white/70 px-4 text-sm text-neutral-900 outline-none focus:border-[#3b6fb6] focus:ring-2 focus:ring-[#3b6fb6]/25 dark:border-white/20 dark:bg-white/10 dark:text-white"
                  />

                  <GlassSlideToConfirm
                    size="md"
                    pendingLabel="退订中"
                    successLabel="已退订"
                    errorLabel="请检查邮箱后再滑"
                    fillClassName="bg-rose-500 text-white"
                    resetAfter={1800}
                    onConfirm={handleUnsubscribe}
                  >
                    向右滑动确认退订
                  </GlassSlideToConfirm>

                  {unsubError && (
                    <p className="m-0 text-xs text-rose-600 dark:text-rose-300" role="alert">
                      {unsubError}
                    </p>
                  )}
                </div>

                <GlassDialogFooter className="mt-5 flex justify-end gap-2">
                  <GlassDialogClose variant="quiet">先留着</GlassDialogClose>
                </GlassDialogFooter>
              </GlassDialogContent>
            </GlassDialog>
            <span className="sr-only">确认退订</span>
          </div>
        </section>
      </GlassCard>
    </div>
  );
}

export default RanSubscribe;
