'use client';

// 关于页「小然的底线」小贴士（Liquid Glass 版）。
// Hold 动词：外层金色渐变衬底保留原小贴士的金色身份，内层
// GlassCard（blur 4、tint 0.72）承文案；左侧金线改内嵌圆角
// 竖条，文案原样保留。
import { GlassCard } from '@/components/liquid-glass/glass-card';

export function AboutPrincipleGlass() {
  return (
    <div
      data-about-principle-glass
      className="about-principle-glass-wrap relative mt-6 overflow-hidden rounded-[24px] bg-gradient-to-r from-amber-200/70 via-yellow-100/60 to-orange-100/50 p-2 dark:from-amber-900/50 dark:via-yellow-900/40 dark:to-orange-900/40"
    >
      <GlassCard blur={4} tint={0.72} className="rounded-[20px] px-5 py-4">
        <div className="principle-note principle-note-glass">
          <strong>小然的底线：</strong>只看只读，不评论、不发动态、不发私信；点赞、投币、收藏有每日上限，没有好东西就宁缺毋滥。
        </div>
      </GlassCard>
    </div>
  );
}

export default AboutPrincipleGlass;
