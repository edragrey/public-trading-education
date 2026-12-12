import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { safeNext } from '../api/_lib/http.js';

const config = JSON.parse(fs.readFileSync(new URL('../site.config.json', import.meta.url)));
const curriculumModules = new Set(config.modules.map((module) => module.slug));

function curriculum(language) {
  const directory = new URL(`../${language}/course/`, import.meta.url);
  return fs.readdirSync(directory).filter((name) => name.endsWith('.md')).map((name) => {
    const source = fs.readFileSync(new URL(name, directory), 'utf8');
    const frontmatter = source.split('---')[1];
    const field = (key) => frontmatter.match(new RegExp(`^${key}:\\s*(.*)$`, 'm'))?.[1];
    return {
      slug: path.basename(name, '.md').replace(/^.*--/, '').replace(/^\d+-/, ''),
      module: field('placement') || field('module'), order: Number(field('placement_order') || field('order') || 99), kind: field('kind'),
      needs: (field('needs') || '').split(',').map((s) => s.trim()).filter(Boolean),
    };
  }).filter((lesson) => curriculumModules.has(lesson.module) && !lesson.kind);
}

function selected(lesson, selector) {
  return lesson.module === selector.module
    && (selector.min === undefined || lesson.order >= selector.min)
    && (selector.max === undefined || lesson.order <= selector.max)
    && (!selector.include || selector.include.includes(lesson.slug))
    && (!selector.exclude || !selector.exclude.includes(lesson.slug));
}

test('lessons are assigned to themes in both languages, with deliberate overlaps and path conclusions', () => {
  const en = curriculum('content');
  const es = curriculum('content-es');
  assert.deepEqual(es.map((lesson) => lesson.slug).sort(), en.map((lesson) => lesson.slug).sort());
  for (const lesson of [...en, ...es]) {
    const themes = config.studyThemes.filter((theme) => theme.selectors.some((selector) => selected(lesson, selector)));
    const onlyInFullPathOrRelated = ['where-to-go-from-here', 'you-finished-what-now', 'defi-stablecoins-and-nfts'];
    const expected = onlyInFullPathOrRelated.includes(lesson.slug) ? 0 : lesson.slug === 'leverage-in-plain-words' ? 2 : 1;
    assert.equal(themes.length, expected, `${lesson.slug} belongs to ${themes.length} themes`);
  }
  for (const theme of config.studyThemes) {
    assert.ok(config.es.studyThemes[theme.slug]?.title, `${theme.slug} needs a Spanish title`);
    assert.ok(en.some((lesson) => theme.selectors.some((selector) => selected(lesson, selector))), `${theme.slug} is empty`);
  }
});

test('declared beginner-path prerequisites do not appear later in the path', () => {
  const moduleOrder = new Map(config.modules.map((module, index) => [module.slug, index]));
  for (const language of ['content', 'content-es']) {
    const lessons = curriculum(language).sort((a, b) => moduleOrder.get(a.module) - moduleOrder.get(b.module) || a.order - b.order);
    const positions = new Map(lessons.map((lesson, index) => [lesson.slug, index]));
    for (const lesson of lessons) for (const need of lesson.needs) {
      if (positions.has(need)) assert.ok(positions.get(need) < positions.get(lesson.slug), `${language}: ${lesson.slug} comes before ${need}`);
    }
  }
});

test('introductory course placements follow the concepts they build on in both languages', () => {
  for (const language of ['content', 'content-es']) {
    const bySlug = Object.fromEntries(curriculum(language).map((lesson) => [lesson.slug, lesson]));
    assert.equal(bySlug['what-an-etf-is'].module, 'the-big-markets');
    assert.ok(bySlug['what-an-etf-is'].order > bySlug['what-a-stock-index-is'].order);
    assert.equal(bySlug['how-a-trade-settles'].module, 'how-markets-work');
    assert.ok(bySlug['how-a-trade-settles'].order > bySlug['order-types'].order);
    assert.equal(bySlug['where-the-money-comes-from-and-goes'].module, 'the-big-markets');
    assert.ok(bySlug['where-the-money-comes-from-and-goes'].order > bySlug['what-an-etf-is'].order);
  }
});

test('sign-in return paths retain a safe course topic and reject external destinations', () => {
  assert.equal(safeNext('/course/futures-and-options/?topic=leverage-and-derivatives'), '/course/futures-and-options/?topic=leverage-and-derivatives');
  assert.equal(safeNext('/es/course/futures-and-options/?topic=leverage-and-derivatives'), '/es/course/futures-and-options/?topic=leverage-and-derivatives');
  assert.equal(safeNext('//example.com/?topic=leverage'), '/course/');
  assert.equal(safeNext('/course/?topic=leverage&next=https://example.com'), '/course/');
});
