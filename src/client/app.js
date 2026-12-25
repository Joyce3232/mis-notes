// 全站互動。多頁網站與單檔版共用同一份:單檔版每次換頁後會再呼叫一次 init。
const store = { get(k) { try { return JSON.parse(localStorage.getItem(k) || '[]'); } catch { return []; } }, set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* 無法儲存時略過 */ } } };
const KEY = 'mis-read';
const el = (tag, props = {}, ...kids) => { const n = Object.assign(document.createElement(tag), props); n.append(...kids); return n; };

function home(root) {
  const resume = root.querySelector('#resume'); if (!resume) return;
  const read = store.get(KEY), links = [...root.querySelectorAll('.chapters [data-key]')];
  links.forEach(a => { if (read.includes(a.dataset.key)) { a.classList.add('read'); a.append(el('small', { textContent: '已讀' })); } });
  const last = links.findIndex(a => a.dataset.key === read.at(-1));
  const next = [...links.slice(last + 1), ...links].find(a => !read.includes(a.dataset.key));
  if (read.length && next) { resume.href = next.getAttribute('href'); resume.textContent = `繼續讀：${next.querySelector('span').textContent}`; }
}
function chapter(root) {
  const b = root.querySelector('#mark'); if (b) {
    const key = root.querySelector('.chapter').dataset.key;
    const show = () => { b.textContent = store.get(KEY).includes(key) ? '已讀，點一下取消' : '標為已讀'; }; show();
    b.onclick = () => { const r = store.get(KEY); store.set(KEY, r.includes(key) ? r.filter(k => k !== key) : [...r, key]); show(); };
  }
  root.querySelectorAll('.fig-zoom').forEach(z => { z.onclick = () => { const on = z.closest('.fig').classList.toggle('big'); z.setAttribute('aria-pressed', String(on)); z.textContent = on ? '縮小' : '放大'; }; });
}
function quiz(root) {
  root.querySelectorAll('.quiz').forEach(q => q.addEventListener('change', e => {
    const input = e.target, f = input.closest('fieldset'); if (!f) return;
    const a = f.dataset.answer; f.dataset.done = String(input.value === a);
    f.querySelectorAll('input').forEach(i => { i.disabled = true; const l = i.closest('label'); if (i.value === a) l.classList.add('right'); else if (i === input) l.classList.add('wrong'); });
    f.querySelector('details').open = true;
    const sets = [...q.querySelectorAll('fieldset')], done = sets.filter(s => s.dataset.done), ok = done.filter(s => s.dataset.done === 'true').length;
    q.querySelector('.score').textContent = `已答 ${done.length}/${sets.length} 題，答對 ${ok} 題`;
  }));
}
function glossary(root) {
  const box = root.querySelector('#t'); if (!box) return; const rows = [...box.children], n = root.querySelector('#tn');
  root.querySelector('#gq').addEventListener('input', e => { const v = e.target.value.trim().toLowerCase(); let c = 0; rows.forEach(r => { r.hidden = !r.textContent.toLowerCase().includes(v); if (!r.hidden) c++; }); n.textContent = v ? (c ? `符合 ${c} 個` : '找不到，換個說法或試試英文') : ''; });
}
function studies(root) {
  const f = root.querySelector('#f'); if (!f) return; const cards = [...root.querySelectorAll('#list .study')];
  f.addEventListener('change', () => { let n = 0; const ch = f.elements.chapter.value, st = f.elements.status.value;
    for (const c of cards) { const ok = (!ch || c.dataset.chapter === ch || c.dataset.subject === ch) && (!st || c.dataset.status === st); c.hidden = !ok; if (ok) n++; }
    root.querySelector('#count').textContent = n ? `${n} 篇` : '沒有符合的文獻，請放寬條件'; });
}
function search(root, load) {
  const q = root.querySelector('#q'); if (!q) return; const r = root.querySelector('#r'), msg = root.querySelector('#msg'); let data = null;
  const run = async () => {
    const words = q.value.trim().toLowerCase().split(/\s+/).filter(Boolean);
    if (!words.length) { r.replaceChildren(); msg.textContent = ''; return; }
    try { data ??= await load(q.dataset.src); } catch { msg.textContent = '搜尋資料載入失敗，請重新整理頁面'; return; }
    const head = d => (d.t + d.s).toLowerCase(), score = d => words.filter(w => d.t.toLowerCase().includes(w)).length * 2 + words.filter(w => head(d).includes(w)).length;
    const hits = data.filter(d => words.every(w => head(d).includes(w) || d.x.includes(w))).sort((a, z) => score(z) - score(a));
    msg.textContent = hits.length ? `${hits.length} 筆結果` : '找不到，換個說法或試試英文名詞';
    r.replaceChildren(...hits.slice(0, 60).map(h => el('li', {}, el('a', { href: h.u, textContent: h.t }), el('p', { textContent: `${h.k}・${h.s}` }))));
  };
  q.addEventListener('input', run);
}
function exam(root) {
  const f = root.querySelector('#exam'); if (!f) return; const bank = JSON.parse(root.querySelector('#bank').textContent), out = root.querySelector('#paper');
  const mix = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  f.addEventListener('submit', e => { e.preventDefault(); const parts = [...f.querySelectorAll('[name=part]:checked')].map(i => i.value);
    const note = root.querySelector('#exam-msg'); if (!parts.length) { note.textContent = '請至少勾選一篇'; return; } note.textContent = '';
    const pick = mix(bank.filter(q => parts.includes(q.s))).slice(0, +f.elements.n.value);
    const box = el('section', { className: 'quiz' }), ol = el('ol');
    pick.forEach((q, i) => { const order = mix([0, 1, 2, 3]), fs = el('fieldset'); fs.dataset.answer = String(order.indexOf(q.a)); fs.append(el('legend', { textContent: `${i + 1}. ${q.q}` }));
      order.forEach((k, j) => { const inp = el('input', { type: 'radio', name: `x${i}`, value: String(j) }); fs.append(el('label', {}, inp, ' ', el('span', { textContent: `${'ABCD'[j]}. ${q.o[k]}` }))); });
      fs.append(el('details', {}, el('summary', { textContent: '看解析' }), el('p', {}, el('strong', { textContent: `答案 ${'ABCD'[order.indexOf(q.a)]}。` }), q.e, ' ', el('a', { href: q.u, textContent: `回第 ${q.c} 章` })))); ol.append(el('li', {}, fs)); });
    box.append(ol, el('p', { className: 'score', role: 'status' })); out.replaceChildren(box); quiz(out); out.scrollIntoView({ block: 'start' }); });
}
export function init(root = document, load = async u => (await fetch(u)).json()) { home(root); chapter(root); quiz(root); glossary(root); studies(root); search(root, load); exam(root); }
