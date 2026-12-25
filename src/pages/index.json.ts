import { FIGURES } from '../figures/index.mjs';
import { load, chapterHref, studyHref } from '../lib/site';
export async function GET() {
  const { chapters, studies } = await load(); const F = FIGURES as any;
  return new Response(JSON.stringify([
    ...chapters.map(c => ({ k: `第 ${c.data.order} 章`, t: c.data.title, s: c.data.summary, u: chapterHref(c.data.subject, c.data.order), x: [c.data.titleEn, ...c.data.keyPoints, ...c.data.terms.flatMap(t => [t.zh, t.en]), c.body!.replace(/\[\[([a-z0-9-]+)\]\]/g, (_, id) => `${F[id].title} ${F[id].caption}`)].join(' ').toLowerCase() })),
    ...chapters.flatMap(c => c.data.terms.map(t => ({ k: `名詞・第 ${c.data.order} 章`, t: `${t.zh} ${t.en}`, s: t.def, u: chapterHref(c.data.subject, c.data.order), x: '' }))),
    ...studies.map(s => ({ k: '文獻', t: s.data.oneLine, s: `${s.data.authors}（${s.data.year}）`, u: studyHref(s.id), x: [s.data.title, ...s.data.terms, s.data.question, s.data.result].join(' ').toLowerCase() })),
  ]));
}
