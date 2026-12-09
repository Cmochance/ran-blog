'use client';

// 首页节气小挂件（Liquid Glass 版）：当前节气 + 距下一节气天数。
// 节气数据由 Astro 在构建时按北京时间算好（getSolarTermInfo），
// 这里只负责展示：外层冷蓝渐变（heydamir Low tide / Aurora field 冷蓝组）
// 衬底，内层 GlassCard（Hold）承内容。每天同步重建自动更新。
import { GlassCard } from '@/components/liquid-glass/glass-card';

export interface SolarTermGlassProps {
  currentName: string;
  currentEmoji: string;
  currentSeason: string;
  currentDesc: string;
  currentDateLabel: string;
  currentEndLabel: string;
  nextName: string;
  nextDateLabel: string;
  daysToNext: number;
  progress: number;
  elapsed: number;
  totalDays: number;
}

export function SolarTermGlass({
  currentName,
  currentEmoji,
  currentSeason,
  currentDesc,
  currentDateLabel,
  currentEndLabel,
  nextName,
  nextDateLabel,
  daysToNext,
  progress,
  elapsed,
  totalDays,
}: SolarTermGlassProps) {
  return (
    <div
      data-solar-term-glass
      role="group"
      aria-label="今日节气"
      className="relative my-3 overflow-hidden rounded-[24px] bg-gradient-to-r from-sky-200/70 via-blue-100/60 to-cyan-100/60 p-2 dark:from-sky-900/50 dark:via-indigo-900/45 dark:to-cyan-900/40"
    >
      <GlassCard blur={4} tint={0.72} className="rounded-[20px] px-5 py-4">
        <div className="solar-term-glass">
          <div className="solar-term-main">
            <span className="solar-term-emoji" aria-hidden="true">{currentEmoji}</span>
            <div className="solar-term-text">
              <p className="solar-term-label">今日节气</p>
              <p className="solar-term-name">
                <span className="signature-hand">{currentName}</span>
                <span className="solar-term-season">· {currentSeason}</span>
              </p>
              <p className="solar-term-desc">{currentDesc}</p>
            </div>
          </div>
          <div className="solar-term-side">
            <p className="solar-term-countdown">
              再过 <b>{daysToNext}</b> 天就是 <b>{nextName}</b>
              <span className="solar-term-next-date">（{nextDateLabel}）</span>
            </p>
            <div
              className="solar-term-progress"
              role="progressbar"
              aria-valuenow={progress}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-label={`本节气已过 ${elapsed} 天，共 ${totalDays} 天`}
            >
              <div className="solar-term-progress-fill" style={{ width: `${progress}%` }}></div>
            </div>
            <p className="solar-term-range">
              {currentName} · {currentDateLabel} – {currentEndLabel} · 已过 {elapsed} / {totalDays} 天
            </p>
          </div>
        </div>
      </GlassCard>
    </div>
  );
}

export default SolarTermGlass;
