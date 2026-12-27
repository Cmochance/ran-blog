'use client';

// 首页「时光小回望」小挂件（Liquid Glass 版）。
// Hold 动词：外层冷蓝渐变（heydamir Low tide / Aurora field 冷蓝组）
// 衬底，内层 GlassCard（blur 4、tint 0.72）承一周前 / 两周前 /
// 三十天前的今天三篇日记；条目由 Astro 在构建时按北京时间今天
// 算好、经 props 传进岛屿（client:visible，滚到才水合），每天
// 同步重建自动往前滚，那天没写日记的格子直接不出现。
import { GlassCard } from '@/components/liquid-glass/glass-card';

export interface LookbackItem {
  daysAgo: number;
  label: string;
  date: string;
  title: string;
  excerpt?: string;
  weekday?: string;
  hasAudio?: boolean;
}

export function LookbackGlass({ items = [] }: { items?: LookbackItem[] }) {
  if (!items.length) return null;

  return (
    <div
      data-lookback-glass
      className="lookback-glass-wrap relative mb-5 overflow-hidden rounded-[24px] bg-gradient-to-r from-sky-200/70 via-blue-100/60 to-cyan-100/60 p-2 dark:from-sky-900/50 dark:via-indigo-900/45 dark:to-cyan-900/40"
    >
      <GlassCard blur={4} tint={0.72} className="rounded-[20px] px-5 py-4">
        <section className="lookback lookback-glass" aria-label="时光小回望">
          <div className="lookback-head">
            <h2 className="section-title">时光小回望</h2>
            <span className="lookback-note">游回去看看，那几天的然然在忙什么</span>
          </div>
          <ul className="lookback-list">
            {items.map((item) => (
              <li key={item.date}>
                <a className="lookback-row" href={`/diary/${item.date}/`}>
                  <span className="lookback-when">
                    <span className="lookback-label">{item.label}</span>
                    <span className="lookback-date">
                      {item.date}
                      {item.weekday ? ` · ${item.weekday}` : ''}
                      {item.hasAudio ? ' · 🎧' : ''}
                    </span>
                  </span>
                  <span className="lookback-main">
                    <span className="lookback-title">{item.title}</span>
                    {item.excerpt ? (
                      <span className="lookback-excerpt">{item.excerpt}</span>
                    ) : null}
                  </span>
                  <span className="lookback-arrow" aria-hidden="true">→</span>
                </a>
              </li>
            ))}
          </ul>
        </section>
      </GlassCard>
    </div>
  );
}

export default LookbackGlass;
