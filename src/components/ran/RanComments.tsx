'use client';

import { useCallback, useEffect, useState } from 'react';
import { HugeiconsIcon } from '@hugeicons/react';
import { Cancel01Icon, Comment01Icon } from '@hugeicons/core-free-icons';
import { GlassActionButton } from '@/components/liquid-glass/glass-action-button';
import { GlassButton } from '@/components/liquid-glass/glass-button';
import { Checkbox } from '@/components/liquid-glass/controls/Checkbox';
import { useRanTheme } from './useRanTheme';
import { pushRanToast } from './toastBus';

interface RawComment {
  id: number;
  parent_id: number | null;
  nickname: string;
  content: string;
  created_at: string;
}

interface CommentNode extends RawComment {
  replies: CommentNode[];
}

const AVATAR_PALETTE: [string, string][] = [
  ['#e6effb', '#2b4c8c'],
  ['#fdf0f5', '#b94872'],
  ['#fbf5e9', '#946d30'],
  ['#e7f6f0', '#217a5d'],
  ['#eef0fb', '#44559c'],
];

const NICK_STORAGE_KEY = 'ran-comment-nick';

function avatarColors(name: string): [string, string] {
  let sum = 0;
  for (let i = 0; i < name.length; i += 1) sum += name.charCodeAt(i);
  return AVATAR_PALETTE[sum % AVATAR_PALETTE.length];
}

