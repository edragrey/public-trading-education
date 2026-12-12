import test from 'node:test';
import assert from 'node:assert/strict';
import access from '../access.config.js';
import { isFreePath } from '../lib/token.js';

test('the optional accounts gate follows the published URL, including Spanish and guided views', () => {
  for (const prefix of ['', '/es']) {
    assert.equal(isFreePath(`${prefix}/course/start-here/what-an-etf-is/`, access), true);
    assert.equal(isFreePath(`${prefix}/course/start-here/what-an-etf-is/steps/`, access), true);
    assert.equal(isFreePath(`${prefix}/course/the-big-markets/what-a-stock-index-is/`, access), false);
  }
});
