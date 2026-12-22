// The teacher page. It reads the same question files as the apps, so it's always up to date.
// Nothing about students is here: progress stays on each student's phone.
// Address: #<class>/<unit>/<lesson>, so any lesson can be bookmarked.
const HOME = 'https://shuenshuentan.github.io/la-liada/';
// src: classes with the same src share questions, so they share flags too.
const CLASSES = [
  { id: 'b7', dir: 'b7/', src: 'principiante', name: 'Beginner, Grade 7' },
  { id: 'b8', dir: 'b8/', src: 'principiante', name: 'Beginner, Grade 8' },
  { id: 'g7', dir: 'g7/', src: 'intermedio', name: 'Intermediate, Grade 7' },
  { id: 'g8', dir: 'g8/', src: 'intermedio', name: 'Intermediate, Grade 8' },
  { id: 'a8', dir: '', src: 'avanzado', name: 'Advanced, Grade 8' },
];
const KEY = 'laliada-profe-v1';
const root = document.getElementById('profe');
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const shuffle = (a) => a.map((x) => [Math.random(), x]).sort((p, q) => p[0] - q[0]).map((p) => p[1]);
const eye = () => `<svg class="eye" viewBox="0 0 120 84" aria-hidden="true">
  <path d="M22 22L12 9M44 11L39 -2M76 11L81 -2M98 22L108 9" stroke="#1C0B33" stroke-width="7" stroke-linecap="round"/>
  <path d="M6 45Q60 -14 114 45Q60 98 6 45Z" fill="#fff" stroke="#1C0B33" stroke-width="7" stroke-linejoin="round"/>
  <g class="iris"><circle cx="60" cy="44" r="21" fill="#7B4DFF"/><circle cx="60" cy="44" r="11" fill="#1C0B33"/><circle cx="67" cy="37" r="5" fill="#fff"/></g></svg>`;
let flags = {};
try { flags = JSON.parse(localStorage.getItem(KEY)) || {}; } catch {}

let C, D, U, L;   // class, its content, unit, lesson
const load = (c) => import(new URL(`../${c.dir}content.js`, import.meta.url));
const url = () => HOME + C.dir;
const right = (it) => (it.k === 'fix' ? it.w.map((w, i) => (i === it.bad ? it.fix : w)).join(' ') : `${it.stem} ${it.opts[0][0]}`);
const here = (k) => D.ITEMS.filter((it) => D.SKILLS[it.s].u === U.n && it.l === L && it.k === k);
const words = () => Object.keys(D.SKILLS).find((s) => D.SKILLS[s].u === U.n && D.SKILLS[s].words);
const reviewKeys = () => [...U.lessons[L - 1][2], `${words()}${L}`];

async function route() {
  const [c, u, l] = location.hash.slice(1).split('/');
  C = CLASSES.find((x) => x.id === c) || CLASSES[0];
  D = await load(C);
  const ready = D.UNITS.filter((x) => x.ready);
  U = ready.find((x) => x.n === Number(u)) || ready[0];
  L = [1, 2, 3].includes(Number(l)) ? Number(l) : 1;
  render();
}
const go = (c, u, l) => { location.hash = [c, u, l].filter(Boolean).join('/'); };

function item(it) {
  const f = `${C.src}:${it.id}`, on = !!flags[f], also = D.ALSO[it.id];
  const body = it.k === 'fix'
    ? `<p class="es" lang="es">${it.w.map((w, i) => (i === it.bad ? `<s>${esc(w)}</s> <mark>${esc(it.fix)}</mark>` : esc(w))).join(' ')}</p>
       <p class="en">${esc(it.en)}</p><p>${esc(it.why)}${also ? ` Also accepted: ${also.map(esc).join(', ')}.` : ''}</p><p class="say" lang="es">${esc(it.say)}</p>`
    : `<p class="es" lang="es">${esc(it.stem)}</p><p class="en">${esc(it.en)}</p>
       <ul>${it.opts.map(([t, say, why], i) => `<li class="${i ? 'no' : ''}">${i ? `<span lang="es">${esc(t)}</span>` : `<mark lang="es"><b>${esc(t)}</b></mark>`} ${esc(why)} <i lang="es">${esc(say)}</i></li>`).join('')}</ul>`;
  return `<article class="item"><div>${body}</div><button type="button" class="flag" data-flag="${esc(f)}" aria-pressed="${on}">${on ? 'Flagged' : 'Flag'}</button></article>`;
}