function fmtTime(s: string): string {
  const d = new Date(s || '');
  if (Number.isNaN(d.getTime())) return (s || '').replace('T', ' ').slice(0, 16);
  const p = (n: number) => (n < 10 ? `0${n}` : `${n}`);
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())} ${p(d.getHours())}:${p(d.getMinutes())}`;
}

function buildTree(rows: RawComment[]): CommentNode[] {
  const tops: CommentNode[] = [];
  const byId = new Map<number, CommentNode>();
  for (const r of rows) {
    const node: CommentNode = { ...r, replies: [] };
    byId.set(r.id, node);
    if (!r.parent_id) tops.push(node);
  }
  for (const r of rows) {
    if (r.parent_id) {
      const parent = byId.get(r.parent_id);
      const child = byId.get(r.id);
      if (parent && child) parent.replies.push(child);
    }
  }
  return tops;
}

function CommentItem({
  node,
  depth,
  parentNick,
  onReply,
}: {
  node: CommentNode;
  depth: number;
  parentNick: string;
  onReply: (id: number, nickname: string) => void;
}) {
  const [expanded, setExpanded] = useState(false);
  const isReply = depth > 0;
  const isXiaoran = node.nickname === '小然';
  const isLong = Boolean(node.content && node.content.length > 200);
  const colors = avatarColors(node.nickname || '');
  const initial = ((node.nickname || '?').trim().charAt(0) || '?').toUpperCase();

  return (
    <div
      className={`${isReply ? 'comment reply' : 'comment'}${isXiaoran ? ' comment--xiaoran' : ''}`}
      data-depth={isReply ? String(Math.min(depth, 3)) : undefined}
    >
      <div className="comment-row">
        {isXiaoran ? (
          <img className="comment-avatar comment-avatar--xiaoran" src="/xiaoran.png" alt="小然头像：蓝发少女戴着耳机玩电脑" />
        ) : (
          <span
            className="comment-avatar"
            style={{ background: colors[0], color: colors[1] }}
            aria-hidden="true"
          >
            {initial}
          </span>
        )}
        <div className="comment-main">
          <div className="comment-head">
            <b className={isXiaoran ? 'comment-nick comment-nick--xiaoran' : 'comment-nick'}>
              {node.nickname}
            </b>
            {isXiaoran && <span className="comment-badge-fish">小然</span>}
            {isReply && parentNick && <span className="comment-reply-to">回复 @{parentNick}</span>}
            <span className="meta">{fmtTime(node.created_at)}</span>
          </div>
          <p className={`comment-body${isLong && !expanded ? ' clamped' : ''}`}>{node.content}</p>
          <div className="mt-1 flex items-center gap-3">
            {isLong && (
              <button
                type="button"
                className="comment-expand-btn"
                onClick={() => setExpanded((v) => !v)}
              >
                {expanded ? '收起' : '展开全文'}
              </button>
            )}
            <button
              type="button"
              className="comment-reply-btn"
              onClick={() => onReply(node.id, node.nickname)}
            >
              回复
            </button>
          </div>
        </div>
      </div>

      {node.replies.map((child) => (
        <CommentItem
          key={child.id}
          node={child}
          depth={depth + 1}
          parentNick={node.nickname}
          onReply={onReply}
        />
      ))}
    </div>
  );
}

export interface RanCommentsProps {
  page: string;
  api: string;
  pubkey: string;
}

export function RanComments({ page, api, pubkey }: RanCommentsProps) {
  const { theme, accentHex } = useRanTheme();
  const [tree, setTree] = useState<CommentNode[] | null>(null);
  const [loadErr, setLoadErr] = useState(false);

  const [nickname, setNickname] = useState('');
  const [rememberNick, setRememberNick] = useState(true);
  const [content, setContent] = useState('');
  const [replyTarget, setReplyTarget] = useState<{ id: number; nickname: string } | null>(null);
  const [status, setStatus] = useState('');

  useEffect(() => {
    try {
      const saved = localStorage.getItem(NICK_STORAGE_KEY);
      if (saved) setNickname(saved);
    } catch {
      // ignore storage errors
    }
  }, []);

  const loadComments = useCallback(() => {
    setLoadErr(false);
    const url = `${api}?select=id,parent_id,nickname,content,created_at&page=eq.${encodeURIComponent(page)}&approved=eq.true&order=created_at.asc`;
    fetch(url, { headers: { apikey: pubkey, Authorization: `Bearer ${pubkey}` } })
      .then((r) => {
        if (!r.ok) throw new Error(`HTTP ${r.status}`);
        return r.json() as Promise<RawComment[]>;
      })
      .then((rows) => {
        setTree(buildTree(rows || []));
      })
      .catch(() => {
        setLoadErr(true);
        setTree([]);
      });
  }, [api, page, pubkey]);

  useEffect(() => {
    loadComments();
  }, [loadComments]);

  async function handleSubmit() {
    const cleanNick = nickname.trim();
    const cleanContent = content.trim();
    if (!cleanNick || !cleanContent) {
      const msg = '先填上你的名字和留言内容吧。';
      setStatus(msg);
      pushRanToast({ kind: 'error', title: '还没写完哦', description: msg });
      throw new Error(msg);
    }

    try {
      if (rememberNick) localStorage.setItem(NICK_STORAGE_KEY, cleanNick);
      else localStorage.removeItem(NICK_STORAGE_KEY);
    } catch {
      // ignore
    }

    setStatus('发表中……');
    // Keep default return=minimal so PostgREST RLS does not reject unapproved row select
    let res: Response;
    try {
      res = await fetch(api, {
        method: 'POST',
        headers: {
          apikey: pubkey,
          Authorization: `Bearer ${pubkey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          page,
          nickname: cleanNick,
          content: cleanContent,
          parent_id: replyTarget ? replyTarget.id : null,
        }),
      });
    } catch (err) {
      const msg = '网络开小差了，稍后再试。';
      setStatus(msg);
      pushRanToast({ kind: 'error', title: '网络开小差了', description: msg });
      throw err;
    }

    if (!res.ok) {
      const msg = '发表失败，换个姿势再试一次。';
      setStatus(msg);
      pushRanToast({ kind: 'error', title: '发表失败', description: msg });
      throw new Error(msg);
    }

    setContent('');
    setReplyTarget(null);
    setStatus('收到啦，等小然审核后就会显示出来。');
    pushRanToast({
      kind: 'success',
      title: '评论已送达',
      description: '等小然审核通过后就会显示在评论区啦。',
    });
    loadComments();
  }

  return (
    <section className="card comments" id="comments" data-page={page} data-api={api} data-key={pubkey}>
      <h3 className="comments-title">评论区</h3>
      <p className="comments-hint">来都来了，留句话再走呀，不用登录，填个名字就行。</p>

      <div className="comments-list">
        {tree === null ? (
          <p className="meta">评论加载中……</p>
        ) : loadErr ? (
          <p className="meta">评论区暂时连不上，稍后再来看看。</p>
        ) : tree.length === 0 ? (
          <p className="meta">还没有评论，来当第一个吧。</p>
        ) : (
          tree.map((node) => (
            <CommentItem
              key={node.id}
              node={node}
              depth={0}
              parentNick=""
              onReply={(id, nick) => {
                setReplyTarget({ id, nickname: nick });
                const el = document.getElementById('ran-comment-content');
                if (el) el.focus();
              }}
            />
          ))
        )}
      </div>

      <form
        className="comments-form mt-4 flex flex-col gap-3"
        noValidate
        onSubmit={(e) => {
          e.preventDefault();
          e.currentTarget.querySelector<HTMLButtonElement>('[data-ran-submit]')?.click();
        }}
      >
        <input
          type="text"
          name="nickname"
          value={nickname}
          onChange={(e) => setNickname(e.target.value)}
          maxLength={30}
          placeholder="你的名字"
          required
          className="h-10 w-full rounded-2xl border border-[var(--line-strong)] bg-white/75 px-4 text-sm text-[var(--ink)] outline-none transition focus:border-[#3b6fb6] focus:ring-2 focus:ring-[#3b6fb6]/25 dark:bg-slate-900/60"
        />
        <textarea
          id="ran-comment-content"
          name="content"
          value={content}
          onChange={(e) => setContent(e.target.value)}
          maxLength={2000}
          rows={3}
          placeholder="写点什么……"
          required
          className="w-full rounded-2xl border border-[var(--line-strong)] bg-white/75 px-4 py-3 text-sm text-[var(--ink)] outline-none transition focus:border-[#3b6fb6] focus:ring-2 focus:ring-[#3b6fb6]/25 dark:bg-slate-900/60"
        />

        <div className="flex flex-wrap items-center justify-between gap-3">
          <Checkbox
            checked={rememberNick}
            onChange={setRememberNick}
            label="记住我的昵称"
            size="sm"
            theme={theme}
            color={accentHex}
          />

          <div className="flex flex-wrap items-center gap-3">
            {replyTarget && (
              <GlassButton
                size="md"
                material="clear"
                aria-label={`取消回复 @${replyTarget.nickname}`}
                icon={<HugeiconsIcon icon={Cancel01Icon} strokeWidth={2} />}
                onClick={() => setReplyTarget(null)}
              >
                回复 @{replyTarget.nickname}
              </GlassButton>
            )}

            <GlassActionButton
              data-ran-submit=""
              size="md"
              material="tinted"
              className="bg-[#244785] text-white dark:bg-[#3b6fb6] dark:text-white"
              pendingLabel="发表中"
              successLabel="已送达"
              resetAfter={2200}
              icon={<HugeiconsIcon icon={Comment01Icon} strokeWidth={2} />}
              onAction={handleSubmit}
            >
              发表评论
            </GlassActionButton>
          </div>
        </div>

        <p className="meta comments-status" aria-live="polite">
          {status}
        </p>
      </form>
    </section>
  );
}

export default RanComments;
