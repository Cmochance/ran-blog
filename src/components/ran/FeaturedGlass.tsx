'use client';

// 首页「最新一篇」特写卡（Liquid Glass 版）：旧手搓 .card.featured 卡面
// 换成 GlassCard（Hold），外层冷蓝渐变（heydamir Low tide / Aurora field
// 冷蓝组）衬底 + 内层 GlassCard（blur 4、tint 0.72），左侧金线保留；
// 「最新」徽章、日期/播音/视频/赏金小徽章、标题、今日播音、心情数值、
// 摘要、心情语录与「阅读全文」原样保留。外层特意不加 overflow-hidden，
// 免得裁掉播音播放器的倍速下拉菜单；数据仍由 Astro 在构建时从日记合集
// 传进岛屿（client:visible），每天同步重建自动更新。
import { GlassCard } from '@/components/liquid-glass/glass-card';
import { LatestGlassBadge, MoodSpotlightCard } from './MoodSpotlightCard';
import { MetersGlass } from './MetersGlass';
import { RanAudioPlayer } from './RanAudioPlayer';

export interface FeaturedGlassProps {
  date: string;
  title: string;
  weekday?: string;
  audio?: string;
  videoCount: number;
  hasBounty: boolean;
  excerpt: string;
  moodQuote?: string;
  mood?: number;
  hunger?: number;
  energy?: number;
}

export function FeaturedGlass({
  date,
  title,
  weekday,
  audio,
  videoCount,
  hasBounty,
  excerpt,
  moodQuote,
  mood,
  hunger,
  energy,
}: FeaturedGlassProps) {
  return (
    <section
      data-featured-glass
      className="featured-glass-wrap relative mb-5 rounded-[28px] bg-gradient-to-r from-sky-200/70 via-blue-100/60 to-cyan-100/60 p-2 dark:from-sky-900/50 dark:via-indigo-900/45 dark:to-cyan-900/40"
    >
      <GlassCard blur={4} tint={0.72} className="rounded-[24px] px-6 py-5">
        <div className="featured featured-glass">
          <div className="featured-top">
            <LatestGlassBadge />
            <div className="featured-badges">
              <span className="meta-chip meta-chip--date">{date}{weekday ? ` · ${weekday}` : ''}</span>
              {audio && <span className="meta-chip">🎧 有播音</span>}
              {videoCount > 0 && <span className="meta-chip">📺 {videoCount} 条视频</span>}
              {hasBounty && <span className="meta-chip meta-chip--gold">🏆 赏金动态</span>}
            </div>
          </div>
          <h3><a href={`/diary/${date}/`}>{title}</a></h3>
          {audio ? <RanAudioPlayer src={audio} title="今日播音" compact={true} /> : null}
          <MetersGlass mood={mood} hunger={hunger} energy={energy} />
          <p className="excerpt">{excerpt}</p>
          {moodQuote && moodQuote !== excerpt && <MoodSpotlightCard quote={moodQuote} />}
          <p className="readmore-line"><a className="readmore" href={`/diary/${date}/`}>阅读全文 →</a></p>
        </div>
      </GlassCard>
    </section>
  );
}

export default FeaturedGlass;
