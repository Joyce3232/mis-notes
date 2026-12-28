import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { glob } from 'astro/loaders';
const subject = z.enum(['org', 'infra', 'apps', 'build']);
const base = './src/content';
const generateId = ({ entry }: { entry: string }) => entry.replace(/\.(md|yaml)$/, '');
const chapters = defineCollection({
  loader: glob({ pattern: '*/chapters/*.md', base, generateId }),
  schema: z.object({
    subject, order: z.number().int(), title: z.string(), titleEn: z.string(),
    level: z.enum(['入門', '核心', '進階']), summary: z.string(),
    keyPoints: z.array(z.string()).min(3).max(6),
    related: z.array(z.string().regex(/^[a-z]+\/\d+$/)),
    pages: z.string(), sections: z.array(z.object({ id: z.string(), zh: z.string(), page: z.number().int() })).min(3),
    terms: z.array(z.object({ zh: z.string(), en: z.string(), def: z.string() })).min(12),
  }),
});
const studies = defineCollection({
  loader: glob({ pattern: '*/studies/*.yaml', base, generateId }),
  schema: z.object({
    subject, chapter: z.number().int(), authors: z.string(), year: z.number().int(),
    title: z.string(), venue: z.string(), doi: z.string(), url: z.string().url(),
    oneLine: z.string(), question: z.string(), method: z.string(), result: z.string(), limits: z.string(),
    evidence: z.object({
      status: z.enum(['仍然適用', '有爭議', '需要更新', '尚待驗證']), reason: z.string(),
      sources: z.array(z.object({ label: z.string(), url: z.string().url() })),
    }),
    exam: z.string(), terms: z.array(z.string()).min(1), readScope: z.enum(['摘要', '書目']),
  }),
});
const quizzes = defineCollection({
  loader: glob({ pattern: '*/quizzes/*.yaml', base, generateId }),
  schema: z.object({
    subject, chapter: z.number().int(),
    mc: z.array(z.object({ q: z.string(), options: z.array(z.string()).length(4), answer: z.number().int().min(0).max(3), explain: z.string() })).length(8),
    essay: z.array(z.object({ q: z.string(), points: z.array(z.string()).min(3) })).length(2),
  }),
});
// 英文放在 *-en 資料夾，檔名與中文相同；條目的數量與順序也相同，由 scripts/check-content.mjs 檢查
const enId = ({ entry }: { entry: string }) => entry.replace(/-en\//, '/').replace(/\.(md|yaml)$/, '');
const chaptersEn = defineCollection({
  loader: glob({ pattern: '*/chapters-en/*.md', base, generateId: enId }),
  schema: z.object({ subject, order: z.number().int(), summary: z.string(), keyPoints: z.array(z.string()), sections: z.array(z.string()), terms: z.array(z.string()) }),
});
const studiesEn = defineCollection({
  loader: glob({ pattern: '*/studies-en/*.yaml', base, generateId: enId }),
  schema: z.object({ subject, chapter: z.number().int(), oneLine: z.string(), question: z.string(), method: z.string(), result: z.string(), limits: z.string(), reason: z.string(), sources: z.array(z.string()), exam: z.string(), terms: z.array(z.string()) }),
});
const quizzesEn = defineCollection({
  loader: glob({ pattern: '*/quizzes-en/*.yaml', base, generateId: enId }),
  schema: z.object({ subject, chapter: z.number().int(), mc: z.array(z.object({ q: z.string(), options: z.array(z.string()).length(4), explain: z.string() })).length(8), essay: z.array(z.object({ q: z.string(), points: z.array(z.string()) })).length(2) }),
});
export const collections = { chapters, studies, quizzes, chaptersEn, studiesEn, quizzesEn };
