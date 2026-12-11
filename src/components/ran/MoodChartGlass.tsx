'use client';

// 首页心情 · 能量历史曲线（Liquid Glass 版）。
// 旧手搓 MoodChart.astro 换成 GlassCard（Hold）：外层冷蓝渐变
// （heydamir Low tide / Aurora field 冷蓝组）衬底，内层 GlassCard
// （blur 4、tint 0.72）承曲线；数据由 Astro 在构建时从日记
// frontmatter 传进岛屿（client:visible），每天同步重建自动更新。
// 平滑曲线、面积渐变、数值点、悬停浮窗与点击直达当日与旧版一致；
// 不足 2 篇含状态记录时不渲染。
import { useState } from 'react';
import { GlassCard } from '@/components/liquid-glass/glass-card';

export interface MoodChartPoint {
  date: string;
  mood?: number;
  energy?: number;
}

export interface MoodChartGlassProps {
  posts: MoodChartPoint[];
}

interface PlotPoint {
  x: number;
  y: number;
  v: number;
  date: string;
  mood?: number;
  energy?: number;
}

const W = 680;
const H = 228;
const L = 36;
const R = 18;
const T = 22;
const B = 32;
const minY = T;
const maxY = H - B;

export function MoodChartGlass({ posts }: MoodChartGlassProps) {
  const [tip, setTip] = useState<{ text: string; left: number; top: number } | null>(null);

  // 只取有心情或能量数值的日期，按日期升序，最近 14 天
  const data = posts
    .filter((p) => p.mood !== undefined || p.energy !== undefined)
    .map((p) => ({ date: p.date, mood: p.mood, energy: p.energy }))
    .sort((a, b) => (a.date < b.date ? -1 : 1))
    .slice(-14);
  if (data.length < 2) return null;

  const n = data.length;
  const px = (i: number) => (n <= 1 ? W / 2 : L + (i * (W - L - R)) / (n - 1));
  const py = (v: number) => T + ((100 - v) / 100) * (H - T - B);
  const clampY = (y: number) => Math.max(minY, Math.min(maxY, y));

  function series(key: 'mood' | 'energy'): PlotPoint[] {
    return data
      .map((d, i) => ({
        x: px(i),
        y: d[key] !== undefined ? py(d[key] as number) : null,
        v: d[key] as number,
        date: d.date,
        mood: d.mood,
        energy: d.energy,
      }))
      .filter((p): p is PlotPoint => p.y !== null);
  }

  function smoothPath(pts: PlotPoint[]): string {
    if (!pts.length) return '';
    if (pts.length === 1) return `M ${pts[0].x.toFixed(1)},${pts[0].y.toFixed(1)}`;
    let d = `M ${pts[0].x.toFixed(1)},${pts[0].y.toFixed(1)}`;
    for (let i = 0; i < pts.length - 1; i++) {
      const p0 = pts[i - 1] || pts[i];
      const p1 = pts[i];
      const p2 = pts[i + 1];
      const p3 = pts[i + 2] || p2;
      const cp1x = p1.x + (p2.x - p0.x) / 6;
      const cp1y = clampY(p1.y + (p2.y - p0.y) / 6);
      const cp2x = p2.x - (p3.x - p1.x) / 6;
      const cp2y = clampY(p2.y - (p3.y - p1.y) / 6);
      d += ` C ${cp1x.toFixed(1)},${cp1y.toFixed(1)} ${cp2x.toFixed(1)},${cp2y.toFixed(1)} ${p2.x.toFixed(1)},${p2.y.toFixed(1)}`;
    }
    return d;
  }

  function areaPath(pts: PlotPoint[]): string {
    if (pts.length < 2) return '';
    const curve = smoothPath(pts);
    const last = pts[pts.length - 1];
    const first = pts[0];
    return `${curve} L ${last.x.toFixed(1)},${maxY.toFixed(1)} L ${first.x.toFixed(1)},${maxY.toFixed(1)} Z`;
  }

  const moodPts = series('mood');
  const energyPts = series('energy');
  const moodCurve = smoothPath(moodPts);
  const energyCurve = smoothPath(energyPts);
  const moodArea = areaPath(moodPts);
  const energyArea = areaPath(energyPts);
  const ticks = [0, 25, 50, 75, 100];
  const shortDate = (d: string) => d.slice(5);

  function show(p: PlotPoint) {
    const parts = [p.date];
    if (p.mood !== undefined) parts.push('心情 ' + p.mood);
    if (p.energy !== undefined) parts.push('能量 ' + p.energy);
    setTip({
      text: parts.join(' · ') + '（点击阅读）',
      left: Math.min(84, Math.max(16, (p.x / W) * 100)),
      top: Math.max(8, (p.y / H) * 100 - 14),
    });
  }

  function renderPoints(pts: PlotPoint[], color: string, labelDy: number, keyPrefix: string) {
    return pts.map((p) => (
      <a
        key={`${keyPrefix}-${p.date}`}
        className="chart-point-link"
        href={`/diary/${p.date}/`}
        aria-label={`${p.date} 心情 ${p.mood ?? '-'} 能量 ${p.energy ?? '-'}`}
        onMouseEnter={() => show(p)}
        onFocus={() => show(p)}
        onMouseLeave={() => setTip(null)}
        onBlur={() => setTip(null)}
      >
        <circle className="point-halo" cx={p.x} cy={p.y} r="9" fill={color} opacity="0" />
        <circle cx={p.x} cy={p.y} r="4.2" fill="#fff" stroke={color} strokeWidth="2.2" />
        <text className="value-label" x={p.x} y={p.y + labelDy} textAnchor="middle" fill={color}>
          {p.v}
        </text>
      </a>
    ));
  }

  return (
    <div
      data-mood-chart-glass
      className="relative mb-5 overflow-hidden rounded-[24px] bg-gradient-to-r from-sky-200/70 via-blue-100/60 to-cyan-100/60 p-2 dark:from-sky-900/50 dark:via-indigo-900/45 dark:to-cyan-900/40"
    >
      <GlassCard blur={4} tint={0.72} className="rounded-[20px] px-5 py-4">
        <section className="mood-chart-glass">
          <div className="mood-chart-head">
            <div>
              <h2 className="mood-chart-title">心情 · 能量小曲线</h2>
              <p className="mood-chart-hint">
                展示最近 {data.length} 篇含状态记录的日记（满分 100），点击圆点可直达当日
              </p>
            </div>
            <div className="mood-chart-legend">
              <span>
                <i style={{ background: '#e57399' }}></i>心情
              </span>
              <span>
                <i style={{ background: '#2a9d78' }}></i>能量
              </span>
            </div>
          </div>
          <div className="mood-chart-wrap">
            <div
              className="mood-tooltip"
              hidden={!tip}
              role="status"
              aria-live="polite"
              style={tip ? { left: `${tip.left}%`, top: `${tip.top}%` } : undefined}
            >
              {tip?.text}
            </div>
            <svg className="mood-chart" viewBox={`0 0 ${W} ${H}`} role="img" aria-label="心情与能量历史曲线图">
              <defs>
                <linearGradient id="mood-area-grad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#e57399" stopOpacity="0.24" />
                  <stop offset="100%" stopColor="#e57399" stopOpacity="0.01" />
                </linearGradient>
                <linearGradient id="energy-area-grad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#2a9d78" stopOpacity="0.2" />
                  <stop offset="100%" stopColor="#2a9d78" stopOpacity="0.01" />
                </linearGradient>
              </defs>
              {ticks.map((t) => (
                <g key={t}>
                  <line className="grid" x1={L} y1={py(t)} x2={W - R} y2={py(t)} />
                  <text className="axis-label" x={L - 6} y={py(t) + 4} textAnchor="end">
                    {t}
                  </text>
                </g>
              ))}
              {moodArea && <path d={moodArea} fill="url(#mood-area-grad)" />}
              {energyArea && <path d={energyArea} fill="url(#energy-area-grad)" />}
              {moodCurve && (
                <path
                  className="mood-line"
                  d={moodCurve}
                  fill="none"
                  stroke="#e57399"
                  strokeWidth="2.6"
                  strokeLinecap="round"
                />
              )}
              {energyCurve && (
                <path
                  className="energy-line"
                  d={energyCurve}
                  fill="none"
                  stroke="#2a9d78"
                  strokeWidth="2.6"
                  strokeLinecap="round"
                />
              )}
              {renderPoints(moodPts, '#e57399', -10, 'mood')}
              {renderPoints(energyPts, '#2a9d78', 18, 'energy')}
              {data.map((d, i) => (
                <text key={d.date} className="axis-label" x={px(i)} y={H - 8} textAnchor="middle">
                  {shortDate(d.date)}
                </text>
              ))}
            </svg>
          </div>
        </section>
      </GlassCard>
    </div>
  );
}

export default MoodChartGlass;
