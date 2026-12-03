import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { smartExcerpt } from '../utils/diary.mjs';

// 全站搜索索引：构建时生成，日记标题 + 摘要 + 日期 + 链接
// 首页与导航的搜索框共用，懒加载 fetch，不阻塞首屏
export const GET: APIRoute = async () => {
  const posts = await getCollection('diary');
  posts.sort((a, b) => (a.data.date < b.data.date ? 1 : -1));
  const index = posts.map((post) => ({
    date: post.data.date,
    title: post.data.title,
    url: `/diary/${post.data.date}/`,
    excerpt: smartExcerpt(post.body || '', 80),
  }));
  return new Response(JSON.stringify(index), {
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
  });
};
