// La Liada, solo mode. Screens: home (#/), a round (#/ronda/<what>), end of round (#/fin), my progress (#/nivel), the exceptions (#/ojo).
// Revision windows (openReview) open on top of any screen.
// Add ?profe to the address to open every level, for checking the questions.
// Questions live in content.js, the level rules in progress.js. Progress is saved in this browser only.
import * as P from './progress.js';
// Each app (advanced, g7, g8) is a small page that names its own questions file in <html data-content>.
const { APP, UNITS, SKILLS, ITEMS, ALSO, OJOS, OJO_FOR, REVIEW } = await import(new URL(document.documentElement.dataset.content, document.baseURI));

const KEY = APP.key;
const app = document.getElementById('app');
const UNIT_COLORS = ['#A98BFF', '#FF7DAA', '#3BE0C2', '#FF9A3D', '#4FCBF2', '#D9D2E3'];
const ROUND_COLORS = { fix: '#3BE0C2', end: '#FF9A3D', type: '#A98BFF' };
const LEVEL_NAMES = ['', 'Elige', 'Arregla', 'Escribe'];
const ALL_OPEN = new URLSearchParams(location.search).has('profe');
const isLevel = (what) => /^\d-[1-3]-[1-3]$/.test(what);
const levelOpen = (l, n) => ALL_OPEN || P.levelOpen(state, UNIT.n, l, n);
const passed = (l, n) => P.passed(state, UNIT.n, l, n);
const finalOpen = () => ALL_OPEN || P.finalOpen(state, UNIT);

let state = load();
// The unit being studied. Opening a unit that’s ready on the home screen changes it.
let UNIT = UNITS.find((u) => u.ready && u.n === state.unit) || UNITS.find((u) => u.ready);
const unitSkills = () => Object.keys(SKILLS).filter((s) => SKILLS[s].u === UNIT.n);
const unitItems = () => ITEMS.filter((it) => SKILLS[it.s].u === UNIT.n);
const wordsSkill = () => unitSkills().find((s) => SKILLS[s].words);
const reviewKeys = (s, l) => (!SKILLS[s].words ? [s] : l ? [`${s}${l}`] : [1, 2, 3].map((n) => `${s}${n}`));
function setUnit(n) {
  const u = UNITS.find((x) => x.n === n && x.ready);
  if (!u || u === UNIT) return;
  UNIT = u; state.unit = n; pickedSkill = null; save();
}
let openUnit = UNIT.n;   // which unit is open on the home screen
let round = null;        // the round being played (not saved: a reload goes home)
let last = null;         // what the end screen shows
let pickedSkill = null;  // the skill opened on "Mi nivel"

function load() {
  try { const s = JSON.parse(localStorage.getItem(KEY)); if (s && s.v === 1) return { ...P.blank(), ...s }; } catch {}
  return P.blank();
}
function save() { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch {} }

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const bare = (s) => s.replace(/[.,:»]+$/, '');
const shuffle = (a) => a.map((x) => [Math.random(), x]).sort((p, q) => p[0] - q[0]).map((p) => p[1]);
const chip = (lv) => `<span class="chip l${lv}">${P.LEVELS[lv]}</span>`;

// The host: a yellow rubber glove. Poses: open (waving), point (waiting), thumb (well done).
const POSES = {
  open: ['M112 158L84 72M138 146L132 40M166 146L178 44M190 160L222 84M112 206L52 164', 'M98 160Q150 128 204 160L196 244H106Z', 'M124 200Q150 184 180 196', 'M80 76L88 100M129 46L131 70'],
  point: ['M118 170L112 34M152 160V150M180 168V160M204 184V176', 'M101 166Q150 142 220 180L198 244H106Z', 'M136 160V194M164 160V194M191 170V196M112 214Q136 196 170 208', 'M109 42L111 74'],
  thumb: ['M122 150C120 126 112 112 104 88M146 138H214M146 168H224M146 198H218M146 222H204', 'M92 156Q96 134 130 124L166 122L188 244H104Z', 'M160 153H232M158 183H236M160 211H224M148 128Q134 176 150 232', 'M100 88L106 108'],
};
function glove(pose, { eight = false } = {}) {   // eight: the logo version, with the grade written on the palm
  const [thick, palm, crease, shine] = POSES[pose];
  return `<svg viewBox="0 0 300 300" aria-hidden="true">
    <path d="M108 262L92 640H208L192 262Z" fill="#1C0B33"/>
    <path d="${thick}" fill="none" stroke="#1C0B33" stroke-width="47" stroke-linecap="round"/>
    <path d="${palm}" fill="#1C0B33" stroke="#1C0B33" stroke-width="13" stroke-linejoin="round"/>
    <path d="${thick}" fill="none" stroke="#FFD91A" stroke-width="35" stroke-linecap="round"/>
    <path d="${palm}" fill="#FFD91A"/>
    ${eight ? `<text x="150" y="226" text-anchor="middle" font-family="Rubik" font-weight="900" font-size="88" fill="#1C0B33">${APP.badge}</text>`
      : `<path d="${crease}" fill="none" stroke="#1C0B33" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>`}
    <path d="${shine}" fill="none" stroke="#FFF6B8" stroke-width="7" stroke-linecap="round"/>
    <rect x="86" y="238" width="128" height="32" rx="16" fill="#FFB400" stroke="#1C0B33" stroke-width="7"/></svg>`;
}

