'use client';

// 单日页上一篇 / 下一篇（Liquid Glass 版）：旧手搓 nav.prevnext a
// 卡面换成 GlassCard（Hold），外层冷蓝渐变（heydamir Low tide /
// Aurora field 冷蓝组）衬底 + 内层 GlassCard（blur 4、tint 0.72）；
// 前一篇 / 下一篇的方向、日期、标题与 data-nav 键盘翻页标记原样保留，
// 数据仍由 Astro 在构建时从日记合集传进岛屿，内层排版仍走
// public/global.css 既有 .prevnext-* 类。
import { GlassCard } from '@/components/liquid-glass/glass-card';

export interface PrevNextPost {
  date: string;
  title: string;
}

function PrevNextItem({
  post,
  dir,
}: {
  post: PrevNextPost;
  dir: 'prev' | 'next';
}) {
  const isPrev = dir === 'prev';
  return (
    <div
      className={`prevnext-glass-item${isPrev ? '' : ' prevnext-glass-item--next'} relative rounded-[24px] bg-gradient-to-r from-sky-200/70 via-blue-100/60 to-cyan-100/60 p-2 dark:from-sky-900/50 dark:via-indigo-900/45 dark:to-cyan-900/40`}
    >
      <GlassCard blur={4} tint={0.72} className="h-full rounded-[20px]">
        <a href={`/diary/${post.date}/`} data-nav={dir}>
          <span className="prevnext-dir">{isPrev ? '← 前一篇' : '下一篇 →'}</span>
          <span className="prevnext-date">{post.date}</span>
          <strong className="prevnext-title">{post.title}</strong>
        </a>
      </GlassCard>
    </div>
  );
}

export function PrevNextGlass({
  prev,
  next,
}: {
  prev?: PrevNextPost | null;
  next?: PrevNextPost | null;
}) {
  if (!prev && !next) return null;
  return (
    <nav className="prevnext prevnext-glass-wrap" data-prevnext-glass aria-label="上一篇和下一篇">
      {prev ? <PrevNextItem post={prev} dir="prev" /> : <span className="prevnext-glass-spacer" aria-hidden="true" />}
      {next ? <PrevNextItem post={next} dir="next" /> : <span className="prevnext-glass-spacer" aria-hidden="true" />}
    </nav>
  );
}

export default PrevNextGlass;
