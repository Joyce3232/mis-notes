// 全站互動。多頁網站與單檔版共用同一份：setup 只執行一次，init 在每次換頁後執行。
const store = { get(k, d = []) { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } }, set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* 無法儲存時略過 */ } } };
const KEY = 'mis-read', LANG = 'mis-lang', html = document.documentElement;
const el = (tag, props = {}, ...kids) => { const n = Object.assign(document.createElement(tag), props); n.append(...kids); return n; };
// 中英並列的文字，結構和 Bi.astro 相同
const bi = (zh, en, row = false) => !en || zh === en ? document.createTextNode(zh) : el('span', { className: row ? 'bi row' : 'bi' }, el('span', { className: 'zh', lang: 'zh-Hant', textContent: zh }), el('span', { className: 'en', lang: 'en', textContent: en }));
const say = (n, zh, en) => zh ? n.replaceChildren(bi(zh, en)) : n.replaceChildren();

// 選單、輸入框提示與頁面標題不能並列兩種語言，改用屬性裡的文字
function attrs() { const l = html.dataset.lang; document.querySelectorAll('title,option[data-zh],optgroup[data-zh],input[data-zh]').forEach(n => { const s = n.dataset[l]; if (!s) return; if (n.tagName === 'OPTGROUP') n.label = s; else if (n.tagName === 'INPUT') n.placeholder = s; else n.textContent = s; }); }
function setLang(l) {
  // 切換後段落高度會變，先記住畫面上第一段的位置，換完再捲回來
  const mark = scrollY > 80 ? [...document.querySelectorAll('main .bi:not(.row)')].find(n => { const r = n.getBoundingClientRect(); return r.height && r.bottom > 60; }) : null, top = mark?.getBoundingClientRect().top;
  html.dataset.lang = l; html.lang = l === 'en' ? 'en' : 'zh-Hant-TW'; store.set(LANG, l); attrs();
  document.querySelectorAll('.lang [data-set]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.set === l)));
  if (mark) scrollBy({ top: mark.getBoundingClientRect().top - top, behavior: 'instant' });
}
export function setup() { document.querySelectorAll('.lang [data-set]').forEach(b => { b.onclick = () => setLang(b.dataset.set); }); setLang(store.get(LANG, 'zh') === 'en' ? 'en' : 'zh'); }

function home(root) {
  const resume = root.querySelector('#resume'); if (!resume) return;
  const read = store.get(KEY), links = [...root.querySelectorAll('.chapters [data-key]')];
  links.forEach(a => { if (read.includes(a.dataset.key)) { a.classList.add('read'); a.append(el('small', {}, bi('已讀', 'Read'))); } });
  const last = links.findIndex(a => a.dataset.key === read.at(-1));
  const next = [...links.slice(last + 1), ...links].find(a => !read.includes(a.dataset.key));
  if (read.length && next) { resume.href = next.getAttribute('href'); say(resume, `繼續讀：${next.querySelector('.zh').textContent}`, `Continue: ${next.querySelector('.en').textContent}`); }
}
function chapter(root) {
  const b = root.querySelector('#mark'); if (b) {
    const key = root.querySelector('.chapter').dataset.key;
    const show = () => store.get(KEY).includes(key) ? say(b, '已讀，點一下取消', 'Read. Click to undo') : say(b, '標為已讀', 'Mark as read'); show();
    b.onclick = () => { const r = store.get(KEY); store.set(KEY, r.includes(key) ? r.filter(k => k !== key) : [...r, key]); show(); };
  }
  root.querySelectorAll('.fig-zoom').forEach(z => { z.onclick = () => { const on = z.closest('.fig').classList.toggle('big'); z.setAttribute('aria-pressed', String(on)); z.replaceChildren(on ? bi('縮小', 'Shrink', true) : bi('放大', 'Zoom', true)); }; });
  root.querySelectorAll('.fig-both').forEach(z => { const [zh, en] = z.children; z.onclick = () => { const on = z.closest('.fig').classList.toggle('both'); z.setAttribute('aria-pressed', String(on)); zh.textContent = on ? '收起英文圖' : '並列英文圖'; en.textContent = on ? 'Hide Chinese figure' : 'Show Chinese figure below'; }; });
}
function quiz(root) {
  root.querySelectorAll('.quiz').forEach(q => q.addEventListener('change', e => {
    const input = e.target, f = input.closest('fieldset'); if (!f) return;
    const a = f.dataset.answer; f.dataset.done = String(input.value === a);
    f.querySelectorAll('input').forEach(i => { i.disabled = true; const l = i.closest('label'), tag = (c, zh, en) => { l.classList.add(c); l.append(el('span', { className: 'tag' }, bi(zh, en))); }; if (i.value === a) tag('right', '正確', 'Correct'); else if (i === input) tag('wrong', '你的答案', 'Your answer'); });
    f.querySelector('details').open = true;
    const sets = [...q.querySelectorAll('fieldset')], done = sets.filter(s => s.dataset.done), ok = done.filter(s => s.dataset.done === 'true').length;
    say(q.querySelector('.score'), `已答 ${done.length}/${sets.length} 題，答對 ${ok} 題`, `${done.length} of ${sets.length} answered, ${ok} correct`);
  }));
}
function glossary(root) {
  const box = root.querySelector('#t'); if (!box) return; const rows = [...box.children, ...root.querySelectorAll('#ab>div')], part = root.querySelector('#abbr'), n = root.querySelector('#tn');
  root.querySelector('#gq').addEventListener('input', e => { const v = e.target.value.trim().toLowerCase(); let c = 0; rows.forEach(r => { r.hidden = !r.textContent.toLowerCase().includes(v); if (!r.hidden) c++; }); part.hidden = !part.querySelector('dl>div:not([hidden])'); if (!v) say(n, ''); else if (c) say(n, `符合 ${c} 個`, `${c} found`); else say(n, '找不到，換個說法試試', 'Nothing found. Try another word'); });
}
function studies(root) {
  const f = root.querySelector('#f'); if (!f) return; const cards = [...root.querySelectorAll('#list .study')];
  f.addEventListener('change', () => { let n = 0; const ch = f.elements.chapter.value, st = f.elements.status.value;
    for (const c of cards) { const ok = (!ch || c.dataset.chapter === ch || c.dataset.subject === ch) && (!st || c.dataset.status === st); c.hidden = !ok; if (ok) n++; }
    const out = root.querySelector('#count'); if (n) out.replaceChildren(bi(`${n} 篇`, n === 1 ? '1 study' : `${n} studies`, true)); else say(out, '沒有符合的文獻，請放寬條件', 'No match. Try fewer filters'); });
}
function search(root, load) {
  const q = root.querySelector('#q'); if (!q) return; const r = root.querySelector('#r'), msg = root.querySelector('#msg'); let data = null;
  const run = async () => {
    const words = q.value.trim().toLowerCase().split(/\s+/).filter(Boolean);
    if (!words.length) { r.replaceChildren(); say(msg, ''); return; }
    try { data ??= (await load(q.dataset.src)).map(d => ({ ...d, T: d.t.join(' ').toLowerCase(), H: [...d.t, ...d.s].join(' ').toLowerCase() })); } catch { say(msg, '搜尋資料載入失敗，請重新整理頁面', 'Search data failed to load. Please refresh the page'); return; }
    const score = d => words.filter(w => d.T.includes(w)).length * 2 + words.filter(w => d.H.includes(w)).length;
    const hits = data.filter(d => words.every(w => d.H.includes(w) || d.x.includes(w))).sort((a, z) => score(z) - score(a));
    if (hits.length) say(msg, `${hits.length} 筆結果${hits.length > 60 ? '，顯示前 60 筆' : ''}`, `${hits.length} result${hits.length > 1 ? 's' : ''}${hits.length > 60 ? ', showing the first 60' : ''}`); else say(msg, '找不到，換個說法試試', 'Nothing found. Try another word');
    r.replaceChildren(...hits.slice(0, 60).map(h => el('li', {}, el('small', {}, bi(...h.k, true)), el('a', { href: h.u }, bi(...h.t)), el('p', {}, bi(...h.s)))));
  };
  q.addEventListener('input', run);
}
function exam(root) {
  const f = root.querySelector('#exam'); if (!f) return; const bank = JSON.parse(root.querySelector('#bank').textContent), out = root.querySelector('#paper');
  const mix = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  f.addEventListener('submit', e => { e.preventDefault(); const parts = [...f.querySelectorAll('[name=part]:checked')].map(i => i.value);
    const note = root.querySelector('#exam-msg'); if (!parts.length) { say(note, '請至少勾選一篇', 'Choose at least one part'); return; } say(note, '');
    const pick = mix(bank.filter(q => parts.includes(q.s))).slice(0, +f.elements.n.value);
    const box = el('section', { className: 'quiz' }), ol = el('ol'), num = t => el('b', { textContent: t });
    pick.forEach((q, i) => { const order = mix([0, 1, 2, 3]), fs = el('fieldset'), ans = 'ABCD'[order.indexOf(q.a)]; fs.dataset.answer = String(order.indexOf(q.a)); fs.append(el('legend', {}, el('span', { className: 'q' }, num(`${i + 1}.`), bi(...q.q))));
      order.forEach((k, j) => fs.append(el('label', {}, el('input', { type: 'radio', name: `x${i}`, value: String(j) }), num(`${'ABCD'[j]}.`), el('span', { className: 'o' }, bi(...q.o[k])))));
      fs.append(el('details', {}, el('summary', {}, bi('看解析', 'Explanation', true)), el('p', {}, el('strong', {}, bi(`答案 ${ans}`, `Answer: ${ans}`, true))), el('p', {}, bi(...q.e)), el('p', {}, el('a', { href: q.u }, bi(`回第 ${q.c} 章`, `Back to Chapter ${q.c}`, true))))); ol.append(el('li', {}, fs)); });
    box.append(ol, el('p', { className: 'score', role: 'status' })); out.replaceChildren(box); quiz(out); out.scrollIntoView({ block: 'start' }); });
}
export function init(root = document, load = async u => (await fetch(u)).json()) { attrs(); home(root); chapter(root); quiz(root); glossary(root); studies(root); search(root, load); exam(root); }