// ─── ¡Ojo! ─────────────────────────────────────────────────────
// The eye that points out exceptions.
const eye = () => `<svg class="eye" viewBox="0 0 120 84" aria-hidden="true">
  <path d="M22 22L12 9M44 11L39 -2M76 11L81 -2M98 22L108 9" stroke="#1C0B33" stroke-width="7" stroke-linecap="round"/>
  <path d="M6 45Q60 -14 114 45Q60 98 6 45Z" fill="#fff" stroke="#1C0B33" stroke-width="7" stroke-linejoin="round"/>
  <g class="iris"><circle cx="60" cy="44" r="21" fill="#7B4DFF"/><circle cx="60" cy="44" r="11" fill="#1C0B33"/><circle cx="67" cy="37" r="5" fill="#fff"/></g></svg>`;
const ojoCard = (o, extra = '') => `<div class="ojo ${extra}">${eye()}<div class="ojo-body"><p class="ojo-h"><b>¡Ojo!</b> <span lang="en">Watch out!</span></p>
  <p class="ojo-t">${esc(o.t)}</p><p lang="en">${esc(o.en)}</p><ul>${o.ex.map((x) => `<li>${esc(x)}</li>`).join('')}</ul></div></div>`;
function ojoView() {
  return `<div class="screen ojos"><div class="bar"><span>Unidad ${UNIT.n}, ${esc(UNIT.name)}</span><a href="#/">Unidades</a></div>
    <div class="ojos-top">${eye()}<h1 class="big tilt-l" tabindex="-1">¡Ojo!</h1></div>
    <p class="ojos-in" lang="en">It means “eye”, and also “watch out!” These are the exceptions that catch everyone.</p>
    ${unitSkills().map((k) => `<h2>${esc(SKILLS[k].name)}</h2>${Object.values(OJOS).filter((o) => o.s === k).map((o) => ojoCard(o)).join('')}`).join('')}</div>`;
}

// ─── revision windows ──────────────────────────────────────────
const lessonReview = (l) => [...UNIT.lessons[l - 1][2], ...reviewKeys(wordsSkill(), l)];
function openReview(keys, title, done) {
  const pages = keys.flatMap((k) => {
    const ojos = Object.values(OJOS).filter((o) => (o.l ? `${o.s}${o.l}` : o.s) === k);
    return [...REVIEW[k].map((p) => ({ p })), ...(ojos.length ? [{ ojos }] : [])];
  });
  const d = document.createElement('dialog');
  let i = 0;
  const draw = () => {
    const { p, ojos } = pages[i];
    d.innerHTML = `<div class="rv-top"><span>${esc(title)}</span><button type="button" data-rv="x">Cerrar</button></div>
      <div class="rv-body">${ojos ? `<h2 tabindex="-1" class="sr">¡Ojo!</h2>${ojos.map((o) => ojoCard(o)).join('')}`
        : `<h2 tabindex="-1" class="big">${esc(p.t)}</h2><p lang="en">${esc(p.en)}</p><dl>${p.ex.map(([a, b]) => `<div><dt>${esc(a)}</dt><dd>${esc(b)}</dd></div>`).join('')}</dl>`}</div>
      <div class="rv-foot">${i ? '<button class="btn line" type="button" data-rv="-">Atrás</button>' : ''}
        <button class="btn ink" type="button" data-rv="+">${i + 1 < pages.length ? `Siguiente (${i + 1}/${pages.length})` : '¡Entendido!'}</button></div>`;
    d.querySelector('.rv-body').scrollTop = 0; d.querySelector('h2').focus();
  };
  d.addEventListener('click', (e) => {
    const b = e.target.closest('[data-rv]')?.dataset.rv;
    if (b === 'x' || (b === '+' && i + 1 === pages.length)) d.close();
    else if (b === '+') { i++; draw(); } else if (b === '-') { i--; draw(); }
  });
  d.addEventListener('close', () => { d.remove(); done?.(); });
  d.setAttribute('aria-label', title);
  document.body.append(d); d.showModal(); draw();
}

