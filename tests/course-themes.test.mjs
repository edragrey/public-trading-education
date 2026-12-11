import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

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
      module: field('module'), order: Number(field('order') || 99), kind: field('kind'),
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

test('every Foundations lesson belongs to exactly one theme in both languages', () => {
  const en = curriculum('content');
  const es = curriculum('content-es');
  assert.deepEqual(es.map((lesson) => lesson.slug).sort(), en.map((lesson) => lesson.slug).sort());
  for (const lesson of [...en, ...es]) {
    const themes = config.studyThemes.filter((theme) => theme.selectors.some((selector) => selected(lesson, selector)));
    assert.equal(themes.length, 1, `${lesson.slug} belongs to ${themes.length} themes`);
  }
  for (const theme of config.studyThemes) {
    assert.ok(config.es.studyThemes[theme.slug]?.title, `${theme.slug} needs a Spanish title`);
    assert.ok(en.some((lesson) => theme.selectors.some((selector) => selected(lesson, selector))), `${theme.slug} is empty`);
  }
});
