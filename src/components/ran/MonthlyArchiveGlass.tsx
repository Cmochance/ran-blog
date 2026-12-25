'use client';

// 首页月度归档入口小挂件（Liquid Glass 版）。
// Hold 动词：外层冷蓝渐变（heydamir Low tide / Aurora field 冷蓝组）
// 衬底，内层 GlassCard（blur 4、tint 0.72）承月份入口；月份与篇数
// 由 Astro 在构建时从日记合集算好、经 props 传进岛屿
// （client:visible，滚到才水合），每天同步重建自动更新。
// 点月份直达归档页对应月份锚点（/archive/#month-YYYY-MM）。
import { GlassCard } from '@/components/liquid-glass/glass-card';

export interface MonthlyArchiveEntry {
  key: string;
  label: string;
  count: number;
  audioCount: number;
}

export interface MonthlyArchiveGlassProps {
  months: MonthlyArchiveEntry[];
  total: number;
}

export function MonthlyArchiveGlass({ months = [], total = 0 }: MonthlyArchiveGlassProps) {
  if (!months.length) return null;

  return (
    <div
      data-monthly-archive-glass
      className="monthly-archive-glass-wrap relative mb-5 overflow-hidden rounded-[24px] bg-gradient-to-r from-sky-200/70 via-blue-100/60 to-cyan-100/60 p-2 dark:from-sky-900/50 dark:via-indigo-900/45 dark:to-cyan-900/40"
    >
      <GlassCard blur={4} tint={0.72} className="rounded-[20px] px-5 py-4">
        <section className="monthly-archive monthly-archive-glass" aria-label="月度归档入口">
          <div className="monthly-archive-head">
            <h2 className="section-title">月度归档</h2>
            <span className="monthly-archive-note">
              共 {months.length} 个月 · {total} 篇日记，点月份直达那一个月的归档
            </span>
            <a className="monthly-archive-all" href="/archive/">
              去归档页看看 →
            </a>
          </div>
          <nav className="monthly-archive-chips" aria-label="按月份进入归档">
            {months.map((m) => (
              <a
                key={m.key}
                className="monthly-archive-chip"
                href={`/archive/#month-${m.key}`}
                aria-label={`${m.label}归档，共 ${m.count} 篇${m.audioCount ? `，其中 ${m.audioCount} 篇有播音` : ''}`}
              >
                <span className="monthly-archive-chip-label">{m.label}</span>
                <span className="monthly-archive-chip-count">{m.count} 篇</span>
                {m.audioCount > 0 && (
                  <span className="monthly-archive-chip-audio">🎧 {m.audioCount}</span>
                )}
              </a>
            ))}
          </nav>
        </section>
      </GlassCard>
    </div>
  );
}

export default MonthlyArchiveGlass;