// ─── home ──────────────────────────────────────────────────────
function home() {
  const done = unitSkills().filter((s) => P.level(state, s) === 3).length;
  const levels = [1, 2, 3].flatMap((l) => [1, 2, 3].filter((n) => passed(l, n))).length;
  const units = UNITS.map((u, i) => {
    const open = u.n === openUnit, here = u === UNIT;
    let status = !u.ready ? 'Pronto' : !here ? 'Abierta' : P.finalOpen(state, u) ? 'Casi lista' : `${levels} de 9 niveles`;
    if (u.ready && state.finals[u.n]) status = 'Completa';
    let body = '';
    if (open && u.ready) {
      body = `<div class="lessons">${u.lessons.map((l, j) => `
        <div class="lesson tall"><div class="lrow"><span class="lt"><b>${esc(l[0])}</b><span class="g">${esc(l[1])}</span></span><button class="rv" type="button" data-review="${j + 1}">Repaso</button></div>
          <div class="lvls">${[1, 2, 3].map((n) => {
            const ok = passed(j + 1, n), open = levelOpen(j + 1, n), best = state.lv[`${u.n}-${j + 1}-${n}`] || 0;
            const in1 = `<b>Nivel ${n}</b><span>${ok ? `${best} de 8` : open ? LEVEL_NAMES[n] : 'Cerrado'}</span>`;
            return open ? `<a class="lvl ${ok ? 'ok' : 'go'}" href="#/ronda/${u.n}-${j + 1}-${n}">${in1}</a>` : `<div class="lvl shut">${in1}</div>`;
          }).join('')}</div></div>`).join('')}
        ${finalOpen()
          ? `<a class="lesson" href="#/ronda/${u.n}-final"><span class="lt"><b>Ronda final</b><span class="g">Todo mezclado</span></span>${state.finals[u.n] ? chip(3) : '<span class="chip l2">¡Ya!</span>'}</a>`
          : `<div class="lesson off"><span class="lt"><b>Ronda final</b><span class="g">Pasa los 9 niveles para abrirla</span></span><span class="chip l0">Cerrada</span></div>`}
      </div>`;
    } else if (open) {
      body = `<div class="lessons">${u.lessons.map((l) => `<div class="lesson off"><span class="lt"><b>${esc(l[0])}</b><span class="g">${esc(l[1])}</span></span></div>`).join('')}</div>
        <p class="soon">Esta unidad llega pronto.</p>`;
    }
    return `<div class="unit" style="--u:${UNIT_COLORS[i]}">
      <button class="unit-head" type="button" data-unit="${u.n}" aria-expanded="${open}"><span class="n">${u.n}</span><span class="t">${esc(u.name)}</span><span class="s">${status}</span></button>${body}</div>`;
  }).join('');
  return `<div class="screen">
    <header class="hero rays">
      <h1 class="big tilt-l" tabindex="-1">LA<br>LIADA</h1>
      <p class="class-tag tilt-l" lang="en">${esc(APP.tag)}</p>
      <p class="tag">Chistes rotos en español. Arréglalos.</p>
      <div class="glove">${glove('open', { eight: true })}</div>
      <a class="btn yellow" href="#/ronda/hoy">Ronda de hoy <small>8 chistes</small></a>
      <div class="stats"><a class="to-ojo" href="#/ojo">${eye()} ¡Ojo!</a><a href="#/nivel">Mi progreso: ${done} de ${unitSkills().length}</a></div>
    </header>
    <section class="units" aria-label="Unidades">${units}</section></div>`;
}

