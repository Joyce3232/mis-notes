// 把 dist/ 的所有頁面打包成一個可以直接打開的 HTML 檔。用法：npm run build && npm run bundle
// 每頁的內容放進 <template>，用網址錨點切換：#org-1 是第 1 章，#org-1--quiz 是第 1 章的測驗。
import fs from 'node:fs'; import path from 'node:path';
const DIST = 'dist', OUT = process.argv[2] || 'mis-notes.html';
const walk = d => fs.readdirSync(d, { withFileTypes: true }).flatMap(e => e.isDirectory() ? walk(path.join(d, e.name)) : e.name === 'index.html' ? [path.join(d, e.name)] : []);
const idOf = p => p.replace(/^\/|\/$/g, '').replace(/\//g, '-') || 'home';
const files = walk(DIST), pages = files.map(f => ({ path: '/' + path.relative(DIST, path.dirname(f)).split(path.sep).join('/').replace(/^$/, ''), html: fs.readFileSync(f, 'utf8') })).map(p => ({ ...p, path: p.path === '/' ? '/' : p.path + '/' }));
const ids = new Set(pages.map(p => idOf(p.path))); if (ids.size !== pages.length) throw new Error('頁面代號重複');
const toHash = (u, here) => { if (u.startsWith('#')) return u === '#main' ? u : `#${here}--${u.slice(1)}`; const [p, h] = u.split('#'), id = idOf(p); if (!ids.has(id)) throw new Error(`找不到連結目標：${u}`); return `#${id}${h ? '--' + h : ''}`; };
const links = (html, here) => html.replace(/href="([#/][^"]*)"/g, (_, u) => `href="${toHash(u, here)}"`);
const TITLE = /<title[^>]*>([\s\S]*?)<\/title>/, TITLE_EN = /<title[^>]*data-en="([^"]*)"/;
const pick = (h, re) => { const m = h.match(re); if (!m) throw new Error('頁面結構改變：' + re); return m[1]; };
const tpl = pages.map(p => { const id = idOf(p.path); const main = links(pick(p.html, /<main[^>]*>([\s\S]*)<\/main>/), id).replace(/(<script[^>]*id="bank"[^>]*>)([\s\S]*?)(<\/script>)/, (_, a, j, z) => a + JSON.stringify(JSON.parse(j).map(q => ({ ...q, u: toHash(q.u, id) }))).replace(/</g, '\\u003c') + z);
  return `<template id="p-${id}" data-title="${pick(p.html, TITLE)}" data-title-en="${pick(p.html, TITLE_EN)}" data-subject="${pick(p.html, /<html([^>]*)>/).match(/data-subject="([^"]*)"/)?.[1] ?? ''}">${main}</template>`; });
const home = pages.find(p => p.path === '/').html;
const css = fs.readdirSync(`${DIST}/_astro`).filter(f => f.endsWith('.css')).map(f => fs.readFileSync(`${DIST}/_astro/${f}`, 'utf8')).join('\n');
const js = fs.readFileSync('src/client/app.js', 'utf8').replace(/^export /gm, '');
const index = JSON.stringify(JSON.parse(fs.readFileSync(`${DIST}/index.json`, 'utf8')).map(d => ({ ...d, u: toHash(d.u, 'home') }))).replace(/</g, '\\u003c');
const icon = 'data:image/svg+xml;base64,' + fs.readFileSync(`${DIST}/favicon.svg`).toString('base64');
const title = pick(home, TITLE), titleEn = pick(home, TITLE_EN), desc = pick(home, /<meta name="description" content="([^"]*)"/);
const router = `
const INDEX = JSON.parse(document.getElementById('index').textContent), main = document.getElementById('main'), root = document.documentElement; let now = '', first = true;
document.querySelector('.skip').addEventListener('click', e => { e.preventDefault(); main.focus(); });
function route() {
  let raw = ''; try { raw = decodeURIComponent(location.hash.slice(1)); } catch { /* 錨點格式錯誤時回首頁 */ }
  const [id, anchor] = raw.split('--'), t = document.getElementById('p-' + (id || 'home')) || document.getElementById('p-home');
  if (t.id !== now) {
    now = t.id; main.replaceChildren(t.content.cloneNode(true)); Object.assign(document.querySelector('title').dataset, { zh: t.dataset.title, en: t.dataset.titleEn }); root.dataset.subject = t.dataset.subject;
    document.querySelectorAll('.subjects a').forEach(a => a.dataset.subject === t.dataset.subject ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current'));
    init(document, async () => INDEX); if (!first && !main.querySelector('[autofocus]')) main.focus({ preventScroll: true }); if (!first) main.querySelector('[autofocus]')?.focus({ preventScroll: true });
    if (!anchor && !first) scrollTo(0, 0);
  }
  if (anchor) document.getElementById(anchor)?.scrollIntoView({ block: 'start' }); first = false;
}
addEventListener('hashchange', route); setup(); route();`;
const shell = links(pick(home, /<body>([\s\S]*?)<main/), 'home'), foot = links(pick(home, /<\/main>([\s\S]*?<\/footer>)/), 'home');
const out = `<!DOCTYPE html>
<html lang="zh-Hant-TW" data-lang="zh" data-subject="">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title data-zh="${title}" data-en="${titleEn}">${title}</title>
<meta name="claude:search" content="管理資訊系統（MIS）學習網站，中英並列，可切換主要語言，依 Laudon 課本第 16 版的 15 章編排。每章有重點、圖解、名詞、經典文獻與練習題，另有綜合測驗、名詞表與搜尋。準備管理資訊系統考試時可以當讀書筆記使用。">
<meta name="description" content="${desc}">
<link rel="icon" type="image/svg+xml" href="${icon}">
<style>
${css}
:root[data-theme=light]{color-scheme:light}:root[data-theme=dark]{color-scheme:dark}
main:focus{outline:none}
</style>
</head>
<body>
${shell}<main id="main" class="wrap" tabindex="-1"><noscript><p>這份網站需要開啟瀏覽器的 JavaScript 才能換頁。</p></noscript></main>${foot}
${tpl.join('\n')}
<script type="application/json" id="index">${index}</script>
<script type="module">
${js}${router}
</script>
</body>
</html>
`;
fs.writeFileSync(OUT, out); console.log(`${OUT}：${pages.length} 頁，${(out.length / 1024).toFixed(0)} 千字元，${(fs.statSync(OUT).size / 1048576).toFixed(2)} MB`);
