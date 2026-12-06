import test from 'node:test';
import assert from 'node:assert/strict';
import { mergeLearn, mergeKey, resolveKey } from '../src/progress-merge.js';

test('two devices: answers from both are kept, card takes the latest review, earliest intro', () => {
  const phone = { goal: 3, intro: { a: '2026-12-05' }, cards: { 'a#c0': { box: 1, due: '2026-12-08' } }, log: [['2026-12-06', 'a#c0', 1]], sessions: { '2026-12-06': 1 } };
  const laptop = { goal: 5, intro: { a: '2026-12-06', b: '2026-12-07' }, cards: { 'a#c0': { box: 2, due: '2026-12-11' }, 'b#c0': { box: 0, due: '2026-12-08' } }, log: [['2026-12-07', 'b#c0', 0], ['2026-12-06', 'a#c0', 1]], sessions: { '2026-12-07': 1 } };
  const m = mergeLearn(phone, laptop);
  assert.equal(m.goal, 5);
  assert.deepEqual(m.intro, { a: '2026-12-05', b: '2026-12-07' });
  assert.deepEqual(m.cards['a#c0'], { box: 2, due: '2026-12-11' });
  assert.deepEqual(m.log, [['2026-12-06', 'a#c0', 1], ['2026-12-07', 'b#c0', 0]]);
  assert.deepEqual(Object.keys(m.sessions).sort(), ['2026-12-06', '2026-12-07']);
});

test('lists and maps', () => {
  assert.deepEqual(mergeKey('tb-course-completed-v1', ['a', 'b'], ['b', 'c']), ['a', 'b', 'c']);
  assert.deepEqual(mergeKey('tb-quiz-v1', { x: 1, y: 0 }, { y: 1 }), { x: 1, y: 1 });
  assert.deepEqual(mergeKey('tb-quiz-v1', undefined, { y: 1 }), { y: 1 });
});

test('who wins', () => {
  assert.deepEqual(resolveKey('tb-quiz-v1', { a: 1 }, { b: 1 }, false, true), { b: 1 }); // nothing new here: take the saved copy
  assert.deepEqual(resolveKey('tb-quiz-v1', { a: 1 }, { b: 1 }, true, false), { a: 1 }); // only this browser changed
  assert.deepEqual(resolveKey('tb-quiz-v1', { a: 1 }, { b: 1 }, true, true), { b: 1, a: 1 }); // both changed: merge
  assert.deepEqual(resolveKey('tb-quiz-v1', { a: 1 }, undefined, false, true), { a: 1 }); // nothing saved yet: keep local
});
