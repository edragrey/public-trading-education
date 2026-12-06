import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { emptyState, cleanState, answer, lessonStats, lessonStatus, buildSession, addDays, needsRefresh, checkpointOpen, checkpointDone, buildCheck, checkAnswer, markTry, nextTry, nextLesson, REVIEWS_PER_SESSION, CHECK_MAX, TRY_AGAIN_DAYS } from '../src/learn-model.js';

const mk = (slug, module) => ({ slug, module, title: slug, url: `/course/${module}/${slug}/`, cards: [0, 1].map((n) => ({ id: `${slug}#c${n}`, type: 'recall' })) });
const lessons = [mk('a', 'm1'), mk('b', 'm1'), mk('c', 'm2'), mk('d', 'm2'), mk('e', 'm2')];
const modules = [
  { slug: 'm1', title: 'M1', url: '/course/#m1', quiz: [0, 1, 2].map((n) => ({ id: `q:m1#${n}`, type: 'mc', q: 'q', opts: ['x', 'y'], ans: 0 })) },
  { slug: 'm2', title: 'M2', url: '/course/#m2', quiz: [] },
];
const D = '2026-12-07';

test('focus lessons come first as new ideas, then the course order is unchanged', () => {
  const s = emptyState();
  const st = lessonStats(s);
  assert.equal(nextLesson(lessons, s, st, new Set(), ['d', 'b']).slug, 'd');
  s.intro.d = D;
  assert.equal(nextLesson(lessons, s, lessonStats(s), new Set(), ['d', 'b']).slug, 'b');
  s.intro.b = D;
  assert.equal(nextLesson(lessons, s, lessonStats(s), new Set(), ['d', 'b']).slug, 'a'); // focus met: back to course order
  const p = buildSession({ lessons, scenarios: [], state: emptyState(), today: D, focusLessons: ['c'] });
  assert.equal(p.idea.slug, 'c');
  assert.equal(p.fromFocus, true);
});

test('focus survives cleanState; bad values are dropped', () => {
  assert.equal(cleanState({ focus: 'sell-in-profit' }).focus, 'sell-in-profit');
  assert.equal(cleanState({ focus: '<script>' }).focus, '');
  assert.equal(emptyState().focus, '');
});

test('checkpoint opens once every lesson of the module is met, adds at most one question a day', () => {
  const s = emptyState();
  assert.equal(checkpointOpen(modules[0], lessons, s, lessonStats(s)), false);
  s.intro.a = addDays(D, -3); s.intro.b = addDays(D, -2);
  assert.equal(checkpointOpen(modules[0], lessons, s, lessonStats(s)), true);
  assert.equal(checkpointOpen(modules[1], lessons, s, lessonStats(s)), false); // no quiz
  const p = buildSession({ lessons, scenarios: [], state: s, today: D, modules });
  const cps = p.reviews.filter((c) => c.lesson.checkpoint);
  assert.equal(cps.length, 1);
  assert.ok(p.reviews.length <= REVIEWS_PER_SESSION);
});

test('checkpoint counts as passed when every question has been right once; no score kept', () => {
  const s = emptyState();
  answer(s, 'q:m1#0', true, D); answer(s, 'q:m1#1', false, D);
  assert.equal(checkpointDone(modules[0], s), false);
  answer(s, 'q:m1#1', true, addDays(D, 1)); answer(s, 'q:m1#2', true, addDays(D, 1));
  assert.equal(checkpointDone(modules[0], s), true);
  // Checkpoint answers never count toward a lesson.
  assert.deepEqual(Object.keys(lessonStats(s)), []);
});

test('needs a refresh: mastered and overdue, never demoted, one right answer clears it', () => {
  const s = emptyState();
  answer(s, 'a#c0', true, D); answer(s, 'a#c0', true, addDays(D, 1));
  const later = addDays(D, 30);
  assert.equal(lessonStatus('a', s, lessonStats(s)), 'mastered');
  assert.equal(needsRefresh(lessons[0], s, lessonStats(s), later), true);
  assert.equal(lessonStatus('a', s, lessonStats(s)), 'mastered'); // still mastered
  answer(s, 'a#c0', true, later);
  assert.equal(needsRefresh(lessons[0], s, lessonStats(s), later), false);
  assert.equal(needsRefresh(lessons[2], s, lessonStats(s), later), false); // never met
});

