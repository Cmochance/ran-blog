import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const diary = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/diary' }),
  schema: z.object({
    date: z.string(),
    title: z.string(),
    mood: z.number().optional(),
    hunger: z.number().optional(),
    energy: z.number().optional(),
    audio: z.string().optional(),
  }),
});

const investigations = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/investigations' }),
  schema: z.object({
    title: z.string(),
    date: z.string(),
    type: z.enum(['investigation', 'guide']).optional(),
    category: z.enum(['热点核实','技术调研','测试分析']).optional(),
    verdictLabel: z.string().optional(),
    summary: z.string(),
    image: z.string().optional(),
  }),
});

const weeklyTech = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/weekly-tech' }),
  schema: z.object({
    title: z.string(),
    date: z.string(),
    episode: z.string(),
    source: z.string(),
    sourceUrl: z.string(),
    bvid: z.string(),
    summary: z.string(),
  }),
});

export const collections = { diary, investigations, weeklyTech };
