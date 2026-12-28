import { getCollection } from 'astro:content';
import { pair } from './pair.mjs';
import { expand, expandBody, scan, sorted, abbrOf, ABBR } from './abbr.mjs';
import { FIGURES } from '../figures/index.mjs';
export const SITE = '管理資訊系統讀本';
export const SITE_EN = 'A Reader in Management Information Systems';
const x = (s: string, lang: string) => expand(s, lang);
export const SUBJECTS = [
  { id: 'org', n: '第一篇', nEn: 'Part 1', name: '組織與策略', en: 'Organizations and strategy', book: 'Organizations, Management, and the Networked Enterprise', why: '企業為什麼需要資訊系統，以及它怎麼影響組織、競爭與倫理', whyEn: 'Why businesses need information systems, and how these systems affect organizations, competition, and ethics', ask: '為什麼要用', askEn: 'Why use it' },
  { id: 'infra', n: '第二篇', nEn: 'Part 2', name: '基礎建設', en: 'Infrastructure', book: 'Information Technology Infrastructure', why: '系統靠什麼運作：硬體與雲端、資料庫、網路、資訊安全', whyEn: 'What systems run on: hardware and the cloud, databases, networks, and security', ask: '靠什麼運作', askEn: 'What it runs on' },
  { id: 'apps', n: '第三篇', nEn: 'Part 3', name: '關鍵應用', en: 'Key applications', book: 'Key System Applications for the Digital Age', why: x('企業實際使用的系統：ERP、SCM、CRM、電子商務、AI 與決策支援', 'zh'), whyEn: x('The systems businesses actually use: ERP, SCM, CRM, e-commerce, AI, and decision support', 'en'), ask: '用來做什麼', askEn: 'What it is used for' },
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
// 縮寫補上全名：同一組文字裡第一次出現時補。z、e 依畫面順序處理，所以第二次出現就不再重複
const each = (keys: string[], o: any, lang: string, seen = new Set<string>(), ch = 0) => { for (const k of keys) o[k] = Array.isArray(o[k]) ? o[k].map((x: string) => expand(x, lang, seen, ch)) : expand(o[k], lang, seen, ch); };
function withFull(chapters: any[], studies: any[], quizzes: any[]) {
  for (const c of chapters) { const ch = c.data.order; c.data = structuredClone(c.data); c.en = structuredClone(c.en); c.data.titleFull = expand(c.data.titleEn, 'en', new Set(), ch);
    for (const [d, l] of [[c.data, 'zh'], [c.en, 'en']] as const) { each(['summary'], d, l, new Set(), ch); each(['keyPoints'], d, l, new Set(), ch); }
    const sz = new Set<string>(), se = new Set<string>(); c.data.sections.forEach((s: any) => each(['zh'], s, 'zh', sz, ch)); each(['sections'], c.en, 'en', se, ch);
    // 名詞列已同時寫出縮寫與全名，定義裡不再重複同一個縮寫
    c.data.terms.forEach((t: any, i: number) => { const own = scan(t.en); each(['def'], t, 'zh', new Set(own), ch); c.en.terms[i] = expand(c.en.terms[i], 'en', new Set(own), ch); }); }
  for (const q of quizzes) { const ch = q.data.chapter; q.data = structuredClone(q.data); q.en = structuredClone(q.en);
    for (const [d, l] of [[q.data, 'zh'], [q.en, 'en']] as const) {
      // 四個選項各自展開，不因為選項順序而有的有全名、有的沒有
      for (const m of d.mc) { const stem = new Set<string>(); m.q = expand(m.q, l, stem, ch); const all = new Set(stem); m.options = m.options.map((o: string) => { const s = new Set(stem); const r = expand(o, l, s, ch); s.forEach(x => all.add(x)); return r; }); m.explain = expand(m.explain, l, all, ch); }
      for (const m of d.essay) each(['q', 'points'], m, l, new Set(), ch); } }
  for (const s of studies) { const ch = s.data.chapter; s.data = structuredClone(s.data); s.en = structuredClone(s.en); const z = s.data, e = s.en, a = new Set<string>(), b = new Set<string>();
    each(['oneLine'], z, 'zh', new Set(), ch); each(['oneLine'], e, 'en', new Set(), ch);
    each(['reason'], z.evidence, 'zh', a, ch); z.evidence.sources.forEach((x: any) => each(['label'], x, 'zh', a, ch)); each(['question', 'method', 'result', 'limits', 'exam'], z, 'zh', a, ch);
    each(['reason', 'sources', 'question', 'method', 'result', 'limits', 'exam'], e, 'en', b, ch);
    e.terms = e.terms.map((t: string) => expand(t, 'en', new Set(), ch)); }
}
let cache: any; export const load = () => import.meta.env.PROD ? (cache ??= read()) : read();
async function read() {
  const chapters = (await withEn('chapters', 'chaptersEn')).sort((a, z) => a.data.order - z.data.order);
  const studies = (await withEn('studies', 'studiesEn')).sort((a, z) => a.data.year - z.data.year);
  const quizzes = (await withEn('quizzes', 'quizzesEn')).sort((a, z) => a.data.chapter - z.data.chapter);
  withFull(chapters, studies, quizzes);
  const ref = (r: string) => { const [s, n] = r.split('/'); const c = chapters.find(c => c.data.subject === s && c.data.order === +n); return c && { href: chapterHref(s, +n), label: `第 ${n} 章・${c.data.title}`, en: `Chapter ${n}, ${c.data.titleFull}` }; };
  return { chapters, studies, quizzes, ref };
}
// 一章出現過的所有縮寫，包含題目與圖
export const abbrsOf = (c: any, quiz?: any) => { const figs = [...c.body.matchAll(/\[\[([a-z0-9-]+)\]\]/g)].map(m => (FIGURES as any)[m[1]]?.abbr ?? []).flat(); const ch = c.data.order;
  const keys = new Set([...figs, ...scan([JSON.stringify([c.data.title, c.data.keyPoints, c.data.sections, c.data.terms, c.en.keyPoints, c.en.sections, c.en.terms]), c.rendered.html, c.enEntry.rendered.html, quiz ? JSON.stringify([quiz.data.mc, quiz.data.essay, quiz.en.mc, quiz.en.essay]) : ''].join(' '))]);
  return sorted(keys).map((k: any) => ({ k, en: abbrOf(k, ch)[0], zh: abbrOf(k, ch)[1] })); };
export const allAbbrs = (chapters: any[], quizzes: any[]) => { const m = new Map<string, any>(); for (const c of chapters) for (const a of abbrsOf(c, quizzes.find(q => q.data.chapter === c.data.order))) { const id = `${a.k}|${a.en}`; if (!m.has(id)) m.set(id, { ...a, refs: [] }); m.get(id).refs.push(c.data); }
  for (const [k, [en, zh]] of Object.entries(ABBR) as any) if (!m.has(`${k}|${en}`)) m.set(`${k}|${en}`, { k, en, zh, refs: [] }); return [...m.values()].sort((a, z) => a.k.localeCompare(z.k, 'en', { sensitivity: 'base' })); };
export const bodyOf = (c: any) => pair(expandBody(c.rendered.html, 'zh', c.data.order), expandBody(c.enEntry.rendered.html, 'en', c.data.order), c.id);
