import test from 'node:test';
import assert from 'node:assert/strict';
import { computeQuickViewActiveIndex } from '../src/experience/QuickViewScrollSpy.js';

function makeSections(scrollY, heights) {
  let cursor = 0;
  return heights.map(([id, h]) => {
    const top = cursor - scrollY;
    const bottom = top + h;
    cursor += h;
    return { id, top, bottom };
  });
}

test('computeQuickViewActiveIndex: keeps tall Work and Open Source sections active throughout their full height', () => {
  const heights = [
    ['hero', 700],
    ['about', 850],
    ['work', 2800],
    ['skills', 1100],
    ['open-source', 2400],
    ['journey', 900],
    ['contact', 650],
  ];
  const scrollHeight = heights.reduce((acc, [, h]) => acc + h, 0);
  const innerHeight = 900;
  const activationY = 110;

  // Top of page -> Home (0)
  assert.equal(
    computeQuickViewActiveIndex({
      sections: makeSections(0, heights),
      activationY,
      scrollY: 0,
      innerHeight,
      scrollHeight,
    }),
    0
  );

  // Middle of tall Work section (y = 3000, Work spans 1550..4350) -> still Work (2)!
  assert.equal(
    computeQuickViewActiveIndex({
      sections: makeSections(3000, heights),
      activationY,
      scrollY: 3000,
      innerHeight,
      scrollHeight,
    }),
    2
  );

  // Near end of tall Work section (y = 4100) -> still Work (2)!
  assert.equal(
    computeQuickViewActiveIndex({
      sections: makeSections(4100, heights),
      activationY,
      scrollY: 4100,
      innerHeight,
      scrollHeight,
    }),
    2
  );

  // Inside Open Source (y = 6900, Open Source spans 5450..7850) -> Open Source (4), NOT Contact!
  assert.equal(
    computeQuickViewActiveIndex({
      sections: makeSections(6900, heights),
      activationY,
      scrollY: 6900,
      innerHeight,
      scrollHeight,
    }),
    4
  );

  // Bottom of page -> Contact (6)
  assert.equal(
    computeQuickViewActiveIndex({
      sections: makeSections(scrollHeight - innerHeight, heights),
      activationY,
      scrollY: scrollHeight - innerHeight,
      innerHeight,
      scrollHeight,
    }),
    6
  );
});
