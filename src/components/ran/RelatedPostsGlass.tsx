'use client';

// 单日页「相关日记」（Liquid Glass 版）：旧手搓 .card.related-posts
// 卡面换成 GlassCard（Hold），外层冷蓝渐变（heydamir Low tide /
// Aurora field 冷蓝组）衬底 + 内层 GlassCard（blur 4、tint 0.72）；
// 标题、说明与 3 篇推荐（日期 / 标题 / 共有 #关键词）原样保留，
// 数据仍由 Astro 在构建时按共有巡游关键词 + 主题算好传进岛屿，
// 内层样式仍走 public/global.css 既有 .related-posts-* 类。
import { GlassCard } from '@/components/liquid-glass/glass-card';

export interface RelatedPost {
  date: string;
  title: string;
  sharedKeywords: string[];
  sharedTopics: string[];
  score: number;
}

export function RelatedPostsGlass({ related }: { related: RelatedPost[] }) {
  if (!related || related.length === 0) return null;
  return (
    <section
      data-related-posts-glass
      aria-label="相关日记"
      className="related-posts-glass-wrap relative mt-7 rounded-[28px] bg-gradient-to-r from-sky-200/70 via-blue-100/60 to-cyan-100/60 p-2 dark:from-sky-900/50 dark:via-indigo-900/45 dark:to-cyan-900/40"
    >
      <GlassCard blur={4} tint={0.72} className="rounded-[24px] px-5 py-4">
        <div className="related-posts">
          <h2 className="section-title">🔗 相关日记</h2>
          <p className="related-posts-note">聊过同样关键词的往期日记，顺着游过去看看吧</p>
          <ul className="related-posts-list">
            {related.map((r) => {
              const tags = [...new Set([...r.sharedKeywords, ...r.sharedTopics])].slice(0, 5);
              return (
                <li key={r.date}>
                  <a className="related-posts-card" href={`/diary/${r.date}/`}>
                    <span className="related-posts-date">{r.date}</span>
                    <strong className="related-posts-title">{r.title}</strong>
                    {tags.length > 0 && (
                      <span className="related-posts-tags">
                        {tags.map((t) => `#${t}`).join(' ')}
                      </span>
                    )}
                  </a>
                </li>
              );
            })}
          </ul>
        </div>
      </GlassCard>
    </section>
  );
}

export default RelatedPostsGlass;