// ─── a round ───────────────────────────────────────────────────
function startRound(what) {
  if (/^\d-/.test(what)) setUnit(Number(what[0]));
  if (isLevel(what) && !levelOpen(...what.split('-').slice(1).map(Number))) return null;
  const items = P.makeRound(state, UNIT, unitItems(), what);
  if (!items.length || (what.endsWith('-final') && !finalOpen())) return null;
  const before = Object.fromEntries(unitSkills().map((s) => [s, P.level(state, s)]));
  return { what, items, i: 0, before, clean: 0, missed: [], reviewed: new Set(), q: fresh(items[0], what, 0) };
}
// Typing: always in level 3, now and then in the final, and in the daily round once that lesson's level 2 is passed.
function kind(it, what, i) {
  if (it.k !== 'fix') return 'end';
  if (what.endsWith('-3') && isLevel(what)) return 'type';
  if (what.endsWith('-final') || ((what === 'hoy' || what.startsWith('s-')) && passed(it.l, 2))) return i % 2 ? 'type' : 'fix';
  return 'fix';
}
function fresh(it, what, i) { return { it, kind: kind(it, what, i), tries: 0, typed: '', accent: false, gaveUp: false, hint: false, picks: [], done: false, recorded: false, order: it.k === 'end' ? shuffle([0, 1, 2]) : null }; }

function roundView() {
  const { q, i, items } = round, it = q.it, lastPick = q.picks[q.picks.length - 1];
  const isRight = (p) => (it.k === 'fix' ? p === it.bad : p === 0);
  let game, head, why = '', mean = '';
  if (q.kind === 'type') {
    game = `<h1 class="big tilt-l" tabindex="-1">Escríbelo bien</h1><p class="ask">Cambia lo que está tachado.</p>
      <p class="sentence">${it.w.map((w, j) => (j !== it.bad ? esc(w) : q.done ? `<mark>${esc(it.fix)}</mark>` : `<s>${esc(w)}</s>`)).join(' ')}</p>
      ${q.done ? '' : `<form class="type" data-type><label class="sr" for="ans">Tu respuesta</label><input id="ans" type="text" lang="es" value="${esc(q.typed)}" placeholder="Escribe aquí" autocomplete="off" autocapitalize="none" autocorrect="off" spellcheck="false" enterkeyhint="done"><button type="submit">Comprobar</button></form>`}`;
  } else if (it.k === 'fix') {
    game = `<h1 class="big tilt-l" tabindex="-1">Este chiste está roto</h1><p class="ask">Toca la palabra que está mal.</p>
      <div class="words">${it.w.map((w, j) => {
        const cls = q.done && j === it.bad ? 'yes' : q.picks.includes(j) && j !== it.bad ? 'no' : '';
        return `<button class="word ${cls}" type="button" data-pick="${j}" ${q.done ? 'disabled' : ''}>${esc(q.done && j === it.bad ? it.fix : w)}</button>`;
      }).join('')}</div>`;
  } else {
    game = `<h1 class="big tilt-l" tabindex="-1">${esc(it.stem)}</h1><p class="ask">Elige el final.</p>
      <div class="opts">${q.order.map((o) => {
        const cls = q.done && o === 0 ? 'yes' : q.picks.includes(o) && o !== 0 ? 'no' : '';
        return `<button class="opt ${cls}" type="button" data-pick="${o}" ${q.done || q.picks.includes(o) ? 'disabled' : ''}>${esc(it.opts[o][0])}</button>`;
      }).join('')}</div>`;
  }
  if (q.done) {
    head = it.k === 'fix' ? it.say : it.opts[0][1];
    why = it.k === 'fix' ? it.why : it.opts[0][2];
    mean = it.en;
    if (q.gaveUp) head = `Era «${bare(it.fix)}».`;
  } else if (q.tries) {
    head = 'Todavía no.'; why = 'Not quite. Look at the crossed-out piece and think about the rule.';
    if (q.hint) mean = it.en;
  } else if (lastPick !== undefined) {
    head = it.k === 'fix' ? 'Esa palabra es inocente.' : it.opts[lastPick][1];
    why = it.k === 'fix' ? 'Not that one. Read it again.' : `${it.opts[lastPick][2]} Try another.`;
    if (q.hint) mean = it.en;
  } else {
    head = it.k === 'fix' ? 'El presentador espera.' : 'Tú decides.';
    why = q.hint ? '' : q.kind === 'type' ? 'Type the right word or words. Missing accents are OK, but I’ll notice.' : it.k === 'fix' ? 'One piece is wrong. Tap it.' : 'Only one ending works.';
    if (q.hint) mean = it.en;
  }
  const shown = APP.easy && it.k === 'fix';   // beginners see what the broken joke means from the start
  if (shown) mean = it.en;
  const pose = q.done ? (q.gaveUp ? 'open' : 'thumb') : q.tries || lastPick !== undefined ? 'open' : 'point';
  const button = q.done
    ? `<button class="btn ink" type="button" data-act="next">${i + 1 < items.length ? 'Siguiente' : 'Terminar la ronda'}</button>`
    : `<div class="two">${q.tries >= 2 ? '<button class="btn line" type="button" data-act="give">Ver la respuesta</button>' : q.hint || shown ? '' : '<button class="btn line" type="button" data-act="hint">Una pista</button>'}
       <button class="btn line" type="button" data-act="review">Repaso</button></div>`;
  const ojo = !q.done ? '' : q.accent ? ojoCard({ t: bare(it.fix), en: 'Right, but don’t forget the accent. I saw that.', ex: [] }, 'pop')
    : OJO_FOR[it.id] ? ojoCard(OJOS[OJO_FOR[it.id]], 'pop') : '';
  return `<div class="screen round" style="--bg:${ROUND_COLORS[q.kind]}">
    <div class="bar"><span class="dots" role="img" aria-label="Chiste ${i + 1} de ${items.length}">${items.map((_, j) => `<i class="${j <= i ? 'on' : ''}"></i>`).join('')}</span><a href="#/">Salir</a></div>
    <div class="q">${game}<div class="glove">${glove(pose)}</div></div>
    <div class="panel" aria-live="polite">
      <h2 class="${q.done ? 'pop' : ''}">${esc(head)}</h2>
      ${why ? `<p class="why" lang="en">${esc(why)}</p>` : ''}
      ${mean ? `<p class="mean" lang="en">${esc(mean)}</p>` : ''}
      ${ojo}
      ${button}
    </div></div>`;
}

