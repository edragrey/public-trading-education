import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { cleanPractice, mergePractice, addDays, compute } from '../src/practice-model.js';
import { mergeKey, resolveKey, SYNC_KEYS } from '../src/progress-merge.js';
import { parsePractice, renderPractice } from '../lib/practice.js';

const root = path.dirname(path.dirname(new URL(import.meta.url).pathname));

test('answers are cleaned: bad ids, dates and long text are dropped or cut', () => {
  const c = cleanPractice({ 'ok-1': { v: { a: 5, b: 'x'.repeat(5000), c: { no: 1 } }, at: '2026-12-11', due: '2026-12-18' }, 'Bad Id': { v: {}, at: '2026-12-11' }, 'no-date': { v: {} }, junk: 3 });
  assert.deepEqual(Object.keys(c), ['ok-1']);
  assert.equal(c['ok-1'].v.b.length, 2000);
  assert.equal(c['ok-1'].v.c, undefined);
  assert.equal(c['ok-1'].due, '2026-12-18');
  assert.deepEqual(cleanPractice(null), {});
});

test('two devices: the later save of each task wins, tasks from both are kept, review mark survives a same-day save', () => {
  const phone = { a: { v: { x: 1 }, at: '2026-12-11' }, b: { v: { x: 9 }, at: '2026-12-12', reviewed: '2026-12-13' } };
  const laptop = { a: { v: { x: 2 }, at: '2026-12-12' }, b: { v: { x: 9 }, at: '2026-12-12' }, c: { v: { x: 3 }, at: '2026-12-01' } };
  const m = mergePractice(phone, laptop);
  assert.equal(m.a.v.x, 2);
  assert.equal(m.b.reviewed, '2026-12-13');
  assert.equal(m.c.v.x, 3);
  assert.deepEqual(mergePractice(undefined, laptop), cleanPractice(laptop));
});

test('practice answers ride the existing progress sync', () => {
  assert.ok(SYNC_KEYS.includes('tb-practice-v1'));
  const a = { t: { v: { x: 1 }, at: '2026-12-01' } }, b = { t: { v: { x: 2 }, at: '2026-12-02' } };
  assert.equal(mergeKey('tb-practice-v1', a, b).t.v.x, 2);
  assert.equal(resolveKey('tb-practice-v1', a, b, true, true).t.v.x, 2);
  assert.equal(resolveKey('tb-practice-v1', a, undefined, true, false).t.v.x, 1);
});

test('the sums', () => {
  const r = compute('position-size', { account: 2000, risk: 1, entry: 50, stop: 47.5 });
  assert.equal(r.loss, 20); assert.equal(Math.round(r.size), 400); assert.equal(Math.round(r.units), 8); assert.equal(r.tooBig, false);
  assert.equal(compute('position-size', { account: 2000, risk: 1, entry: 50, stop: 51 }).why, 'stop');
  assert.equal(compute('position-size', { account: 2000, risk: 1, entry: 50, stop: '' }).why, 'fill');
  assert.equal(compute('position-size', { account: 2000, risk: 1, entry: 50, stop: 49.75 }).tooBig, true);
  assert.equal(compute('risk-amount', { account: 5000, pct: 2 }).loss, 100);
  assert.equal(compute('risk-amount', { account: 5000, pct: 0 }).ok, false);
  assert.equal(addDays('2026-12-28', 7), '2027-01-04');
});

test('a practice block renders to one HTML block with no blank lines inside', () => {
  const md = 'Before\n\n```practice\n' + JSON.stringify({ id: 'demo-task', title: 'Demo', fields: [{ key: 'a', type: 'number', label: 'A', unit: '$' }, { key: 'b', type: 'long', label: 'B' }], revisit: { days: 7, prompt: 'Look back' } }) + '\n```\n\nAfter';
  const html = renderPractice(md, { lang: 'es', file: 'x' });
  const form = html.match(/<form[\s\S]*<\/form>/)[0];
  assert.ok(!/\n\s*\n/.test(form));
  assert.match(form, /data-practice="demo-task"/);
  assert.match(form, /Guardar mi respuesta/);
  assert.throws(() => parsePractice('{"id":"x","title":"t","fields":[{"key":"a","type":"number","label":"A"}],"calc":"position-size"}', 'f'), /needs field/);
  assert.throws(() => parsePractice('{"id":"Bad Id","title":"t","fields":[]}', 'f'), /id/);
});

// Content rules: every practice task exists in English and Spanish with the same fields, ids are unique and the lesson exists.
const tasks = (dir) => {
  const found = {};
  for (const f of fs.readdirSync(path.join(root, dir, 'course'))) {
    const s = fs.readFileSync(path.join(root, dir, 'course', f), 'utf8');
    for (const m of s.matchAll(/```practice\s*\n([\s\S]*?)\n```/g)) {
      const p = parsePractice(m[1], `${dir}/${f}`);
      assert.ok(!found[p.id], `duplicate task id ${p.id}`);
      found[p.id] = { file: f, p };
    }
  }
  return found;
};
test('practice tasks: EN and ES match and follow the writing rules', () => {
  const en = tasks('content'), es = tasks('content-es');
  assert.ok(Object.keys(en).length >= 9);
  assert.deepEqual(Object.keys(es).sort(), Object.keys(en).sort());
  for (const id of Object.keys(en)) {
    assert.equal(es[id].file, en[id].file, `${id}: same lesson`);
    assert.deepEqual(es[id].p.fields.map((f) => f.key + f.type + (f.unit || '')), en[id].p.fields.map((f) => f.key + f.type + (f.unit || '')), `${id}: same fields`);
    assert.equal(!!es[id].p.revisit, !!en[id].p.revisit);
    const text = JSON.stringify(en[id].p) + JSON.stringify(es[id].p);
    assert.ok(!/gold|amber/i.test(text));
  }
});
