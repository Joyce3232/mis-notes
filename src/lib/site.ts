import { getCollection } from 'astro:content';
import { pair } from './pair.mjs';
export const SITE = '管理資訊系統讀本';
export const SITE_EN = 'A Reader in Management Information Systems';
export const SUBJECTS = [
  { id: 'org', n: '第一篇', nEn: 'Part 1', name: '組織與策略', en: 'Organizations and strategy', book: 'Organizations, Management, and the Networked Enterprise', why: '企業為什麼需要資訊系統，以及它怎麼影響組織、競爭與倫理', whyEn: 'Why businesses need information systems, and how these systems affect organizations, competition, and ethics', ask: '為什麼要用', askEn: 'Why use it' },
  { id: 'infra', n: '第二篇', nEn: 'Part 2', name: '基礎建設', en: 'Infrastructure', book: 'Information Technology Infrastructure', why: '系統靠什麼運作：硬體與雲端、資料庫、網路、資訊安全', whyEn: 'What systems run on: hardware and the cloud, databases, networks, and security', ask: '靠什麼運作', askEn: 'What it runs on' },
  { id: 'apps', n: '第三篇', nEn: 'Part 3', name: '關鍵應用', en: 'Key applications', book: 'Key System Applications for the Digital Age', why: '企業實際使用的系統：ERP、電子商務、AI 與決策支援', whyEn: 'The systems businesses actually use: ERP, e-commerce, AI, and decision support', ask: '用來做什麼', askEn: 'What it is used for' },
  { id: 'build', n: '第四篇', nEn: 'Part 4', name: '建置與管理', en: 'Building and managing', book: 'Building and Managing Systems', why: '怎麼把系統做出來、管好專案，再推到全球', whyEn: 'How to build systems, manage projects, and roll them out worldwide', ask: '怎麼做出來', askEn: 'How it is built' },
] as const;
export const STATUSES = ['仍然適用', '有爭議', '需要更新', '尚待驗證'] as const;
export const STATUS_EN = { 仍然適用: 'Still holds', 有爭議: 'Debated', 需要更新: 'Needs updating', 尚待驗證: 'Not yet confirmed' } as Record<string, string>;
export const LEVEL_EN = { 入門: 'Introductory', 核心: 'Core', 進階: 'Advanced' } as Record<string, string>;
// 作者與出處統一用英文引用格式，中英兩種模式共用
export const cite = (s: string) => s.replace(/ 等( \d+ 人)?$/, ' et al.').replace(/、/g, ', ').replace(/ 與 /g, ' and ').replace(/（(\d+)）/g, '($1)').replace('；1998 年重印於 ', '; reprinted 1998 in ');
const b = import.meta.env.BASE_URL.replace(/\/$/, '');
export const href = (p: string) => `${b}${p}`;
export const subjectOf = (id: string) => SUBJECTS.find((s) => s.id === id)!;
export const chapterHref = (s: string, n: number) => href(`/${s}/${n}/`);
export const studyHref = (id: string) => href(`/study/${id.replace('/studies/', '/')}/`);
// 每一筆中文資料都附上對應的英文 en；內文先逐段配對好
const curly = (v: any): any => typeof v === 'string' ? v.replace(/(^|[\s(\[—–])"/g, '$1“').replace(/"/g, '”').replace(/(^|[\s(])'/g, '$1‘').replace(/'/g, '’') : Array.isArray(v) ? v.map(curly) : v && typeof v === 'object' ? Object.fromEntries(Object.entries(v).map(([k, x]) => [k, curly(x)])) : v;
async function withEn(zh: any, en: any) { const E = new Map((await getCollection(en) as any[]).map(e => [e.id, e])); return (await getCollection(zh) as any[]).map(e => { const x = E.get(e.id); if (!x) throw new Error(`缺英文：${e.id}`); return { ...e, en: curly(x.data), enEntry: x }; }); }
export async function load() {
  const chapters = (await withEn('chapters', 'chaptersEn')).sort((a, z) => a.data.order - z.data.order);
  const studies = (await withEn('studies', 'studiesEn')).sort((a, z) => a.data.year - z.data.year);
  const quizzes = (await withEn('quizzes', 'quizzesEn')).sort((a, z) => a.data.chapter - z.data.chapter);
  const ref = (r: string) => { const [s, n] = r.split('/'); const c = chapters.find(c => c.data.subject === s && c.data.order === +n); return c && { href: chapterHref(s, +n), label: `第 ${n} 章・${c.data.title}`, en: `Chapter ${n}, ${c.data.titleEn}` }; };
  return { chapters, studies, quizzes, ref };
}
export const bodyOf = (c: any) => pair(c.rendered.html, c.enEntry.rendered.html, c.id);
