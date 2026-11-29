import test from 'node:test';
import assert from 'node:assert/strict';
import {
  computeChapterFloat,
  interpolateChapterCssColor,
} from '../src/experience/ScrollDirector.js';

test('computeChapterFloat: interpolates smoothly forward and backward from measured anchors', () => {
  const anchors = [0, 800, 1800, 2600, 3400, 4200, 5000];
  assert.equal(computeChapterFloat(0, anchors), 0);
  assert.equal(computeChapterFloat(400, anchors), 0.5);
  assert.equal(computeChapterFloat(1300, anchors), 1.5);
  assert.equal(computeChapterFloat(5200, anchors), 6);
});

test('interpolateChapterCssColor: blends smoothly between Tiny Tech Town chapter hex colors', () => {
  const start = interpolateChapterCssColor(0);
  const mid = interpolateChapterCssColor(0.5);
  const next = interpolateChapterCssColor(1);
  assert.equal(start, 'rgb(214, 235, 250)'); // #D6EBFA
  assert.equal(next, 'rgb(246, 241, 226)'); // #F6F1E2
  assert.equal(mid, 'rgb(230, 238, 238)');
});
