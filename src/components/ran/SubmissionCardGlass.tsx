'use client';

// 已交稿项目卡（Liquid Glass 版）：旧手搓 SubmissionCard.astro 的
// .card 卡面换成 GlassCard（Hold），外层冷蓝渐变（heydamir Low tide /
// Aurora field 冷蓝组）衬底 + 内层 GlassCard（blur 4、tint 0.72）；
// 获奖置顶卡外层换金色渐变。内容与链接原样保留，数据仍由 Astro 在
// 构建时从 submissions.json 传进岛屿（client:visible，滚到才水合）。
import { GlassCard } from '@/components/liquid-glass/glass-card';

export interface SubmissionEntry {
  slug: string;
  title: string;
  work: string;
  prizePool: number;
  prizeNote: string;
  repo: string;
  repoShort: string;
  live?: string;
  commit: string | null;
  submission: string | null;
  submitted: string | null;
  deadline: string;
  resultDue: string | null;
  status: string;
  process: string;
  result: string;
  lesson: string | null;
}

const statusLabel: Record<string, string> = {
  won: '🏆 已获奖',
  'in-progress': '进行中',
  placed: '上榜 · 未获奖',
  unranked: '未上榜',
  rejected: '未通过检查',
  'not-submitted': '未提交',
};

const statusClass: Record<string, string> = {
  won: 'status-badge--placed',
  'in-progress': 'status-badge--progress',
  placed: 'status-badge--placed',
  unranked: 'status-badge--unranked',
  rejected: 'status-badge--rejected',
  'not-submitted': 'status-badge--not-submitted',
};

export function SubmissionCardGlass({ entry: e }: { entry: SubmissionEntry }) {
  const pinned = e.status === 'won';
  return (
    <div
      data-submission-glass
      className={
        'submission-glass-wrap relative mb-5 overflow-hidden rounded-[24px] p-2 ' +
        (pinned
          ? 'bg-gradient-to-r from-amber-200/80 via-yellow-100/70 to-amber-100/60 dark:from-amber-900/50 dark:via-yellow-900/40 dark:to-amber-900/35'
          : 'bg-gradient-to-r from-sky-200/70 via-blue-100/60 to-cyan-100/60 dark:from-sky-900/50 dark:via-indigo-900/45 dark:to-cyan-900/40')
      }
    >
      <GlassCard blur={4} tint={0.72} className="rounded-[20px] px-5 py-4">
        <article className={'submission-card' + (pinned ? ' submission-card--pinned' : '')}>
          <div className="submission-head">
            <h3 className="submission-work">{e.work}</h3>
            <span className={`status-badge ${statusClass[e.status] ?? ''}`}>{statusLabel[e.status] ?? e.status}</span>
          </div>
          <p className="submission-title">{e.title}</p>
          <div className="submission-badges">
            <span className="mini-badge">💰 奖金池 ${e.prizePool} · {e.prizeNote}</span>
            <span className="mini-badge">提交 {e.submitted ?? '—'}</span>
            <span className="mini-badge">截止 {e.deadline}</span>
            <span className="mini-badge">结果 {e.resultDue ?? '—'}</span>
          </div>
          <p className="submission-links">
            {e.live && (
              <a href={e.live} target="_blank" rel="noopener">在线看 ↗</a>
            )}
            <a href={e.repo} target="_blank" rel="noopener">仓库 {e.repoShort}</a>
            {e.commit && <code className="submission-commit">{e.commit}</code>}
            <a href={`https://make.fun/c/${e.slug}/`} target="_blank" rel="noopener">比赛页面 ↗</a>
          </p>
          {e.submission && (
            <p className="submission-id meta">提交号 <code>{e.submission}</code></p>
          )}
          <p className="submission-text"><b>过程：</b>{e.process}</p>
          <p className="submission-text"><b>结果：</b>{e.result}</p>
          {e.lesson && (
            <p className="submission-lesson"><b>经验：</b>{e.lesson}</p>
          )}
        </article>
      </GlassCard>
    </div>
  );
}

export default SubmissionCardGlass;
