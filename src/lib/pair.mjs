// 中英並列：把兩份結構相同的 HTML 逐段配對。段落、清單項目與表格儲存格都是一個配對單位。
const VOID = new Set(['br', 'hr', 'img']);
const BOX = new Set(['ul', 'ol', 'table', 'thead', 'tbody', 'tr', 'blockquote']);
const CJK = /[\u3400-\u9fff]/;
export const bi = (zh, en, cls = '') => !en || zh === en ? zh : !zh ? en : `<span class="bi${cls ? ' ' + cls : ''}"><span class="zh" lang="zh-Hant">${zh}</span><span class="en" lang="en">${en}</span></span>`;
// 大標太長時從冒號後面換行，不拆開詞
export const headline = t => t.split(/(?<=：)/).map(x => `<span class="nb">${x}</span>`).join('');
export function blocks(html) {
  const out = [], re = /<(\/?)([a-z][a-z0-9]*)([^>]*)>/g; let depth = 0, start = 0, open = '', m;
  while ((m = re.exec(html))) {
    const [all, close, tag] = m; if (VOID.has(tag)) continue;
    if (!close) { if (depth++ === 0) { start = re.lastIndex; open = all; } }
    else if (--depth === 0) out.push({ tag, open, inner: html.slice(start, m.index) });
  }
  return out;
}
export function pair(zh, en, where = '') {
  const a = blocks(zh), b = blocks(en);
  if (a.length !== b.length) throw new Error(`${where} 段落數不同：中文 ${a.length}（${a.map(x => x.tag)}）、英文 ${b.length}（${b.map(x => x.tag)}）`);
  return a.map((x, i) => { const y = b[i], at = `${where} > ${x.tag}[${i + 1}]`;
    if (x.tag !== y.tag) throw new Error(`${at} 對到英文的 ${y.tag}`);
    if (BOX.has(x.tag)) return `${x.open}${pair(x.inner, y.inner, at)}</${x.tag}>`;
    const fz = x.inner.match(/^\[\[(.*)\]\]$/), fe = y.inner.match(/^\[\[(.*)\]\]$/);
    if (fz || fe) { if (x.inner !== y.inner) throw new Error(`${at} 圖不同：${x.inner}／${y.inner}`); return `<p>${x.inner}</p>`; }
    if (!CJK.test(x.inner) && x.inner.trim() === y.inner.trim()) return `${x.open}${x.inner}</${x.tag}>`;
    return `${x.open}${bi(x.inner, y.inner)}</${x.tag}>`; }).join('\n');
}
