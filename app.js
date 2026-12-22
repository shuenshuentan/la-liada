// La Liada, solo mode. Screens: home (#/), a round (#/ronda/<what>), end of round (#/fin), my level (#/nivel).
// Questions live in content.js, the level rules in progress.js. Progress is saved in this browser only.
import { UNITS, SKILLS, ITEMS } from './content.js';
import * as P from './progress.js';

const KEY = 'laliada-v1';
const app = document.getElementById('app');
const UNIT = UNITS.find((u) => u.ready);
const UNIT_COLORS = ['#A98BFF', '#FF7DAA', '#3BE0C2', '#FF9A3D', '#4FCBF2', '#D9D2E3'];
const ROUND_COLORS = { fix: '#3BE0C2', end: '#FF9A3D' };

let state = load();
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
    ${eight ? '<text x="150" y="226" text-anchor="middle" font-family="Rubik" font-weight="900" font-size="88" fill="#1C0B33">8</text>'
      : `<path d="${crease}" fill="none" stroke="#1C0B33" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>`}
    <path d="${shine}" fill="none" stroke="#FFF6B8" stroke-width="7" stroke-linecap="round"/>
    <rect x="86" y="238" width="128" height="32" rx="16" fill="#FFB400" stroke="#1C0B33" stroke-width="7"/></svg>`;
}

// ─── home ──────────────────────────────────────────────────────
function home() {
  const now = P.currentLesson(state, UNIT), done = Object.keys(SKILLS).filter((s) => P.level(state, s) === 3).length;
  const units = UNITS.map((u, i) => {
    const open = u.n === openUnit;
    let status = u.ready ? (P.finalOpen(state, u) ? 'Casi lista' : 'Estás aquí') : 'Pronto';
    if (u.ready && state.finals[u.n]) status = 'Completa';
    let body = '';
    if (open && u.ready) {
      body = `<div class="lessons">${u.lessons.map((l, j) => `
        <a class="lesson" href="#/ronda/${j + 1}"><span class="lt"><b>${esc(l[0])}</b><span class="g">${esc(l[1])}</span></span>${chip(P.lessonLevel(state, l))}</a>`).join('')}
        ${P.finalOpen(state, u)
          ? `<a class="lesson" href="#/ronda/final"><span class="lt"><b>Ronda final</b><span class="g">Todo mezclado</span></span>${state.finals[u.n] ? chip(3) : '<span class="chip l2">¡Ya!</span>'}</a>`
          : `<div class="lesson off"><span class="lt"><b>Ronda final</b><span class="g">Se abre con «Casi» en las tres lecciones</span></span><span class="chip l0">Cerrada</span></div>`}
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
      <p class="class-tag tilt-l" lang="en">Advanced Spanish, Grade 8</p>
      <p class="tag">Chistes rotos en español. Arréglalos.</p>
      <div class="glove">${glove('open', { eight: true })}</div>
      <a class="btn yellow" href="#/ronda/hoy">Ronda de hoy <small>8 chistes</small></a>
      <div class="stats"><span>${state.rounds ? `${state.rounds} ${state.rounds === 1 ? 'ronda' : 'rondas'}` : 'Primera vez'}</span><a href="#/nivel">Mi nivel: ${done} de 5</a></div>
    </header>
    <section class="units" aria-label="Unidades">${units}</section></div>`;
}

// ─── a round ───────────────────────────────────────────────────
function startRound(what) {
  const items = P.makeRound(state, UNIT, ITEMS, what);
  if (!items.length || (what === 'final' && !P.finalOpen(state, UNIT))) return null;
  const before = Object.fromEntries(Object.keys(SKILLS).map((s) => [s, P.level(state, s)]));
  return { what, items, i: 0, before, clean: 0, missed: [], q: fresh(items[0]) };
}
function fresh(it) { return { it, hint: false, picks: [], done: false, recorded: false, order: it.k === 'end' ? shuffle([0, 1, 2]) : null }; }

function roundView() {
  const { q, i, items } = round, it = q.it, lastPick = q.picks[q.picks.length - 1];
  const isRight = (p) => (it.k === 'fix' ? p === it.bad : p === 0);
  let game, head, why = '', mean = '';
  if (it.k === 'fix') {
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
  } else if (lastPick !== undefined) {
    head = it.k === 'fix' ? 'Esa palabra es inocente.' : it.opts[lastPick][1];
    why = it.k === 'fix' ? 'Not that one. Read it again.' : `${it.opts[lastPick][2]} Try another.`;
    if (q.hint) mean = it.en;
  } else {
    head = it.k === 'fix' ? 'El presentador espera.' : 'Tú decides.';
    why = q.hint ? '' : it.k === 'fix' ? 'One piece is wrong. Tap it.' : 'Only one ending works.';
    if (q.hint) mean = it.en;
  }
  const pose = q.done ? 'thumb' : lastPick !== undefined ? 'open' : 'point';
  const button = q.done
    ? `<button class="btn ink" type="button" data-act="next">${i + 1 < items.length ? 'Siguiente' : 'Terminar la ronda'}</button>`
    : q.hint ? '' : `<button class="btn line" type="button" data-act="hint">Necesito una pista</button>`;
  return `<div class="screen round" style="--bg:${ROUND_COLORS[it.k]}">
    <div class="bar"><span class="dots" role="img" aria-label="Chiste ${i + 1} de ${items.length}">${items.map((_, j) => `<i class="${j <= i ? 'on' : ''}"></i>`).join('')}</span><a href="#/">Salir</a></div>
    <div class="q">${game}<div class="glove">${glove(pose)}</div></div>
    <div class="panel" aria-live="polite">
      <h2 class="${q.done ? 'pop' : ''}">${esc(head)}</h2>
      ${why ? `<p class="why" lang="en">${esc(why)}</p>` : ''}
      ${mean ? `<p class="mean" lang="en">“${esc(mean)}”</p>` : ''}
      ${button}
    </div></div>`;
}

function pick(n) {
  const q = round.q;
  if (q.done || q.picks.includes(n)) return;
  q.picks.push(n);
  const right = q.it.k === 'fix' ? n === q.it.bad : n === 0;
  if (!q.recorded) {   // only the first try counts towards the level
    q.recorded = true;
    const clean = right && !q.hint;
    P.record(state, q.it, clean);
    if (clean) round.clean++; else round.missed.push(q.it);
    save();
  }
  if (right) { q.done = true; navigator.vibrate?.(12); }
  render();
  if (right) app.querySelector('[data-act="next"]')?.focus();
}
function next() {
  round.i++;
  if (round.i < round.items.length) { round.q = fresh(round.items[round.i]); render(); app.querySelector('h1')?.focus(); window.scrollTo(0, 0); return; }
  state.rounds++;
  if (round.what === 'final' && round.clean >= 7) state.finals[UNIT.n] = P.dayKey();
  save();
  last = round; round = null;
  location.hash = '#/fin';
}

// ─── end of a round ────────────────────────────────────────────
function finView() {
  const r = last, n = r.items.length;
  const ups = Object.keys(SKILLS).filter((s) => P.level(state, s) > r.before[s] && P.level(state, s) >= 2);   // reaching «Ni idea» is no reason to celebrate
  const main = ups[0] || r.items[0].s, lv = P.level(state, main);
  const top = ups.length
    ? `<h1 class="big tilt-l" tabindex="-1">${esc(SKILLS[main].name)}</h1>
       <p class="was">${P.LEVELS[Math.max(1, r.before[main])]}</p>
       <p class="now tilt-r">${P.LEVELS[lv]}</p>`
    : `<h1 class="big tilt-l" tabindex="-1">${r.clean} de ${n}</h1><p class="was" style="text-decoration:none">${r.clean >= n - 1 ? '¡Qué crack!' : r.clean >= n / 2 ? 'Nada mal.' : 'Mañana, mejor.'}</p>`;
  const say = ups.length
    ? (lv === 3 ? 'You got this right on <b>three different days</b> without a hint. That’s how it becomes yours.' : 'A good day. Do it again on another day and it goes up again.')
    : 'Levels only go up on different days, so come back tomorrow.';
  const backs = [...new Set(r.missed.map((it) => (it.k === 'fix' ? it.fix : it.opts[0][0])))];
  return `<div class="screen fin">
    <div class="top rays"><p style="padding-top:calc(var(--safe-top) + 18px);font-weight:700">Ronda terminada: ${r.clean} de ${n}</p>${top}<div class="glove">${glove('thumb')}</div></div>
    <div class="rest">
      <p lang="en">${say}</p>
      ${backs.length ? `<h2>Esto vuelve pronto</h2>${backs.slice(0, 4).map((t) => `<div class="back">${esc(t)}</div>`).join('')}` : '<h2>Sin fallos. Ni uno.</h2>'}
      <div class="btns"><a class="btn ink" href="#/nivel">Ver mi nivel</a><a class="btn line" href="#/">Volver a las unidades</a></div>
    </div></div>`;
}

// ─── my level ──────────────────────────────────────────────────
function levelText(s) {
  const lv = P.level(state, s), sc = P.score(state, s);
  if (lv === 0) return 'You haven’t practised this yet.';
  if (lv === 1) return 'Just getting started. A good day moves it up.';
  if (lv === 2) { const left = 3 - sc; return `${left} more good ${left === 1 ? 'day' : 'days'} without hints and it’s yours.`; }
  const back = P.due(state, s), d = back ? P.daysBetween(P.dayKey(), back) : 0;
  return d > 0 ? `Yours. It comes back in ${d} ${d === 1 ? 'day' : 'days'}, just to check.` : 'Yours. Time for a quick check that it stuck.';
}
function nivelView() {
  const keys = Object.keys(SKILLS), done = keys.filter((s) => P.level(state, s) === 3).length;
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
      <a class="btn yellow" href="#/ronda/s-${sel}">Practicar esto</a></div>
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
  else html = home();
  app.innerHTML = html;
}
window.addEventListener('hashchange', () => {
  if (!location.hash.startsWith('#/ronda')) round = null;
  render(); window.scrollTo(0, 0); app.querySelector('h1')?.focus();
});

app.addEventListener('click', (e) => {
  const t = e.target.closest('[data-pick],[data-act],[data-unit],[data-skill]');
  if (!t) return;
  if (t.dataset.pick !== undefined) return pick(Number(t.dataset.pick));
  if (t.dataset.unit) { openUnit = openUnit === Number(t.dataset.unit) ? 0 : Number(t.dataset.unit); return render(); }
  if (t.dataset.skill) { pickedSkill = t.dataset.skill; render(); return app.querySelector(`[data-skill="${pickedSkill}"]`)?.focus(); }
  const act = t.dataset.act;
  if (act === 'hint') { round.q.hint = true; render(); app.querySelector('.panel h2')?.focus?.(); }
  if (act === 'next') next();
  if (act === 'export') {
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([JSON.stringify(state)], { type: 'application/json' }));
    a.download = `la-liada-${P.dayKey()}.json`; a.click();
  }
  if (act === 'reset' && confirm('¿Borrar todo tu progreso de este móvil? No se puede deshacer.')) { state = P.blank(); save(); render(); }
});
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
