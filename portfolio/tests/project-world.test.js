import { test } from 'node:test';
import assert from 'node:assert/strict';
import { stableSeed, getStructureArchetype, projectStructure } from '../src/utils/projectWorld.js';
test('stable repository identity determines appearance regardless of order or title', () => {
 const a = { github_id: 12, id: 1, title: 'before' };
 const b = { github_id: 12, id: 2, title: 'after' };
 assert.equal(stableSeed(a), stableSeed(b));
 assert.equal(projectStructure(a, 0).height, projectStructure(b, 9).height);
});
test('Tailwind is not AI and Django is not Go', () => {
 assert.equal(getStructureArchetype({tags:['Tailwind']}).kind, 'outpost');
 assert.equal(getStructureArchetype({tags:['Django']}).kind, 'outpost');
});
test('real category and tag metadata choose specialized structures', () => {
 for (const [tag, kind] of [['RAG','lab'],['Go','tower'],['CLI','workshop'],['PostgreSQL','vault'],['React','pavilion']]) assert.equal(getStructureArchetype({tags:[tag]}).kind, kind);
 assert.equal(getStructureArchetype({tags:null}).kind, 'outpost');
});
test('all projects retain admin order and get separate slots, including beyond six', () => {
 const projects = Array.from({length:24}, (_,i) => ({id:24-i, published:true}));
 const world = projects.map(projectStructure);
 assert.deepEqual(world.map(s=>s.project.id), projects.map(p=>p.id));
 assert.equal(new Set(world.map(s=>s.position.join(','))).size,24);
});
test('unpublishing removes the corresponding structure without changing others appearance', () => {
 const projects=[{id:1,published:true},{id:2,published:false},{id:3,published:true}];
 const before=projects.filter(p=>p.published).map(projectStructure);
 assert.deepEqual(before.map(s=>s.project.id),[1,3]);
 const after=projects.filter(p=>p.id!==1 && p.published).map(projectStructure);
 assert.equal(after[0].seed,before[1].seed);
 assert.equal(after[0].height,before[1].height);
});