function render() {
  const fix = here('fix'), end = here('end'), keys = reviewKeys(), n = Object.keys(flags).length;
  const ojos = Object.values(D.OJOS).filter((o) => keys.includes(o.l ? `${o.s}${o.l}` : o.s));
  root.innerHTML = `
    <header class="top"><div class="wrap"><h1 class="big">La Liada, for teachers</h1>
      <p>Read every question with its answer, or put the jokes on the big screen and let the class shout.</p>
      <div class="classes" role="group" aria-label="Class">${CLASSES.map((c) => `<button type="button" data-class="${c.id}" aria-pressed="${c === C}">${c.name}</button>`).join('')}</div></div></header>
    <div class="wrap">
      <div class="share"><img src="qr/${C.id}.svg" alt="QR code for the ${C.name} app"><div><h2>Give students the app</h2><p class="url">${url().replace('https://', '')}</p>
        </div><div class="row" style="grid-column: 1 / -1"><button type="button" class="btn" data-act="qr">Show the QR code big</button><button type="button" class="btn" data-act="copy">Copy the link</button><a class="btn" href="../${C.dir}?profe" target="_blank" rel="noopener">Try it with every level open</a></div></div>
      <div class="pick">
        <div class="tabs" role="group" aria-label="Unit">${D.UNITS.filter((u) => u.ready).map((u) => `<button type="button" data-unit="${u.n}" aria-pressed="${u === U}">Unit ${u.n}, <span lang="es">${esc(u.name)}</span></button>`).join('')}</div>
        <div class="tabs" role="group" aria-label="Lesson">${U.lessons.map((l, i) => `<button type="button" data-lesson="${i + 1}" aria-pressed="${i + 1 === L}">Lesson ${i + 1}</button>`).join('')}</div>
        <h2 class="big" lang="es">${esc(U.lessons[L - 1][0])}</h2><p class="g" lang="es">${esc(U.lessons[L - 1][1])}</p>
        <div class="row"><button type="button" class="btn ink" data-act="big">Play on the big screen</button><button type="button" class="btn" data-act="print">Print this lesson</button>
          ${n ? `<button type="button" class="btn" data-act="flags">Copy my flagged list (${n})</button>` : ''}</div>
      </div>
      <section><h3>Fix the joke</h3><p class="en">Students tap the wrong piece in level 2 and type the right one in level 3.</p>${fix.map(item).join('')}</section>
      <section><h3>Pick the ending</h3><p class="en">Level 1. The right ending is marked, and the glove answers each wrong one.</p>${end.map(item).join('')}</section>
      <section><h3 lang="es">Repaso</h3><p class="en">The revision windows for this lesson.</p><div class="cards">${keys.flatMap((k) => D.REVIEW[k]).map((p) => `<div class="card"><h4 lang="es">${esc(p.t)}</h4><p>${esc(p.en)}</p><dl>${p.ex.map(([a, b]) => `<dt lang="es">${esc(a)}</dt><dd>${esc(b)}</dd>`).join('')}</dl></div>`).join('')}</div></section>
      <section><h3 lang="es">¡Ojo!</h3><p class="en">The exceptions the eye points out.</p><div class="cards">${ojos.map((o) => `<div class="card ojo">${eye()}<h4 lang="es">${esc(o.t)}</h4><p>${esc(o.en)}</p><ul lang="es">${o.ex.map((x) => `<li>${esc(x)}</li>`).join('')}</ul></div>`).join('')}</div></section>
      <p class="foot">Found a mistake? Flag the question, then copy your flagged list and send it on. Flags are saved in this browser only. This page has no student results: each student’s progress stays on their own phone.</p>
    </div>`;
}

function toast(t) {
  document.querySelector('.toast')?.remove();
  const d = document.createElement('div'); d.className = 'toast'; d.setAttribute('role', 'status'); d.textContent = t;
  document.body.append(d); setTimeout(() => d.remove(), 2600);
}
async function copy(text, ok) {
  try { await navigator.clipboard.writeText(text); toast(ok); } catch { prompt('Copy this:', text); }
}
async function copyFlags() {
  const out = [];
  for (const src of new Set(CLASSES.map((c) => c.src))) {
    const c = CLASSES.find((x) => x.src === src), d = await load(c);
    for (const it of d.ITEMS) if (flags[`${src}:${it.id}`]) out.push(`${c.name.split(',')[0]}, unit ${d.SKILLS[it.s].u}, lesson ${it.l} (${it.id}): ${right(it)}`);
  }
  copy(out.join('\n'), 'Flagged list copied.');
}

