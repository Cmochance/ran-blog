'use client';

// 首页「巡游小账本」小挂件（Liquid Glass 版）。
// Hold 动词：外层冷蓝渐变（heydamir Low tide / Aurora field 冷蓝组）
// 衬底，内层 GlassCard（blur 4、tint 0.72）承四格累计数；数字由
// Astro 在构建时从全部日记的 extractDiaryStats 汇总、经 props 传进
// 岛屿（client:visible，滚到才水合），每天同步重建自动更新。
// 视频数是每篇内按 BV 号去重后相加（同一视频隔天再提到会再记一次）。
import { GlassCard } from '@/components/liquid-glass/glass-card';

export interface PatrolLedgerGlassProps {
  totalPosts: number;
  patrolRounds: number;
  videoMentions: number;
  audioPosts: number;
  bountyPosts: number;
}

export function PatrolLedgerGlass({
  totalPosts = 0,
  patrolRounds = 0,
  videoMentions = 0,
  audioPosts = 0,
  bountyPosts = 0,
}: PatrolLedgerGlassProps) {
  if (!totalPosts) return null;

  const cells = [
    { icon: '🌊', value: patrolRounds, unit: '轮', label: '记下的巡游' },
    { icon: '🎬', value: videoMentions, unit: '条', label: '日记里提到的视频' },
    { icon: '🎧', value: audioPosts, unit: '篇', label: '有播音的日记' },
    { icon: '🏆', value: bountyPosts, unit: '篇', label: '聊到赏金的日记' },
  ];

  return (
    <div
      data-patrol-ledger-glass
      className="patrol-ledger-glass-wrap relative mb-5 overflow-hidden rounded-[24px] bg-gradient-to-r from-sky-200/70 via-blue-100/60 to-cyan-100/60 p-2 dark:from-sky-900/50 dark:via-indigo-900/45 dark:to-cyan-900/40"
    >
      <GlassCard blur={4} tint={0.72} className="rounded-[20px] px-5 py-4">
        <section className="patrol-ledger patrol-ledger-glass" aria-label="巡游小账本">
          <div className="patrol-ledger-head">
            <h2 className="section-title">巡游小账本</h2>
            <span className="patrol-ledger-note">
              从 {totalPosts} 篇日记里一笔一笔数出来的，每天同步自动更新
            </span>
          </div>
          <dl className="patrol-ledger-grid">
            {cells.map((cell) => (
              <div key={cell.label} className="patrol-ledger-cell">
                <dt className="patrol-ledger-label">
                  <span aria-hidden="true">{cell.icon}</span> {cell.label}
                </dt>
                <dd className="patrol-ledger-value">
                  {cell.value.toLocaleString('zh-Hans-CN')}
                  <span className="patrol-ledger-unit">{cell.unit}</span>
                </dd>
              </div>
            ))}
          </dl>
        </section>
      </GlassCard>
    </div>
  );
}

export default PatrolLedgerGlass;
