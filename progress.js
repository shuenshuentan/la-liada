// How levels work. No page code here, so tools/test.mjs can check it.
//
// A skill has a score from 0 to 3, worked out from the days it was practised, oldest first:
//   a good day (at least 2 right first time without a hint, and at least 2 in every 3 right)  +1
//   a bad day (at least 2 questions, fewer than half right)                                    -1
// Score 0 = "Ni idea", 1–2 = "Casi", 3 = "Lo tienes". So "Lo tienes" always takes three different days.

export const LEVELS = ['Sin empezar', 'Ni idea', 'Casi', 'Lo tienes'];
const WAIT = [1, 1, 2, 14];   // days until a skill comes back, by score

export const blank = () => ({ v: 1, days: {}, q: {}, lv: {}, seen: {}, finals: {}, rounds: 0 });
export const dayKey = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const toDate = (key) => { const [y, m, d] = key.split('-').map(Number); return new Date(y, m - 1, d, 12); };
export const addDays = (key, n) => { const d = toDate(key); d.setDate(d.getDate() + n); return dayKey(d); };
export const daysBetween = (a, b) => Math.round((toDate(b) - toDate(a)) / 864e5);

export function score(state, skill) {
  const days = state.days[skill] || {};
  return Object.keys(days).sort().reduce((s, k) => {
    const [right, total] = days[k];
    if (right >= 2 && right * 3 >= total * 2) return Math.min(3, s + 1);
    if (total >= 2 && right * 2 < total) return Math.max(0, s - 1);
    return s;
  }, 0);
}
// 0 not started, 1 Ni idea, 2 Casi, 3 Lo tienes
export function level(state, skill) {
  if (!Object.keys(state.days[skill] || {}).length) return 0;
  const s = score(state, skill);
  return s === 0 ? 1 : s < 3 ? 2 : 3;
}
export function due(state, skill) {
  const last = Object.keys(state.days[skill] || {}).sort().pop();
  return last ? addDays(last, WAIT[score(state, skill)]) : null;
}

// `clean` = right first time and without a hint. Call once per question.
export function record(state, item, clean, today = dayKey()) {
  const d = (state.days[item.s] ||= {});
  const [right, total] = d[today] || [0, 0];
  d[today] = [right + (clean ? 1 : 0), total + 1];
  const [seen] = state.q[item.id] || [0];
  state.q[item.id] = [seen + 1, today, clean ? 1 : 0];
}

// The lesson to work on: the first one with a grammar skill that isn't at "Casi" yet, else the last.
export function currentLesson(state, unit) {
  const i = unit.lessons.findIndex((l) => l[2].some((s) => level(state, s) < 2));
  return i < 0 ? unit.lessons.length : i + 1;
}
// Each lesson has three levels: 1 choose the ending, 2 fix the joke, 3 type it. 6 of 8 right first time passes a level.
export const PASS = 6;
export const passed = (state, u, lesson, n) => (state.lv[`${u}-${lesson}-${n}`] || 0) >= PASS;
export const levelOpen = (state, u, lesson, n) => n === 1 || passed(state, u, lesson, n - 1);
export const finalOpen = (state, unit) => unit.lessons.every((_, i) => [1, 2, 3].every((n) => passed(state, unit.n, i + 1, n)));

// Compare what a student typed. 'ok', 'accent' (right, but an accent is missing) or 'no'.
const tidy = (t) => t.normalize('NFC').toLowerCase().replace(/[.,;:!?¡¿«»"'…]/g, '').replace(/\s+/g, ' ').trim();
const bare = (t) => tidy(t).normalize('NFD').replace(/\u0301/g, '').normalize('NFC');
export function checkTyped(text, answers) {
  if (answers.some((a) => tidy(a) === tidy(text))) return 'ok';
  return answers.some((a) => bare(a) === bare(text)) ? 'accent' : 'no';
}
export const lessonLevel = (state, lesson) => Math.min(...lesson[2].map((s) => level(state, s)));

// Questions got wrong last time come first, then new ones, then the ones not seen for longest.
function rank(state, items, rnd) {
  const key = (it) => { const q = state.q[it.id]; return !q ? [1, ''] : q[2] ? [2, q[1]] : [0, q[1]]; };
  return items.map((it) => ({ it, k: key(it), r: rnd() }))
    .sort((a, b) => a.k[0] - b.k[0] || a.k[1].localeCompare(b.k[1]) || a.r - b.r).map((x) => x.it);
}
// Take turns between skills, so a round is never all one thing.
function spread(items, n) {
  const by = new Map();
  for (const it of items) by.set(it.s, [...(by.get(it.s) || []), it]);
  const out = [];
  while (out.length < n && [...by.values()].some((l) => l.length)) for (const l of by.values()) if (l.length && out.length < n) out.push(l.shift());
  return out;
}

// what: 'hoy' (today's mix), '<unit>-<lesson>-<level>' such as '2-1-3', '<unit>-final', or 's-<skill>' (one skill).
// items: only the questions of that unit.
export function makeRound(state, unit, items, what, { today = dayKey(), rnd = Math.random } = {}) {
  const pick = (list, n) => spread(rank(state, list, rnd), n);
  let out;
  if (what.endsWith('-final')) out = pick(items, 10);
  else if (what === 'hoy') {
    const now = currentLesson(state, unit);
    const old = items.filter((it) => it.l < now || state.q[it.id]?.[2] === 0);
    const back = rank(state, old.filter((it) => state.q[it.id]?.[2] === 0 || (due(state, it.s) || '') <= today), rnd).slice(0, 3);
    out = [...back, ...pick(items.filter((it) => it.l === now && !back.includes(it)), 8 - back.length)];
  } else if (what.startsWith('s-')) out = pick(items.filter((it) => it.s === what.slice(2)), 8);
  else {
    const [, l, n] = what.split('-').map(Number);
    if (!unit.lessons[l - 1] || ![1, 2, 3].includes(n)) return [];
    out = pick(items.filter((it) => it.l === l && it.k === (n === 1 ? 'end' : 'fix')), 8);
  }
  return out.map((it) => ({ it, r: rnd() })).sort((a, b) => a.r - b.r).map((x) => x.it);
}
