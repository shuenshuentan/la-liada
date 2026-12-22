// node tools/test.mjs   Checks the questions and the level rules.
import assert from 'node:assert/strict';
import { UNITS, SKILLS, ITEMS } from '../content.js';
import * as P from '../progress.js';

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

const unit = UNITS.find((u) => u.ready), it = (s) => ({ id: 't', s });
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
let r = P.makeRound(st, unit, ITEMS, 'hoy', { today: '2027-01-04' });
assert.equal(r.length, 8); assert(r.every((q) => q.l === 1)); assert.equal(new Set(r).size, 8);
for (let day = 0, today = '2027-01-04'; day < 40; day++, today = P.addDays(today, 1)) {   // forty days of a student who gets 4 in 5 right
  let i = 0;
  for (const q of P.makeRound(st, unit, ITEMS, 'hoy', { today })) P.record(st, q, (day * 8 + i++) % 5 !== 0, today);
}
assert(P.finalOpen(st, unit), 'a good student opens the final');
for (const w of ['1', '2', '3']) assert.equal(P.makeRound(st, unit, ITEMS, w).length, 8);
r = P.makeRound(st, unit, ITEMS, 'final'); assert.equal(r.length, 10); assert.equal(new Set(r.map((q) => q.s)).size, 5);
r = P.makeRound(st, unit, ITEMS, 's-past'); assert.equal(r.length, 8); assert(r.every((q) => q.s === 'past'));
console.log(`ok: ${ITEMS.length} questions, level rules fine`);
