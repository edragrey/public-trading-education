import test from 'node:test';
import assert from 'node:assert/strict';
import { matchRecentBriefing } from '../src/course-suggestion-model.js';

const now = new Date('2026-12-11T12:00:00Z');
const id = '12000000-0000-4000-8000-000000000001';
const lessons = [{ slug: 'the-vix', title: 'The VIX', url: '/course/the-big-markets/the-vix/' }, { slug: 'macro-central-banks-rates-and-money', title: 'Central banks', url: '/course/how-markets-really-work/macro-central-banks-rates-and-money/' }];
const row = (date, title) => ({ id, briefDate: date, title, excerpt: '', tags: [] });

test('chooses the newest recent briefing with a relevant lesson', () => {
  const result = matchRecentBriefing([row('2026-12-09', 'The Federal Reserve meets'), row('2026-12-11', 'The VIX rises')], lessons, now);
  assert.equal(result.lesson.slug, 'the-vix');
  assert.equal(result.briefing.briefDate, '2026-12-11');
});

test('does not present old, future, unrelated or malformed notes as current news', () => {
  const notes = [row('2026-12-03', 'The VIX rises'), row('2026-12-12', 'The VIX rises'), row('2026-12-10', 'Market update'), { ...row('2026-12-11', 'The VIX rises'), id: 'bad-id' }];
  assert.equal(matchRecentBriefing(notes, lessons, now), null);
});

test('skips matches whose lesson is unavailable and continues looking', () => {
  const result = matchRecentBriefing([row('2026-12-11', 'Oil rises'), row('2026-12-10', 'The VIX rises')], lessons, now);
  assert.equal(result.lesson.slug, 'the-vix');
});
