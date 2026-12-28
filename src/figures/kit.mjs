// 圖示的共用零件。顏色都用 CSS 變數，深淺色模式會一起切換。
// T 先輸出記號，paint() 再換成中文或英文的 <text>。座標只寫一次，兩種語言共用。
const OPEN = '\u0001', CLOSE = '\u0002';
const draw = ({ x, y, s, z, a, c, b }) => { const L = String(s).split('|');
  return `<text class="t-${c}" font-size="${z}" text-anchor="${a}"${b ? ' font-weight="700"' : ''}>${L.map((l, i) => `<tspan x="${x}" y="${+(y + z * .36 + (i - (L.length - 1) / 2) * z * 1.35).toFixed(1)}">${l}</tspan>`).join('')}</text>`; };
// 英文字寬估計（單位 em），用來換行與縮小字級
const em = (s, b) => [...s].reduce((n, ch) => n + (/[iljtfrI.,'|:;!()\- ]/.test(ch) ? .32 : /[mwMW]/.test(ch) ? .86 : /[A-Z]/.test(ch) ? .67 : .555), 0) * (b ? 1.06 : 1);
const wrap = (s, w, z, b) => s.split(' ').reduce((L, t) => { const last = L.at(-1); if (last && em(`${last} ${t}`, b) * z <= w) L[L.length - 1] = `${last} ${t}`; else L.push(t); return L; }, []);
const fit = o => { if (!o.w) return o; for (let z = o.z; ; z -= .5) { const L = o.s.includes('|') ? o.s.split('|') : wrap(o.s, o.w, z, o.b); if (z <= 11 || (Math.max(...L.map(l => em(l, o.b) * z)) <= o.w && (!o.h || L.length * z * 1.3 <= o.h))) return { ...o, z, s: L.join('|') }; } };
export const paint = (body, tr) => body.replace(/\u0001(.*?)\u0002/g, (_, j) => { const o = JSON.parse(j); if (!tr) return draw(o); const t = tr(o.s), [s, { dx = 0, dy = 0, ...more } = {}] = Array.isArray(t) ? t : [t]; return draw(fit({ ...o, ...more, s, x: o.x + dx, y: o.y + dy })); });
export const strings = body => [...body.matchAll(/\u0001(.*?)\u0002/g)].map(m => String(JSON.parse(m[1]).s));
export const T = (x, y, s, { z = 15, a = 'middle', c = 'ink', b = 0, w = 0, h = 0 } = {}) => OPEN + JSON.stringify({ x, y, s: String(s), z, a, c, b, w, h }) + CLOSE;
export const B = (x, y, w, h, s = '', { k = '', z = 15, b = 0, r = 8 } = {}) => `<rect class="box ${k}" x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}"/>${s ? T(x + w / 2, y + h / 2, s, { z, b, w: w - 8, h: h - 4 }) : ''}`;
const head = (x, y, ang) => { const p = (d, o) => `${(x - d * Math.cos(ang) + o * Math.sin(ang)).toFixed(1)},${(y - d * Math.sin(ang) - o * Math.cos(ang)).toFixed(1)}`; return `<polygon class="ah" points="${x},${y} ${p(10, 5)} ${p(10, -5)}"/>`; };
export const A = (x1, y1, x2, y2, { d = '' } = {}) => { const g = Math.atan2(y2 - y1, x2 - x1); return `<path class="ar${d ? ' dash' : ''}" d="M${x1} ${y1}L${(x2 - 8 * Math.cos(g)).toFixed(1)} ${(y2 - 8 * Math.sin(g)).toFixed(1)}"/>${head(x2, y2, g)}`; };
// 曲線箭頭：最後一段的方向由控制點決定
export const Q = (x1, y1, cx, cy, x2, y2) => { const g = Math.atan2(y2 - cy, x2 - cx); return `<path class="ar" d="M${x1} ${y1}Q${cx} ${cy} ${(x2 - 8 * Math.cos(g)).toFixed(1)} ${(y2 - 8 * Math.sin(g)).toFixed(1)}"/>${head(x2, y2, g)}`; };
export const L = (x1, y1, x2, y2, c = 'ln') => `<path class="${c}" d="M${x1} ${y1}L${x2} ${y2}"/>`;
export const P = (d, c) => `<path class="${c}" d="${d}"/>`;
export const curve = (f, a, b, n, X, Y, c) => P(Array.from({ length: n + 1 }, (_, i) => { const v = a + (b - a) * i / n; return `${i ? 'L' : 'M'}${X(v).toFixed(1)} ${Y(f(v)).toFixed(1)}`; }).join(''), c);
// 引線＋文字：點在構造上，文字在外側
export const lead = (x, y, tx, ty, s, a = 'middle', o = {}) => `<path class="ld" d="M${x} ${y}L${tx} ${ty}"/><circle class="dt" cx="${x}" cy="${y}" r="3"/>${T(tx + (a === 'start' ? 5 : a === 'end' ? -5 : 0), ty + (a === 'middle' ? (ty < y ? -11 : 11) : 0), s, { a, ...o })}`;
export const axes = (x, y, w, h, xl, yl) => `${L(x, y, x + w, y, 'ax')}${L(x, y - h, x, y, 'ax')}${T(x + w / 2, y + 40, xl, { c: 'soft', z: 14 })}${T(x, y - h - 14, yl, { c: 'soft', z: 14, a: 'start' })}`;
export const svg = (w, h, body, alt, cls = '') => `<svg class="${cls}" viewBox="0 0 ${w} ${h}" role="img" aria-label="${alt.replace(/"/g, '＂')}">${body}</svg>`;
