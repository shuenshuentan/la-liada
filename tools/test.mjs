// node tools/test.mjs   Checks the questions and the level rules.
import assert from 'node:assert/strict';
import * as P from '../progress.js';

for (const file of ['content.js', 'g7/content.js', 'g8/content.js', 'b7/content.js', 'b8/content.js']) {
const { APP, UNITS, SKILLS, ITEMS, ALSO, OJOS, OJO_FOR, REVIEW } = await import('../' + file);
assert(APP.key && APP.tag && APP.badge);
const ids = new Set();
for (const it of ITEMS) {
  assert(!ids.has(it.id), `repeated id ${it.id}`); ids.add(it.id);
  assert(SKILLS[it.s], `${it.id}: no skill ${it.s}`);
  assert(it.en, `${it.id}: no English`);
  if (it.k === 'fix') {
    assert(it.w[it.bad], `${it.id}: bad index`);
    assert.notEqual(it.w[it.bad], it.fix, `${it.id}: the fix is the same word`);
    assert(it.say && it.why, `${it.id}: say or why missing`);
  } else {
    assert.equal(it.opts.length, 3, `${it.id}: needs 3 options`);
    assert.equal(new Set(it.opts.map((o) => o[0])).size, 3, `${it.id}: options repeat`);
    it.opts.forEach((o) => assert(o.length === 3 && o.every(Boolean), `${it.id}: option incomplete`));
  }
}
for (const s of Object.keys(SKILLS)) assert(ITEMS.filter((i) => i.s === s).length >= 8, `${s}: too few questions`);

for (const id of [...Object.keys(ALSO), ...Object.keys(OJO_FOR)]) assert(ids.has(id), `no question ${id}`);
for (const [id, o] of Object.entries(OJO_FOR)) assert(OJOS[o] && OJOS[o].s === ITEMS.find((i) => i.id === id).s, `${id}: wrong ojo ${o}`);
for (const o of Object.values(OJOS)) assert(SKILLS[o.s] && o.t && o.en && o.ex.length);
for (const k of Object.keys(SKILLS).flatMap((s) => (SKILLS[s].words ? [1, 2, 3].map((n) => s + n) : [s]))) assert(REVIEW[k], `no review ${k}`), assert(REVIEW[k].every((p) => p.t && p.en && p.ex.length), `review ${k}`);
assert.equal(P.checkTyped(' Abrió. ', ['abrió']), 'ok'); assert.equal(P.checkTyped('abrio', ['abrió']), 'accent');
assert.equal(P.checkTyped('abría', ['abrió']), 'no'); assert.equal(P.checkTyped('', ['que']), 'no');

for (const unit of UNITS.filter((u) => u.ready)) {
const QS = ITEMS.filter((i) => SKILLS[i.s].u === unit.n), n0 = Object.keys(SKILLS).filter((s) => SKILLS[s].u === unit.n).length, sk = unit.lessons[1][2][0];
const it = (s) => ({ id: 't', s });
const play = (st, s, day, right, total) => { for (let i = 0; i < total; i++) P.record(st, it(s), i < right, day); };
let st = P.blank();
assert.equal(P.level(st, 'rel'), 0);
play(st, 'rel', '2027-01-04', 4, 4); assert.equal(P.level(st, 'rel'), 2);
play(st, 'rel', '2027-01-04', 9, 9); assert.equal(P.score(st, 'rel'), 1, 'one day only ever counts once');
play(st, 'rel', '2027-01-05', 2, 3); assert.equal(P.score(st, 'rel'), 2);
play(st, 'rel', '2027-01-07', 3, 3); assert.equal(P.level(st, 'rel'), 3);
assert.equal(P.due(st, 'rel'), '2027-01-21');
play(st, 'rel', '2027-01-21', 0, 2); assert.equal(P.level(st, 'rel'), 2, 'a bad day drops it');
assert.equal(P.addDays('2026-12-31', 1), '2027-01-01');

st = P.blank();
assert.equal(P.currentLesson(st, unit), 1);
let r = P.makeRound(st, unit, QS, 'hoy', { today: '2027-01-04' });
assert.equal(r.length, 8); assert(r.every((q) => q.l === 1)); assert.equal(new Set(r).size, 8);
for (let day = 0, today = '2027-01-04'; day < 40; day++, today = P.addDays(today, 1)) {   // forty days of a student who gets 4 in 5 right
  let i = 0;
  for (const q of P.makeRound(st, unit, QS, 'hoy', { today })) P.record(st, q, (day * 8 + i++) % 5 !== 0, today);
}
assert(!P.finalOpen(st, unit)); assert(!P.levelOpen(st, unit.n, 1, 2));
for (const l of [1, 2, 3]) for (const n of [1, 2, 3]) {
  const q = P.makeRound(st, unit, QS, `${unit.n}-${l}-${n}`); assert.equal(q.length, 8, `level ${l}-${n}`); assert.equal(new Set(q).size, 8);
  st.lv[`${unit.n}-${l}-${n}`] = 6;
}
assert(P.finalOpen(st, unit), 'nine levels open the final'); assert.equal(P.makeRound(st, unit, QS, `${unit.n}-9-9`).length, 0);
r = P.makeRound(st, unit, QS, `${unit.n}-final`); assert.equal(r.length, 10); assert.equal(new Set(r.map((q) => q.s)).size, n0);
r = P.makeRound(st, unit, QS, `s-${sk}`); assert(r.length >= 8); assert(r.every((q) => q.s === sk));
}
console.log(`ok: ${file}, ${ITEMS.length} questions, ${Object.keys(OJOS).length} ojos, level rules fine`);
}
