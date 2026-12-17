'use client';

// 报告列表卡（Liquid Glass 版）：「深度调查」与「每周科技补全」共用的
// 旧手搓 .card.investigation-card 卡面换成 GlassCard（Hold），外层冷蓝
// 渐变（heydamir Low tide / Aurora field 冷蓝组）衬底 + 内层 GlassCard
// （blur 4、tint 0.72）；整卡仍是一个链接，分类徽章、日期/期号、标题、
// 摘要与「阅读」一行原样保留，数据仍由 Astro 在构建时从内容合集传进
// 岛屿（client:visible，滚到才水合），新报告加 Markdown 即自动上榜。
import { GlassCard } from '@/components/liquid-glass/glass-card';

export interface ReportCardGlassProps {
  href: string;
  badge?: string;
  meta: string[];
  title: string;
  summary: string;
  moreLabel: string;
}

export function ReportCardGlass({ href, badge, meta, title, summary, moreLabel }: ReportCardGlassProps) {
  return (
    <a className="investigation-card" href={href}>
      <div
        data-report-glass
        className="report-glass-wrap relative overflow-hidden rounded-[24px] bg-gradient-to-r from-sky-200/70 via-blue-100/60 to-cyan-100/60 p-2 dark:from-sky-900/50 dark:via-indigo-900/45 dark:to-cyan-900/40"
      >
        <GlassCard blur={4} tint={0.72} className="rounded-[20px] px-5 py-4">
          <div className="investigation-glass">
            <div className="investigation-head">
              {badge && <span className="verdict-badge">{badge}</span>}
              {meta.map((m) => (
                <span key={m} className="investigation-date">{m}</span>
              ))}
            </div>
            <h3 className="investigation-title">{title}</h3>
            <p className="investigation-summary">{summary}</p>
            <p className="investigation-more">{moreLabel}</p>
          </div>
        </GlassCard>
      </div>
    </a>
  );
}

export default ReportCardGlass;