// Only the first try counts, and only without a hint. Reading a revision window is free.
function settle(right) {
  const q = round.q;
  if (q.recorded) return;
  q.recorded = true;
  const clean = right && !q.hint;
  P.record(state, q.it, clean);
  if (clean) round.clean++; else round.missed.push(q.it);
  save();
}
function type(text) {
  const q = round.q;
  if (q.done || !text.trim()) return;
  const res = P.checkTyped(text, [q.it.fix, ...(ALSO[q.it.id] || [])]);
  settle(res !== 'no');
  if (res === 'no') { q.tries++; q.typed = text; render(); const i = app.querySelector('#ans'); i.focus(); i.select(); return; }
  q.done = true; q.accent = res === 'accent'; render(); app.querySelector('[data-act="next"]')?.focus();
}
function pick(n) {
  const q = round.q;
  if (q.done || q.picks.includes(n)) return;
  q.picks.push(n);
  const right = q.it.k === 'fix' ? n === q.it.bad : n === 0;
  settle(right);
  if (right) { q.done = true; navigator.vibrate?.(12); }
  render();
  if (right) app.querySelector('[data-act="next"]')?.focus();
}
function next() {
  // Two misses on the same skill: a revision window opens before the next question.
  const s = round.q.it.s, [key] = reviewKeys(s, round.q.it.l);
  if (!round.reviewed.has(key) && round.missed.includes(round.q.it) && round.missed.filter((m) => m.s === s).length >= 2) {
    round.reviewed.add(key);
    return openReview([key], 'Repaso rápido', advance);
  }
  advance();
}
function advance() {
  if (!round) return;
  round.i++;
  if (round.i < round.items.length) { round.q = fresh(round.items[round.i], round.what, round.i); render(); app.querySelector('h1')?.focus(); window.scrollTo(0, 0); return; }
  state.rounds++;
  if (isLevel(round.what)) state.lv[round.what] = Math.max(state.lv[round.what] || 0, round.clean);
  if (round.what.endsWith('-final') && round.clean >= 7) state.finals[UNIT.n] = P.dayKey();
  save();
  last = round; round = null;
  location.hash = '#/fin';
}

