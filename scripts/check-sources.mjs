// 核對所有 DOI：文獻本身比對題名、作者與年份，後續證據與內文連結比對作者與年份，並查有無撤稿。
// 用法：npm run check:sources（需要連線到 api.crossref.org 與 api.openalex.org）
import fs from 'node:fs'; import YAML from 'yaml';
const norm = s => (s || '').replace(/<[^>]*>/g, '').normalize('NFKD').replace(/\p{M}/gu, '').toLowerCase().replace(/[^a-z0-9]/g, '');
const use = [], err = [], note = [];
// 書目年份和 Crossref 不同、已人工確認的例外
const YEAR_OK = { '10.1109/jproc.1998.658762': '1965 年原文的 1998 年重印', '10.1093/qje/qjae044': '2025 年刊出，先行上線' };
const doiOf = u => { const m = u.match(/^https:\/\/(?:dx\.)?doi\.org\/(.+)$/); return m && decodeURIComponent(m[1]).toLowerCase(); };
for (const s of ['org', 'infra', 'apps', 'build']) {
  for (const f of fs.readdirSync(`src/content/${s}/studies`)) { const x = YAML.parse(fs.readFileSync(`src/content/${s}/studies/${f}`, 'utf8')), id = `${s}/${f}`;
    if (x.doi) use.push({ id, doi: x.doi.toLowerCase(), who: x.authors, year: x.year, title: x.title });
    for (const e of x.evidence.sources) { const d = doiOf(e.url); if (d) use.push({ id, doi: d, who: e.label, year: +e.label.match(/(19|20)\d\d/)?.[0] }); } }
  for (const f of fs.readdirSync(`src/content/${s}/chapters`)) { const t = fs.readFileSync(`src/content/${s}/chapters/${f}`, 'utf8');
    for (const m of t.matchAll(/\[([^\]]+)\]\((https:\/\/doi\.org\/[^)\s]+)\)/g)) use.push({ id: `${s}/${f}`, doi: doiOf(m[2]), who: m[1], year: +m[1].match(/(19|20)\d\d/)?.[0] || undefined }); }
}
async function get(u) { for (let i = 0; i < 6; i++) { try { const r = await fetch(u, { headers: { 'user-agent': 'edu-site-builder/1.0' }, signal: AbortSignal.timeout(20000) }); if (r.ok) return await r.json(); if (r.status === 404) return null; } catch { /* 重試 */ } await new Promise(r => setTimeout(r, 1500 * (i + 1))); } throw new Error('連線失敗 ' + u); }
const all = [...new Set(use.map(u => u.doi))], cr = new Map(), oa = new Map();
// 每次批次查 40 個 DOI，批次查不到的再個別查
for (let i = 0; i < all.length; i += 40) { const r = await get(`https://api.crossref.org/works?rows=60&select=DOI,title,subtitle,author,issued,published-print,published-online,updated-by&filter=${all.slice(i, i + 40).map(d => 'doi:' + encodeURIComponent(d)).join(',')}`); r.message.items.forEach(m => cr.set(m.DOI.toLowerCase(), m)); }
for (const d of all) if (!cr.has(d)) cr.set(d, (await get(`https://api.crossref.org/works/${encodeURIComponent(d)}`))?.message);
for (let i = 0; i < all.length; i += 40) { const o = await get(`https://api.openalex.org/works?per-page=60&select=doi,is_retracted&filter=doi:${all.slice(i, i + 40).filter(d => !/[,|]/.test(d)).map(encodeURIComponent).join('|')}`).catch(() => null); o?.results.forEach(m => oa.set(m.doi.slice(16).toLowerCase(), m.is_retracted)); }
for (const u of use) { const m = cr.get(u.doi); if (!m) { err.push(`${u.id}: 查無 DOI ${u.doi}（${u.who}）`); continue; }
  const years = [m.issued, m['published-print'], m['published-online']].map(x => x?.['date-parts']?.[0]?.[0]).filter(Boolean), au = (m.author || []).map(a => norm(a.family || a.name));
  if (u.year && !years.some(y => Math.abs(y - u.year) <= 0)) (YEAR_OK[u.doi] || years.some(y => Math.abs(y - u.year) <= 1) ? note : err).push(`${u.id}: 年份 ${u.year}／Crossref ${years}　${u.who}${YEAR_OK[u.doi] ? `（${YEAR_OK[u.doi]}）` : ''}`);
  if (!au.length) note.push(`${u.id}: Crossref 沒有作者資料　${u.who}／${m.title?.[0]}`); else if (!au.some(a => a && norm(u.who).includes(a))) (u.title ? err : note).push(`${u.id}: 作者 ${u.who}／${m.author[0].family}　${m.title?.[0]}`);
  if (u.title) { const a = norm(u.title), b = norm(m.title?.[0] + (m.subtitle?.[0] || '')); if (!(a.includes(b.slice(0, 40)) || b.includes(a.slice(0, 40)))) err.push(`${u.id}: 題名 ${u.title}／${m.title?.[0]}`); }
  if (oa.get(u.doi) || (m['updated-by'] || []).some(x => /retraction/i.test(x.type))) err.push(`${u.id}: 已撤稿 ${u.doi}`); }
console.log(`核對 ${use.length} 筆引用（${all.length} 個 DOI）`); if (note.length) console.log('提醒：\n' + note.join('\n')); if (err.length) { console.error('錯誤：\n' + err.join('\n')); process.exit(1); }
console.log('沒有錯誤');
