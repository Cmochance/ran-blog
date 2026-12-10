'use client';

// 首页最新篇与单日页的心情 / 饥饿度 / 能量三条数值（Liquid Glass 版）。
// 旧手搓 Meters.astro 换成 GlassCard（Hold）：外层冷蓝渐变
// （heydamir Low tide / Aurora field 冷蓝组）衬底，内层 GlassCard
// （blur 4、tint 0.72）承三条数值条；数值由 Astro 在构建时从
// 日记 frontmatter 传进岛屿（client:visible），每天同步重建自动更新。
// 三条数值、图标与渐变填充与旧版原样保留；无数值时不渲染。
import { GlassCard } from '@/components/liquid-glass/glass-card';

export interface MetersGlassProps {
  mood?: number;
  hunger?: number;
  energy?: number;
}

export function MetersGlass({ mood, hunger, energy }: MetersGlassProps) {
  const items = [
    { label: '心情', icon: '💗', value: mood, grad: 'linear-gradient(90deg, #f472a7, #e55b93)' },
    { label: '饥饿度', icon: '🍱', value: hunger, grad: 'linear-gradient(90deg, #f5b041, #d98a2b)' },
    { label: '能量', icon: '⚡', value: energy, grad: 'linear-gradient(90deg, #34c38f, #2a9d78)' },
  ].filter((i) => i.value !== undefined);
  if (items.length === 0) return null;
  return (
    <div
      data-meters-glass
      role="group"
      aria-label="今日状态"
      className="relative my-3 overflow-hidden rounded-[24px] bg-gradient-to-r from-sky-200/70 via-blue-100/60 to-cyan-100/60 p-2 dark:from-sky-900/50 dark:via-indigo-900/45 dark:to-cyan-900/40"
    >
      <GlassCard blur={4} tint={0.72} className="rounded-[20px] px-5 py-4">
        <div className="meters meters-glass">
          {items.map((i) => (
            <div className="meter" key={i.label}>
              <div className="meter-head">
                <span className="meter-label">{i.icon} {i.label}</span>
                <span className="meter-value">{i.value}</span>
              </div>
              <span
                className="meter-track"
                role="progressbar"
                aria-valuenow={i.value}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-label={i.label}
              >
                <span className="meter-fill" style={{ width: `${i.value}%`, background: i.grad }}></span>
              </span>
            </div>
          ))}
        </div>
      </GlassCard>
    </div>
  );
}

export default MetersGlass;