// ─── end of a round ────────────────────────────────────────────
function finView() {
  const r = last, n = r.items.length;
  const ups = unitSkills().filter((s) => P.level(state, s) > r.before[s] && P.level(state, s) >= 2);   // reaching «Ni idea» is no reason to celebrate
  const main = ups[0] || r.items[0].s, lv = P.level(state, main);
  const lvl = isLevel(r.what) ? r.what.split('-').slice(1).map(Number) : null, won = lvl && r.clean >= P.PASS;
  const up = lvl && won && lvl[1] < 3 ? `${UNIT.n}-${lvl[0]}-${lvl[1] + 1}` : lvl && won && lvl[0] < 3 ? `${UNIT.n}-${lvl[0] + 1}-1` : null;
  const top = lvl
    ? `<h1 class="big tilt-l" tabindex="-1">Nivel ${lvl[1]}</h1><p class="was" style="text-decoration:none">${esc(UNIT.lessons[lvl[0] - 1][0])}</p><p class="now tilt-r">${won ? '¡Pasado!' : 'Casi…'}</p>`
    : ups.length
    ? `<h1 class="big tilt-l" tabindex="-1">${esc(SKILLS[main].name)}</h1>
       <p class="was">${P.LEVELS[Math.max(1, r.before[main])]}</p>
       <p class="now tilt-r">${P.LEVELS[lv]}</p>`
    : `<h1 class="big tilt-l" tabindex="-1">${r.clean} de ${n}</h1><p class="was" style="text-decoration:none">${r.clean >= n - 1 ? '¡Qué crack!' : r.clean >= n / 2 ? 'Nada mal.' : 'Mañana, mejor.'}</p>`;
  const say = lvl
    ? (won ? `You needed ${P.PASS} right first time and got ${r.clean}.` : `You need ${P.PASS} right first time to pass. You got ${r.clean}. Read the Repaso and try again.`)
    : ups.length
    ? (lv === 3 ? 'You got this right on <b>three different days</b> without a hint. That’s how it becomes yours.' : 'A good day. Do it again on another day and it goes up again.')
    : 'Levels only go up on different days, so come back tomorrow.';
  const backs = [...new Set(r.missed.map((it) => (it.k === 'fix' ? it.fix : it.opts[0][0])))];
  return `<div class="screen fin">
    <div class="top rays"><p style="padding-top:calc(var(--safe-top) + 18px);font-weight:700">Ronda terminada: ${r.clean} de ${n}</p>${top}<div class="glove">${glove('thumb')}</div></div>
    <div class="rest">
      <p lang="en">${say}</p>
      ${backs.length ? `<h2>Esto vuelve pronto</h2>${backs.slice(0, 4).map((t) => `<div class="back">${esc(t)}</div>`).join('')}` : '<h2>Sin fallos. Ni uno.</h2>'}
      <div class="btns">${lvl ? (won ? (up ? `<a class="btn ink" href="#/ronda/${up}">${up.endsWith('-1') ? 'Siguiente lección' : 'Siguiente nivel'}</a>` : '')
        : `<button class="btn yellow" type="button" data-review="${lvl[0]}">Leer el Repaso</button><a class="btn ink" href="#/ronda/${r.what}">Intentarlo otra vez</a>`) : '<a class="btn ink" href="#/nivel">Ver mi progreso</a>'}<a class="btn line" href="#/">Volver a las unidades</a></div>
    </div></div>`;
}

// ─── my progress ──────────────────────────────────────────────────
function levelText(s) {
  const lv = P.level(state, s), sc = P.score(state, s);
  if (lv === 0) return 'You haven’t practised this yet.';
  if (lv === 1) return 'Just getting started. A good day moves it up.';
  if (lv === 2) { const left = 3 - sc; return `${left} more good ${left === 1 ? 'day' : 'days'} without hints and it’s yours.`; }
  const back = P.due(state, s), d = back ? P.daysBetween(P.dayKey(), back) : 0;
  return d > 0 ? `Yours. It comes back in ${d} ${d === 1 ? 'day' : 'days'}, just to check.` : 'Yours. Time for a quick check that it stuck.';
}
function nivelView() {
  const keys = unitSkills(), done = keys.filter((s) => P.level(state, s) === 3).length;
  const sel = pickedSkill || keys.find((s) => P.level(state, s) < 3) || keys[0], S = SKILLS[sel];
  return `<div class="screen nivel">
    <div class="bar"><span>Unidad ${UNIT.n}, ${esc(UNIT.name)}</span><a href="#/">Unidades</a></div>
    <h1 class="big tilt-l" tabindex="-1">Tienes ${done} de ${keys.length}</h1>
    <div class="skills">${keys.map((s) => {
      const lv = P.level(state, s);
      return `<button class="skill" type="button" data-skill="${s}" aria-pressed="${s === sel}"><span class="t">${esc(SKILLS[s].name)}</span>
        <span class="meter"><span class="m">${[1, 2, 3].map((k) => `<i class="${lv >= k ? 'on' : ''}"></i>`).join('')}</span><span>${P.LEVELS[lv]}</span></span></button>`;
    }).join('')}</div>
    <div class="detail" aria-live="polite"><h2>${esc(S.name)}</h2><p lang="en">${esc(S.en)} ${esc(levelText(sel))}</p><p class="ex">${esc(S.ex)}</p>
      <div class="two"><button class="btn line" type="button" data-skill-review="${sel}">Repaso</button><a class="btn yellow" href="#/ronda/s-${sel}">Practicar</a></div></div>
    <div class="keep"><p>Tu progreso se guarda solo en este móvil.</p>
      <div class="row"><button type="button" data-act="export">Guardar una copia</button>
      <label>Recuperar una copia<input class="sr" type="file" accept="application/json,.json" data-act="import"></label>
      <button type="button" data-act="reset">Empezar de cero</button></div></div></div>`;
}

