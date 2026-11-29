import test from 'node:test';
import assert from 'node:assert/strict';
import {
  normalizeSkills,
  normalizeProjectCategory,
  deriveProjectCategories,
  normalizeOpenSource,
  normalizeBlogs,
} from '../src/utils/dataNormalizers.js';

test('normalizeSkills: groups multiple skills into one category without repeating headings', () => {
  const input = [
    { id: 1, category: 'Frontend & Creative', name: 'React 19', order_index: 2 },
    { id: 2, category: 'Frontend & Creative', name: 'Tailwind CSS', order_index: 1 },
  ];
  const result = normalizeSkills(input);
  assert.equal(result.length, 1);
  assert.equal(result[0].category, 'Frontend & Creative');
  assert.deepEqual(
    result[0].items.map((i) => i.name),
    ['Tailwind CSS', 'React 19']
  );
});

test('normalizeSkills: deduplicates duplicate skill entries by id or name', () => {
  const input = [
    { id: 1, category: 'Backend & Systems', name: 'Node.js', order_index: 1 },
    { id: 1, category: 'Backend & Systems', name: 'Node.js', order_index: 1 },
    { id: 9, category: 'Backend & Systems', name: 'node.js', order_index: 2 },
  ];
  const result = normalizeSkills(input);
  assert.equal(result.length, 1);
  assert.equal(result[0].items.length, 1);
});

test('normalizeSkills: omits empty categories and rows without skill names', () => {
  const input = [
    { category: 'Empty Group', items: [] },
    { id: 3, category: 'Frontend', name: '   ' },
    { id: 4, category: 'Frontend', name: 'TypeScript' },
  ];
  const result = normalizeSkills(input);
  assert.equal(result.length, 1);
  assert.equal(result[0].category, 'Frontend');
  assert.equal(result[0].items[0].name, 'TypeScript');
});

test('normalizeSkills: assigns missing category to Other', () => {
  const input = [{ id: 10, name: 'Docker' }, { id: 11, category: '', name: 'Linux' }];
  const result = normalizeSkills(input);
  assert.equal(result.length, 1);
  assert.equal(result[0].category, 'Other');
  assert.equal(result[0].items.length, 2);
});

test('normalizeSkills: keeps different categories distinct', () => {
  const input = [
    { id: 1, category: 'Frontend & Creative', name: 'React 19' },
    { id: 2, category: 'Backend & Systems', name: 'Go' },
    { id: 3, category: 'AI & Architecture', name: 'Vector Search' },
  ];
  const result = normalizeSkills(input);
  assert.equal(result.length, 3);
  assert.deepEqual(
    result.map((g) => g.category),
    ['Frontend & Creative', 'Backend & Systems', 'AI & Architecture']
  );
});

test('normalizeSkills: handles empty or null API response', () => {
  assert.deepEqual(normalizeSkills([]), []);
  assert.deepEqual(normalizeSkills(null), []);
  assert.deepEqual(normalizeSkills(undefined), []);
});

test('project categories: uses backend category or Uncategorized without guessing AI & RAG', () => {
  const projects = [
    { id: 1, title: 'Campus-OS', category: 'Web Systems' },
    { id: 2, title: 'Unknown', category: '' },
  ];
  assert.equal(normalizeProjectCategory(projects[0]), 'Web Systems');
  assert.equal(normalizeProjectCategory(projects[1]), 'Uncategorized');
  assert.deepEqual(deriveProjectCategories(projects), ['All', 'Web Systems', 'Uncategorized']);
});

test('normalizeOpenSource: preserves pr_url, pr_number, and distinct statuses', () => {
  const raw = {
    contributions: [
      { id: 1, title: 'Fix A', org: 'open-telemetry', repo: 'otel-js', pr_number: 7265, pr_url: 'https://github.com/a/b/pull/7265', status: 'open' },
      { id: 2, title: 'Fix B', org: 'open-telemetry', repo: 'otel-contrib', pr_number: 52869, pr_url: 'https://github.com/a/c/pull/52869', status: 'merged' },
    ],
  };
  const result = normalizeOpenSource(raw);
  assert.equal(result.length, 2);
  assert.equal(result[0].status, 'open');
  assert.equal(result[0].prNumber, 7265);
  assert.equal(result[1].status, 'merged');
});

test('normalizeBlogs: returns empty array when blogs key is absent', () => {
  assert.deepEqual(normalizeBlogs({ profile: {} }), []);
});
