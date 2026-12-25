import { getCollection } from 'astro:content';
export const SITE = '管理資訊系統讀本';
export const SUBJECTS = [
  { id: 'org', n: '第一篇', name: '組織與策略', en: 'Organizations, Management, and the Networked Enterprise', why: '企業為什麼需要資訊系統，以及它怎麼影響組織、競爭與倫理', ask: '為什麼要用' },
  { id: 'infra', n: '第二篇', name: '基礎建設', en: 'Information Technology Infrastructure', why: '系統靠什麼運作：硬體與雲端、資料庫、網路、資訊安全', ask: '靠什麼運作' },
  { id: 'apps', n: '第三篇', name: '關鍵應用', en: 'Key System Applications for the Digital Age', why: '企業實際使用的系統：ERP、電子商務、AI 與決策支援', ask: '用來做什麼' },
  { id: 'build', n: '第四篇', name: '建置與管理', en: 'Building and Managing Systems', why: '怎麼把系統做出來、管好專案，再推到全球', ask: '怎麼做出來' },
] as const;
export const STATUSES = ['仍然適用', '有爭議', '需要更新', '尚待驗證'] as const;
const b = import.meta.env.BASE_URL.replace(/\/$/, '');
export const href = (p: string) => `${b}${p}`;
export const subjectOf = (id: string) => SUBJECTS.find((s) => s.id === id)!;
export const chapterHref = (s: string, n: number) => href(`/${s}/${n}/`);
export const studyHref = (id: string) => href(`/study/${id.replace('/studies/', '/')}/`);
export async function load() {
  const chapters = (await getCollection('chapters')).sort((a, z) => a.data.order - z.data.order);
  const studies = (await getCollection('studies')).sort((a, z) => a.data.year - z.data.year);
  const quizzes = (await getCollection('quizzes')).sort((a, z) => a.data.chapter - z.data.chapter);
  const ref = (r: string) => { const [s, n] = r.split('/'); const c = chapters.find(c => c.data.subject === s && c.data.order === +n); return c && { href: chapterHref(s, +n), label: `第 ${n} 章・${c.data.title}` }; };
  return { chapters, studies, quizzes, ref };
}
