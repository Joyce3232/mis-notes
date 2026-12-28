import { FIGURES } from '../figures/index.mjs';
import { load, chapterHref, studyHref, cite, href, abbrsOf, allAbbrs } from '../lib/site';
// t 標題、s 摘要、k 類別都是 [中文, 英文]；x 是兩種語言合併的全文，只用來比對
export async function GET() {
  const { chapters, studies, quizzes } = await load(); const known = chapters.flatMap((c: any) => c.data.terms.map((t: any) => t.en)).join(' '); const F = FIGURES as any;
  const fig = (id: string) => { const f = F[id]; return [f.title, f.caption, f.en.title, f.en.caption].join(' '); };
  return new Response(JSON.stringify([
    ...chapters.map(c => ({ k: [`第 ${c.data.order} 章`, `Chapter ${c.data.order}`], t: [c.data.title, c.data.titleEn], s: [c.data.summary, c.en.summary], u: chapterHref(c.data.subject, c.data.order), x: [...c.data.keyPoints, ...c.en.keyPoints, ...c.data.terms.flatMap((t: any) => [t.zh, t.en]), c.body.replace(/\[\[([a-z0-9-]+)\]\]/g, (_: string, id: string) => fig(id)), c.enEntry.body.replace(/\[\[.*?\]\]/g, ''), ...abbrsOf(c).flatMap(a => [a.en, a.zh])].join(' ').toLowerCase() })),
    ...chapters.flatMap(c => c.data.terms.map((t: any, i: number) => ({ k: [`名詞・第 ${c.data.order} 章`, `Term, Chapter ${c.data.order}`], t: [t.zh, t.en], s: [t.def, c.en.terms[i]], u: chapterHref(c.data.subject, c.data.order), x: '' }))),
    ...allAbbrs(chapters, quizzes).filter(a => !known.includes(`(${a.k})`)).map(a => ({ k: ['縮寫', 'Abbreviation'], t: [`${a.k}　${a.zh}`, `${a.k}: ${a.en}`], s: ['', ''], u: href('/glossary/#abbr'), x: '' })),
    ...studies.map(s => ({ k: ['文獻', 'Study'], t: [s.data.oneLine, s.en.oneLine], s: [`${cite(s.data.authors)} (${s.data.year})`, ''], u: studyHref(s.id), x: [s.data.title, s.data.authors, ...s.data.terms, ...s.en.terms, s.data.question, s.en.question, s.data.result, s.en.result].join(' ').toLowerCase() })),
  ]));
}
