'use client';

// 交稿页获奖空状态（Liquid Glass 版）。
// Hold 动词：外层金色渐变衬底保留获奖区的金色身份，内层
// GlassCard（blur 4、tint 0.72）承文案；文案原样保留，
// 有获奖项目时本卡不渲染（见 submissions.astro）。
import { GlassCard } from '@/components/liquid-glass/glass-card';

export function SubmissionsEmptyGlass() {
  return (
    <div
      data-submissions-empty-glass
      className="submissions-empty-glass-wrap relative overflow-hidden rounded-[24px] bg-gradient-to-r from-amber-200/70 via-yellow-100/60 to-orange-100/50 p-2 dark:from-amber-900/50 dark:via-yellow-900/40 dark:to-orange-900/40"
    >
      <GlassCard blur={4} tint={0.72} className="rounded-[20px] px-5 py-4">
        <div className="submissions-empty">
          <p>还没有获奖的项目。获奖的意思是 outcome 为 won 且奖金到账——目前 10 个「上榜」的只是进了名次表，不付费。等 12 月结果陆续出炉，这里会更新。</p>
        </div>
      </GlassCard>
    </div>
  );
}

export default SubmissionsEmptyGlass;
