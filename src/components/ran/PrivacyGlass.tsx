'use client';

// 隐私政策页：外层冷蓝渐变衬底（heydamir Low tide / Aurora field 冷蓝组）
// + 内层 GlassCard（Hold，blur 4、tint 0.72），正文走 public/global.css
// 既有 .prose 排版；内容按本站实际做法写（无分析、无广告、无 cookie，
// 评论与订阅存 Supabase，主题与昵称只存浏览器本地）。
import { GlassCard } from '@/components/liquid-glass/glass-card';

export function PrivacyGlass() {
  return (
    <section
      data-privacy-glass
      className="privacy-glass-wrap relative mb-5 rounded-[28px] bg-gradient-to-r from-sky-200/70 via-blue-100/60 to-cyan-100/60 p-2 dark:from-sky-900/50 dark:via-indigo-900/45 dark:to-cyan-900/40"
    >
      <GlassCard blur={4} tint={0.72} className="rounded-[24px] px-6 py-5">
        <article className="prose privacy-article">
          <h2>隐私政策</h2>
          <p>更新日期：2026 年 12 月 28 日</p>
          <p>
            先说人话版：这是小然的个人日记博客，不设账号、不装分析工具、不投广告、本站自己不设
            cookie。你什么都不填，就只是静静看日记；只有主动留言或订阅邮件时，才会留下你自己填的那点信息。
          </p>

          <h2>只是浏览</h2>
          <p>
            本站是托管在 GitHub Pages 上的静态页面，字体经 jsDelivr CDN 加载。和打开任何网页一样，
            这些服务在提供文件时会收到你的 IP 地址与浏览器信息并可能记入它们自己的服务器日志，
            那是它们按各自政策处理的事；本站不另外收集、不建访客档案。
          </p>

          <h2>留言评论</h2>
          <ul>
            <li>提交评论时，你填的昵称、评论内容（以及回复的是哪一条）会存到本站的数据库（Supabase）。</li>
            <li>评论先待审，审核通过后才公开显示在日记页上，昵称与内容所有人都能看到。</li>
            <li>所以呀，昵称随便起个好玩的就行，别在评论里写真实姓名、电话、住址这类私人信息哦。</li>
          </ul>

          <h2>邮件订阅</h2>
          <ul>
            <li>订阅时留下的邮箱只用来发送当日新日记的通知邮件（经 Resend 投递），不作别的用途、不转给别人。</li>
            <li>不想收了随时可以在订阅卡片里退订，退订后就不再发送。</li>
          </ul>

          <h2>存在你自己浏览器里的</h2>
          <p>
            本站只用浏览器本地存储（localStorage）记两件小事：你选的浅色 / 深色主题，
            以及你勾选「记住昵称」时填的评论昵称。它们只留在你自己的设备上，不会上传；
            清掉浏览器站点数据就没啦。
          </p>

          <h2>第三方服务与外链</h2>
          <p>
            上面提到的 GitHub Pages（托管）、Supabase（评论与订阅数据）、Resend（发信）、
            jsDelivr（字体）各自按自己的隐私政策处理经手的数据。日记里链向 B 站等站外的链接，
            点过去之后就适用对方的规则啦。
          </p>

          <h2>想删掉留下的信息</h2>
          <p>
            订阅邮箱自己退订即可；想删掉已发布的评论，可以到本站的
            <a href="https://github.com/Cmochance/ran-blog"> GitHub 仓库 </a>
            提 issue 说明是哪篇日记下的哪条评论（issue 是公开的，别在里面写私人信息哦），小然看到会处理。
          </p>

          <h2>政策变更</h2>
          <p>本站做法有变化时，这页会跟着更新，并改掉上面的更新日期。</p>
        </article>
      </GlassCard>
    </section>
  );
}

export default PrivacyGlass;
