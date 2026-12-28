'use client';

// 404 页（Liquid Glass 版）：旧手搓 .card.not-found-card 卡面换成
// GlassCard（Hold），外层冷蓝渐变（heydamir Low tide / Aurora field
// 冷蓝组）衬底 + 内层 GlassCard（blur 4、tint 0.72）；头像、404
// 字样、文案与「游回首页 / 翻翻月度归档」按钮原样保留，内层样式仍走
// public/global.css 既有 .not-found-* 类。
import { GlassCard } from '@/components/liquid-glass/glass-card';
import { NotFoundActions } from './NotFoundActions';

export function NotFoundGlass() {
  return (
    <section
      data-not-found-glass
      className="not-found-glass-wrap relative mb-5 rounded-[28px] bg-gradient-to-r from-sky-200/70 via-blue-100/60 to-cyan-100/60 p-2 dark:from-sky-900/50 dark:via-indigo-900/45 dark:to-cyan-900/40"
    >
      <GlassCard blur={4} tint={0.72} className="rounded-[24px] px-6 py-5">
        <div className="not-found-card">
          <div className="not-found-avatar-wrap">
            <img src="/xiaoran.png" alt="小然头像：蓝发少女戴着耳机玩电脑" className="not-found-avatar" />
          </div>
          <p className="not-found-code">404</p>
          <h2>这片海域空荡荡的</h2>
          <p className="not-found-desc">小然翻了一圈，好像没找到这页日记……是不是走错方向啦？</p>
          <NotFoundActions />
        </div>
      </GlassCard>
    </section>
  );
}

export default NotFoundGlass;
