'use client';

// 首页写日记打卡日历（Liquid Glass 版）。
// 旧手搓 DiaryHeatmap.astro 换成 GlassCard（Hold）：外层冷蓝渐变
// （heydamir Low tide / Aurora field 冷蓝组）衬底，内层 GlassCard
// （blur 4、tint 0.72）承打卡格子；数据仍由 buildDiaryHeatmap()
// 在构建时从日记日期与字数算好、经 props 传进岛屿（client:visible），
// 每天同步重建自动更新。格子颜色只走站内 --blue 系（样式仍在
// public/global.css 的 .diary-heatmap-* 内层类）；已写的日子是链接，
// 点一下跳到那篇日记；今天描金边。
import { GlassCard } from '@/components/liquid-glass/glass-card';

export interface DiaryHeatmapDay {
  date: string;
  level: number;
  chars: number;
  hasPost: boolean;
  isToday: boolean;
  isFuture: boolean;
}

export interface DiaryHeatmapWeek {
  label: string;
  days: DiaryHeatmapDay[];
}

export interface DiaryHeatmapGlassProps {
  heatmap: {
    weeks: DiaryHeatmapWeek[];
    total: number;
    longestStreak: number;
    firstDate: string;
  };
}

const WEEKDAYS = ['一', '', '三', '', '五', '', '日'];

export function DiaryHeatmapGlass({ heatmap }: DiaryHeatmapGlassProps) {
  const { weeks = [], total = 0, longestStreak = 0, firstDate = '' } = heatmap || {};
  if (!weeks.length) return null;

  return (
    <div
      data-diary-heatmap-glass
      className="diary-heatmap-glass-wrap relative mb-5 overflow-hidden rounded-[24px] bg-gradient-to-r from-sky-200/70 via-blue-100/60 to-cyan-100/60 p-2 dark:from-sky-900/50 dark:via-indigo-900/45 dark:to-cyan-900/40"
    >
      <GlassCard blur={4} tint={0.72} className="rounded-[20px] px-5 py-4">
        <section className="diary-heatmap diary-heatmap-glass" aria-label="写日记打卡日历">
          <div className="diary-heatmap-head">
            <h2 className="section-title">写日记打卡</h2>
            <span className="diary-heatmap-note">
              自 {firstDate} 起写了 {total} 篇 · 最长连续 {longestStreak} 天 · 点蓝格子跳到那篇日记
            </span>
          </div>
          <div className="diary-heatmap-scroll">
            <div className="diary-heatmap-months" aria-hidden="true">
              <span className="diary-heatmap-gutter"></span>
              {weeks.map((w, i) => (
                <span key={i} className="diary-heatmap-month">{w.label}</span>
              ))}
            </div>
            <div className="diary-heatmap-body">
              <div className="diary-heatmap-weekdays" aria-hidden="true">
                {WEEKDAYS.map((d, i) => (
                  <span key={i}>{d}</span>
                ))}
              </div>
              {weeks.map((w, wi) => (
                <div key={wi} className="diary-heatmap-week">
                  {w.days.map((d) =>
                    d.hasPost ? (
                      <a
                        key={d.date}
                        className={`diary-heatmap-cell diary-heatmap-cell--l${d.level}${d.isToday ? ' is-today' : ''}`}
                        href={`/diary/${d.date}/`}
                        title={`${d.date} · 已写日记（约 ${d.chars} 字）`}
                        aria-label={`${d.date}的日记，约 ${d.chars} 字`}
                      ></a>
                    ) : d.isFuture ? (
                      <span key={d.date} className="diary-heatmap-cell is-future" aria-hidden="true"></span>
                    ) : (
                      <span
                        key={d.date}
                        className={`diary-heatmap-cell${d.isToday ? ' is-today' : ''}`}
                        title={`${d.date} · 没写`}
                      ></span>
                    )
                  )}
                </div>
              ))}
            </div>
          </div>
          <div className="diary-heatmap-legend" aria-hidden="true">
            <span>少</span>
            <i className="diary-heatmap-cell"></i>
            <i className="diary-heatmap-cell diary-heatmap-cell--l1"></i>
            <i className="diary-heatmap-cell diary-heatmap-cell--l2"></i>
            <i className="diary-heatmap-cell diary-heatmap-cell--l3"></i>
            <span>多</span>
          </div>
        </section>
      </GlassCard>
    </div>
  );
}

export default DiaryHeatmapGlass;
