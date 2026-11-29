import test from 'node:test';
import assert from 'node:assert/strict';
import { validateAllChapters } from '../src/experience/cameraValidation.js';

test('validateAllChapters: every interior camera pose clears side walls, back wall, and floor', () => {
  const results = validateAllChapters();
  for (const res of results) {
    assert.equal(
      res.ok,
      true,
      `Camera clearance failed for ${res.id}: ${(res.issues || []).join(', ')}`
    );
  }
});