// ─── big screen ────────────────────────────────────────────────
function screen(cls) {
  const d = document.createElement('dialog');
  document.body.append(d); d.className = cls; d.showModal();
  document.documentElement.requestFullscreen?.().catch(() => {});
  d.addEventListener('close', () => { d.remove(); if (document.fullscreenElement) document.exitFullscreen(); });
  // Leaving full screen with Esc also closes the big screen.
  const out = () => { if (!document.fullscreenElement) { document.removeEventListener('fullscreenchange', out); if (d.open) d.close(); } };
  document.addEventListener('fullscreenchange', out);
  return d;
}
function showQr() {
  const d = screen('');
  d.setAttribute('aria-label', 'QR code');
  d.innerHTML = `<div class="bs qr"><div class="bs-top" style="width: 100%"><span>${C.name}</span><button type="button" class="btn">Close</button></div><div class="bs-main" style="align-items: center"><img src="qr/${C.id}.svg" alt="QR code"><p class="url">${url().replace('https://', '')}</p></div></div>`;
  d.querySelector('button').onclick = () => d.close();
}
function bigScreen() {
  const d = screen(''), list = shuffle([...here('fix'), ...here('end')]);
  d.setAttribute('aria-label', 'Big screen');
  let i = 0, q;
  const start = () => { const it = list[i]; q = { it, picks: [], done: false, en: false, order: it.k === 'end' ? shuffle([0, 1, 2]) : it.w.map((_, j) => j) }; draw(); };
  const draw = () => {
    const { it, picks, done, en, order } = q, fix = it.k === 'fix', ans = fix ? it.bad : 0, last = picks[picks.length - 1];
    const say = done ? (fix ? it.say : it.opts[0][1]) : last === undefined ? '' : fix ? 'Esa palabra es inocente.' : it.opts[last][1];
    const why = !done ? '' : fix ? it.why : it.opts[0][2], ojo = done && D.OJOS[D.OJO_FOR[it.id]];
    d.style.setProperty('--bg', fix ? 'var(--teal)' : 'var(--orange)');
    d.innerHTML = `<div class="bs"><div class="bs-top"><span>${i + 1} of ${list.length}</span><button type="button" class="btn" data-b="x">Close</button></div>
      <div class="bs-main"><h2 class="big" lang="es">${fix ? 'Este chiste está roto' : esc(it.stem)}</h2>
        <div class="${fix ? 'words' : 'opts'}" lang="es">${order.map((o) => `<button type="button" data-o="${o}" class="${done && o === ans ? 'yes' : picks.includes(o) && o !== ans ? 'no' : ''}">${esc(fix ? (done && o === ans ? it.fix : it.w[o]) : it.opts[o][0])}</button>`).join('')}</div>
        <div class="bs-notes">${say || en ? `<div class="bs-say" aria-live="polite">${say ? `<b lang="es">${esc(say)}</b>` : ''}${esc(why)} ${en || done ? `<i>${esc(it.en)}</i>` : ''}</div>` : ''}
        ${ojo ? `<div class="bs-say bs-ojo">${eye()}<div><b lang="es">¡Ojo! ${esc(ojo.t)}</b>${esc(ojo.en)}</div></div>` : ''}</div></div>
      <div class="bs-foot"><div class="row"><button type="button" class="btn" data-b="-" ${i ? '' : 'disabled hidden'}>Back</button>${done || en ? '' : '<button type="button" class="btn" data-b="en">Show the English</button>'}</div>
        <button type="button" class="btn ink" data-b="+">${!done ? 'Show the answer' : i + 1 < list.length ? 'Next' : 'Finish'}</button></div></div>`;
    d.querySelector('[data-b="+"]').focus();
  };
  const act = (b) => {
    if (b === 'x') return d.close();
    if (b === 'en') { q.en = true; return draw(); }
    if (b === '-') { if (i) { i--; start(); } return; }
    if (!q.done) { q.done = true; return draw(); }
    if (++i < list.length) start(); else d.close();
  };
  d.addEventListener('click', (e) => {
    const t = e.target.closest('[data-b],[data-o]');
    if (!t) return;
    if (t.dataset.b) return act(t.dataset.b);
    if (q.done) return;
    const o = Number(t.dataset.o);
    if (!q.picks.includes(o)) q.picks.push(o);
    if (o === (q.it.k === 'fix' ? q.it.bad : 0)) q.done = true;
    draw();
  });
  // Arrow keys and presentation remotes.
  d.addEventListener('keydown', (e) => {
    const b = { ArrowRight: '+', PageDown: '+', ArrowLeft: '-', PageUp: '-' }[e.key];
    if (b) { e.preventDefault(); act(b); }
  });
  start();
}

root.addEventListener('click', (e) => {
  const t = e.target.closest('[data-class],[data-unit],[data-lesson],[data-flag],[data-act]');
  if (!t) return;
  const { class: c, unit, lesson, flag, act } = t.dataset;
  if (c) go(c);
  if (unit) go(C.id, unit, 1);
  if (lesson) go(C.id, U.n, lesson);
  if (flag) {
    if (flags[flag]) delete flags[flag]; else flags[flag] = 1;
    try { localStorage.setItem(KEY, JSON.stringify(flags)); } catch {}
    render(); root.querySelector(`[data-flag="${flag}"]`)?.focus({ preventScroll: true });
  }
  if (act === 'big') bigScreen();
  if (act === 'qr') showQr();
  if (act === 'copy') copy(url(), 'Link copied.');
  if (act === 'print') print();
  if (act === 'flags') copyFlags();
});
window.addEventListener('hashchange', route);
route();
