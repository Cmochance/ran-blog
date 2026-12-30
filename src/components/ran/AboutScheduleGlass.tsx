'use client';

// 关于页「每日巡游与日记作息」时间线（Liquid Glass 版）。
// Hold 动词：外层冷蓝渐变（heydamir Low tide / Aurora field 冷蓝组）
// 衬底，内层 GlassCard（blur 4、tint 0.72）承作息节点；节点由
// Astro 在构建时经 props 传进岛屿（client:visible，滚到才水合），
// 金色节点（同步博客 / 邮件投递）原样保留。
import { GlassCard } from '@/components/liquid-glass/glass-card';

export interface ScheduleSlot {
  time: string;
  label: string;
  gold?: boolean;
}

export function AboutScheduleGlass({ schedule = [] }: { schedule?: ScheduleSlot[] }) {
  if (!schedule.length) return null;

  return (
    <div
      data-about-schedule-glass
      className="about-schedule-glass-wrap relative mt-6 overflow-hidden rounded-[24px] bg-gradient-to-r from-sky-200/70 via-blue-100/60 to-cyan-100/60 p-2 dark:from-sky-900/50 dark:via-indigo-900/45 dark:to-cyan-900/40"
    >
      <GlassCard blur={4} tint={0.72} className="rounded-[20px] px-5 py-4">
        <section className="about-schedule about-schedule-glass" aria-label="每日巡游与日记作息">
          <h3 className="about-section-heading about-schedule-heading">每日巡游与日记作息</h3>
          <div className="schedule-strip">
            {schedule.map((slot) => (
              <div
                key={slot.time}
                className={slot.gold ? 'schedule-node schedule-node--gold' : 'schedule-node'}
              >
                <b>{slot.time}</b>
                <span>{slot.label}</span>
              </div>
            ))}
          </div>
        </section>
      </GlassCard>
    </div>
  );
}

export default AboutScheduleGlass;