// ─── routing and events ────────────────────────────────────────
function render() {
  const [, page, arg] = (location.hash || '#/').split('/');
  let html;
  if (page === 'ronda') {
    if (!round || round.what !== arg) round = startRound(arg);
    if (!round) { location.replace('#/'); return; }
    html = roundView();
  } else if (page === 'fin' && last) html = finView();
  else if (page === 'nivel') html = nivelView();
  else if (page === 'ojo') html = ojoView();
  else html = home();
  app.innerHTML = html;
  // The first time in a lesson, its revision window opens before the questions.
  if (page === 'ronda' && isLevel(arg) && !state.seen[arg.slice(0, 3)]) { state.seen[arg.slice(0, 3)] = 1; save(); openReview(lessonReview(arg[2]), UNIT.lessons[arg[2] - 1][0]); }
}
window.addEventListener('hashchange', () => {
  document.querySelectorAll('dialog').forEach((d) => d.remove());
  if (!location.hash.startsWith('#/ronda')) round = null;
  render(); window.scrollTo(0, 0); app.querySelector('h1')?.focus();
});

app.addEventListener('click', (e) => {
  const t = e.target.closest('[data-pick],[data-act],[data-unit],[data-skill],[data-review],[data-skill-review]');
  if (!t) return;
  if (t.dataset.review) return openReview(lessonReview(t.dataset.review), `Repaso: ${UNIT.lessons[t.dataset.review - 1][0]}`);
  if (t.dataset.skillReview) { const k = t.dataset.skillReview; return openReview(reviewKeys(k), `Repaso: ${SKILLS[k].name}`); }
  if (t.dataset.pick !== undefined) return pick(Number(t.dataset.pick));
  if (t.dataset.unit) { const n = Number(t.dataset.unit); openUnit = openUnit === n ? 0 : n; setUnit(n); return render(); }
  if (t.dataset.skill) { pickedSkill = t.dataset.skill; render(); return app.querySelector(`[data-skill="${pickedSkill}"]`)?.focus(); }
  const act = t.dataset.act;
  if (act === 'hint') { const typed = app.querySelector('#ans')?.value; if (typed) round.q.typed = typed; round.q.hint = true; render(); }
  if (act === 'give') { round.q.done = round.q.gaveUp = true; render(); app.querySelector('[data-act="next"]')?.focus(); }
  if (act === 'review') { const { s, l } = round.q.it; openReview(reviewKeys(s, l), 'Repaso'); }
  if (act === 'next') next();
  if (act === 'export') {
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([JSON.stringify(state)], { type: 'application/json' }));
    a.download = `la-liada-${P.dayKey()}.json`; a.click();
  }
  if (act === 'reset' && confirm('¿Borrar todo tu progreso de este móvil? No se puede deshacer.')) { state = P.blank(); save(); render(); }
});
app.addEventListener('submit', (e) => { e.preventDefault(); if (e.target.matches('[data-type]')) type(e.target.querySelector('input').value); });
app.addEventListener('change', async (e) => {
  if (e.target.dataset.act !== 'import' || !e.target.files[0]) return;
  try {
    const s = JSON.parse(await e.target.files[0].text());
    if (s?.v !== 1 || typeof s.days !== 'object') throw new Error();
    state = { ...P.blank(), ...s }; save(); render();
  } catch { alert('Ese archivo no es una copia de La Liada.'); }
});

render();
if ('serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('sw.js');
