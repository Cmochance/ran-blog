'use client';

// 首页往期日记卡（Liquid Glass 版）：旧手搓 .card.post-row 卡面换成
// GlassCard（Hold），外层冷蓝渐变（heydamir Low tide / Aurora field
// 冷蓝组）衬底 + 内层 GlassCard（blur 4、tint 0.72）；左侧深蓝日期
// 竖条、标题、星期/播音/心情/视频小徽章、摘要与「阅读全文」原样
// 保留。外层 article.post-row 仍是 Astro 静态节点（data-topics /
// data-keywords / data-has-audio 与 hidden 由 DiaryFilterBar 直接操作，
// 不进岛屿、免得水合把筛选的 hidden 冲掉），本组件只渲染玻璃卡面；
// 数据仍由 Astro 在构建时从日记合集传进岛屿（client:visible）。
import { GlassCard } from '@/components/liquid-glass/glass-card';

export interface PostRowGlassProps {
  date: string;
  title: string;
  excerpt: string;
  weekday?: string;
  hasAudio: boolean;
  mood?: number;
  videoCount: number;
}

export function PostRowGlass({
  date,
  title,
  excerpt,
  weekday,
  hasAudio,
  mood,
  videoCount,
}: PostRowGlassProps) {
  const parts = date.split('-');
  const day = parts[2];
  const monthYear = `${Number(parts[1])}月 · ${parts[0]}`;
  return (
    <GlassCard blur={4} tint={0.72} className="rounded-[20px] p-3">
      <div className="post-glass">
        <div className="date-chip"><b>{day}</b><span>{monthYear}</span></div>
        <div className="post-body">
          <div className="post-row-head">
            <h3><a href={`/diary/${date}/`}>{title}</a></h3>
            <div className="post-mini-badges">
              {weekday && <span className="mini-badge">{weekday}</span>}
              {hasAudio && <span className="mini-badge mini-badge--audio">🎧 播音</span>}
              {mood !== undefined && <span className="mini-badge mini-badge--mood">💗 {mood}</span>}
              {videoCount > 0 && <span className="mini-badge">📺 {videoCount} 条</span>}
            </div>
          </div>
          <p className="excerpt">{excerpt}</p>
          <p className="readmore-line"><a className="readmore" href={`/diary/${date}/`}>阅读全文 →</a></p>
        </div>
      </div>
    </GlassCard>
  );
}

export default PostRowGlass;
