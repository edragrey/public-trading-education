import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { emptyState, cleanState, answer, lessonStats, lessonStatus, buildSession, lessonsForCourse, topicMastery, finishSession, weekSummary, weakSpots, addDays, INTERVALS } from '../src/learn-model.js';

const lessons = ['a', 'b', 'c', 'd'].map((slug, i) => ({ slug, module: i < 2 ? 'm1' : 'm2', title: slug, url: `/course/x/${slug}/`, cards: [0, 1, 2].map(n => ({ id: `${slug}#c${n}`, type: 'recall' })) }));
const scenarios = [{ id: 's1', lessons: ['a'] }, { id: 's2', lessons: ['c'] }];
const D = '2026-12-07'; // a Monday

test('mastery needs right answers on two different days, not page opens', () => {
  const s = emptyState();
  s.intro.a = D;
  let st = lessonStats(s);
  assert.equal(lessonStatus('a', s, st), 'progress');
  assert.equal(lessonStatus('b', s, st, new Set(['b'])), 'progress'); // ticked on the course page
  assert.equal(lessonStatus('c', s, st), 'new');
  answer(s, 'a#c0', true, D); answer(s, 'a#c1', true, D);
  assert.equal(lessonStatus('a', s, lessonStats(s)), 'progress'); // one day only
  answer(s, 'a#c0', true, addDays(D, 1));
  assert.equal(lessonStatus('a', s, lessonStats(s)), 'mastered');
  answer(s, 'a#c2', false, addDays(D, 2));
  assert.equal(lessonStatus('a', s, lessonStats(s)), 'progress'); // last answer wrong
});

test('spacing: right answers push a card out, wrong ones bring it back tomorrow', () => {
  const s = emptyState();
  answer(s, 'a#c0', true, D);
  assert.equal(s.cards['a#c0'].due, addDays(D, INTERVALS[0]));
  answer(s, 'a#c0', true, addDays(D, 1));
  assert.equal(s.cards['a#c0'].box, 1);
  answer(s, 'a#c0', false, addDays(D, 3));
  assert.deepEqual(s.cards['a#c0'], { box: 0, due: addDays(D, 4) });
});

test('session: next unfinished lesson, up to 4 reviews from met lessons, one scenario', () => {
  const s = emptyState();
  let p = buildSession({ lessons, scenarios, state: s, today: D });
  assert.equal(p.idea.slug, 'a');
  assert.equal(p.reviews.length, 0); // nothing met yet
  assert.ok(p.scenario);
  s.intro.a = D; finishSession(s, D);
  p = buildSession({ lessons, scenarios, state: s, today: addDays(D, 1), done: new Set(['b']) });
  assert.equal(p.idea.slug, 'c'); // b is ticked as done
  assert.equal(p.reviews.length, 4);
  assert.ok(p.reviews.every(r => ['a', 'b'].includes(r.lesson.slug)));
  assert.equal(new Set(p.reviews.slice(0, 2).map(r => r.lesson.slug)).size, 2); // spread across lessons
  assert.equal(p.scenario.id, 's1'); // linked to a lesson already met
});

test('weekly view and weak spots', () => {
  const s = emptyState();
  finishSession(s, D); finishSession(s, addDays(D, 2));
  const w = weekSummary(s, addDays(D, 3));
  assert.equal(w.count, 2); assert.equal(w.days[0].day, D); assert.equal(w.days.length, 7);
  answer(s, 'b#c0', false, D);
  assert.deepEqual(weakSpots(s, lessonStats(s), lessons).map(x => x.lesson.slug), ['b']);
});

test('the selected course supplies the next idea while reviews keep progress from other courses', () => {
  const data = { lessons, beginnerPath: ['a', 'b'], courses: [{ slug: 'new-course', lessonSlugs: ['d', 'c'] }] };
  assert.deepEqual(lessonsForCourse(data).map(l => l.slug), ['a', 'b']);
  assert.deepEqual(lessonsForCourse(data, 'new-course').map(l => l.slug), ['d', 'c']);
  assert.deepEqual(lessonsForCourse(data, 'unknown').map(l => l.slug), ['a', 'b']);
  const state = emptyState();
  state.intro.a = addDays(D, -1);
  const plan = buildSession({ lessons, ideaLessons: lessonsForCourse(data, 'new-course'), scenarios: [{ id: 'related', lessons: [{ slug: 'd' }] }, { id: 'other', lessons: [{ slug: 'b' }] }], state, today: D });
  assert.equal(plan.idea.slug, 'd');
  assert.ok(plan.reviews.some(review => review.lesson.slug === 'a'));
  assert.equal(plan.scenario.id, 'related');
  assert.equal(topicMastery(data.courses, lessons, state, lessonStats(state), new Set())[0].total, 2);
});

test('cleanState drops junk from old or edited storage', () => {
  const s = cleanState({ goal: 99, intro: { a: 'x', b: D }, cards: { q: { box: 40, due: D } }, log: [[D, 'a#c0', 1], ['bad']], sessions: { [D]: 1, nope: 1 } });
  assert.equal(s.goal, 4); assert.deepEqual(s.intro, { b: D }); assert.equal(s.cards.q.box, INTERVALS.length - 1);
  assert.equal(s.log.length, 1); assert.deepEqual(Object.keys(s.sessions), [D]);
});

test('real-world scenarios are complete in both languages and cite sources', () => {
  const { scenarios: all } = JSON.parse(fs.readFileSync(new URL('../content/scenarios.json', import.meta.url), 'utf8'));
  const files = fs.readdirSync(new URL('../content/course/', import.meta.url));
  assert.ok(all.length >= 10);
  assert.equal(new Set(all.map(x => x.id)).size, all.length);
  for (const x of all) {
    assert.ok(x.sources.length && x.sources.every(s => s.name && /^https:\/\//.test(s.url)), x.id);
    assert.ok(x.answer >= 0 && x.answer <= 2, x.id);
    for (const slug of x.lessons) assert.ok(files.some(f => f.endsWith(`-${slug}.md`)), `${x.id}: ${slug}`);
    for (const lang of ['en', 'es']) {
      const t = x[lang];
      for (const k of ['title', 'situation', 'question', 'why']) assert.ok(t[k], `${x.id} ${lang} ${k}`);
      assert.equal(t.options.length, 3, `${x.id} ${lang}`);
      if (x.constructed) assert.ok(t.constructedNote, `${x.id} ${lang} needs constructedNote`);
    }
  }
});
