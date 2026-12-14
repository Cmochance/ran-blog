'use client';

// 首页关键词云（Liquid Glass 版）。
// 旧手搓 KeywordCloud.astro 换成 GlassCard（Hold）：外层冷蓝渐变
// （heydamir Low tide / Aurora field 冷蓝组）衬底，内层 GlassCard
// （blur 4、tint 0.72）承词云；词频由 buildKeywordCloud() 在构建时
// 从日记正文算好、经 props 传进岛屿（client:visible），每天同步
// 重建自动更新。点词仍只发 ran:keyword-filter 事件 + 写
// #past-posts 的 data-keyword-filter，真正的列表过滤仍由
// DiaryFilterBar 统一做（与分类筛选取交集），本组件只管选中态。
import { useEffect, useState } from 'react';
import { GlassCard } from '@/components/liquid-glass/glass-card';

export interface KeywordCloudItem {
  keyword: string;
  count: number;
}

export interface KeywordCloudGlassProps {
  cloud: KeywordCloudItem[];
}

function tier(count: number) {
  if (count >= 15) return 5;
  if (count >= 10) return 4;
  if (count >= 6) return 3;
  if (count >= 3) return 2;
  return 1;
}

export function KeywordCloudGlass({ cloud = [] }: KeywordCloudGlassProps) {
  const [active, setActiveState] = useState('');

  // 路由返回首页时与 #past-posts 上已有的筛选对齐，免得云和列表对不上
  useEffect(() => {
    const container = document.getElementById('past-posts');
    const initial = container?.getAttribute('data-keyword-filter') || '';
    if (initial) setActiveState(initial);
  }, []);

  if (!cloud.length) return null;

  function setActive(keyword: string) {
    setActiveState(keyword);
    const container = document.getElementById('past-posts');
    if (container) {
      if (keyword) container.setAttribute('data-keyword-filter', keyword);
      else container.removeAttribute('data-keyword-filter');
    }
    window.dispatchEvent(
      new CustomEvent('ran:keyword-filter', { detail: { keyword: keyword || '' } })
    );
  }

  return (
    <div
      data-keyword-cloud-glass
      className="keyword-cloud-glass-wrap relative mb-5 overflow-hidden rounded-[24px] bg-gradient-to-r from-sky-200/70 via-blue-100/60 to-cyan-100/60 p-2 dark:from-sky-900/50 dark:via-indigo-900/45 dark:to-cyan-900/40"
    >
      <GlassCard blur={4} tint={0.72} className="rounded-[20px] px-5 py-4">
        <section className="keyword-cloud keyword-cloud-glass" aria-label="关键词云">
          <div className="keyword-cloud-head">
            <h2 className="section-title">关键词云</h2>
            <span className="keyword-cloud-note">巡游常捞的词 · 字越大出现越多 · 点一下筛出相关日记</span>
          </div>
          <div className="keyword-cloud-body" role="group" aria-label="按关键词筛选往期日记">
            {cloud.map(({ keyword, count }) => {
              const on = active === keyword;
              return (
                <button
                  key={keyword}
                  type="button"
                  className={`keyword-chip keyword-chip--t${tier(count)}${on ? ' is-active' : ''}`}
                  data-keyword={keyword}
                  aria-pressed={on}
                  title={`${keyword} · 出现 ${count} 次`}
                  onClick={() => setActive(on ? '' : keyword)}
                >
                  {keyword}
                  <sup>{count}</sup>
                </button>
              );
            })}
          </div>
          {active && (
            <p className="keyword-cloud-active">
              正在按「<b>{active}</b>」筛选往期日记 ·
              <button type="button" onClick={() => setActive('')}>
                ✕ 清除筛选
              </button>
            </p>
          )}
        </section>
      </GlassCard>
    </div>
  );
}

export default KeywordCloudGlass;