test('check what I know: one question per unmet lesson; right ones join reviews, wrong ones stay new ideas', () => {
  const s = emptyState();
  s.intro.c = D;
  const qs = buildCheck(modules[1], lessons, s);
  assert.deepEqual(qs.map((q) => q.lesson.slug), ['d', 'e']);
  checkAnswer(s, qs[0], true, D);
  checkAnswer(s, qs[1], false, D);
  assert.equal(s.intro.d, D);
  assert.equal(s.intro.e, undefined);
  const st = lessonStats(s);
  assert.equal(nextLesson(lessons, s, st).slug, 'a');
  s.intro.a = D; s.intro.b = D;
  assert.equal(nextLesson(lessons, s, lessonStats(s)).slug, 'e');
  const many = Array.from({ length: 30 }, (_, i) => mk('x' + i, 'big'));
  assert.equal(buildCheck({ slug: 'big' }, many, emptyState()).length, CHECK_MAX);
});

test('try it: offered once a module is met; done never again, "not now" comes back after a week', () => {
  const tryIt = { m1: { title: 'Do a thing', task: 'Task' } };
  const s = emptyState();
  assert.equal(nextTry(modules, lessons, tryIt, s, lessonStats(s), D), null);
  s.intro.a = D; s.intro.b = D;
  assert.equal(nextTry(modules, lessons, tryIt, s, lessonStats(s), D).module.slug, 'm1');
  markTry(s, 'm1', false, D);
  assert.equal(nextTry(modules, lessons, tryIt, s, lessonStats(s), addDays(D, 1)), null);
  assert.ok(nextTry(modules, lessons, tryIt, s, lessonStats(s), addDays(D, TRY_AGAIN_DAYS + 1)));
  markTry(s, 'm1', true, addDays(D, TRY_AGAIN_DAYS + 1));
  assert.equal(nextTry(modules, lessons, tryIt, s, lessonStats(s), addDays(D, 60)), null);
  assert.equal(buildSession({ lessons, scenarios: [], state: s, today: D, modules, tryIt, extra: true }).tryTask, null);
  assert.deepEqual(Object.keys(lessonStats(s)).sort(), []); // try-it entries are not lesson answers
});

test('after a long break the session still has at most 4 reviews, last-wrong first', () => {
  const s = emptyState();
  const big = Array.from({ length: 20 }, (_, i) => mk('l' + i, 'mm'));
  for (const l of big) { s.intro[l.slug] = D; for (const c of l.cards) answer(s, c.id, true, D); }
  answer(s, 'l7#c0', false, addDays(D, 1));
  const p = buildSession({ lessons: big, scenarios: [], state: s, today: addDays(D, 60) });
  assert.equal(p.reviews.length, REVIEWS_PER_SESSION);
  assert.equal(p.reviews[0].id, 'l7#c0');
  assert.equal(Object.keys(p).includes('dueCount'), false); // nothing exposes the size of the backlog
});

test('all new progress lives in intro, cards and log (what the cross-device merge keeps), plus focus', () => {
  const s = emptyState();
  s.focus = 'size-and-risk';
  checkAnswer(s, { id: 'a#c0', lesson: lessons[0] }, true, D);
  answer(s, 'q:m1#0', true, D);
  markTry(s, 'm1', true, D);
  const round = cleanState(JSON.parse(JSON.stringify(s)));
  assert.deepEqual(round, s);
});

test('learn-extras: every text in both languages, focus lessons and modules exist', () => {
  const x = JSON.parse(fs.readFileSync(new URL('../content/learn-extras.json', import.meta.url), 'utf8'));
  const cfg = JSON.parse(fs.readFileSync(new URL('../site.config.json', import.meta.url), 'utf8'));
  const mods = new Set(cfg.modules.map((m) => m.slug));
  for (const [k, v] of Object.entries(x.canDo)) { assert.ok(mods.has(k), k); assert.ok(v.en && v.es, k); }
  for (const m of mods) assert.ok(x.canDo[m], `canDo missing for ${m}`);
  for (const [k, v] of Object.entries(x.tryIt)) { assert.ok(mods.has(k), k); for (const l of ['en', 'es']) assert.ok(v[l]?.title && v[l]?.task, `${k} ${l}`); }
  const files = fs.readdirSync(new URL('../content/course/', import.meta.url)).map((f) => f.replace(/\.md$/, '').replace(/^.*--/, '').replace(/^\d+-/, ''));
  for (const f of x.focus) {
    for (const l of ['en', 'es']) assert.ok(f[l]?.title && f[l]?.note, `${f.id} ${l}`);
    for (const slug of f.lessons) assert.ok(files.includes(slug), `${f.id}: ${slug}`);
  }
});
