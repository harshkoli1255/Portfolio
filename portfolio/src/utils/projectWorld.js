// Pure, deterministic visual metadata. Never changes publication or ordering.
export function stableSeed(project) {
  const value = String(project.github_id ?? project.id ?? project.slug ?? project.title ?? 'build');
  let hash = 2166136261;
  for (const char of value) hash = Math.imul(hash ^ char.charCodeAt(0), 16777619);
  return hash >>> 0;
}

export function getStructureArchetype(project) {
  const tags = Array.isArray(project.tags) ? project.tags : [];
  const text = `${project.category || ''} ${tags.join(' ')} ${project.language || ''}`.toLowerCase();
  if (/\b(ai|ml|rag|vision|langchain|machine learning|gemini)\b/.test(text)) {
    return { type: 'Research lab', color: '#E8E3F3', roofColor: '#4164AD', accent: '#D45A45', kind: 'lab' };
  }
  if (/\b(database|sql|postgresql|sqlite|redis|storage)\b/.test(text)) {
    return { type: 'Data vault', color: '#E5EAE7', roofColor: '#244C3C', accent: '#4164AD', kind: 'vault' };
  }
  if (/\b(tool|tools|cli|utility)\b/.test(text)) {
    return { type: 'Workshop', color: '#F6E7D2', roofColor: '#D45A45', accent: '#244C3C', kind: 'workshop' };
  }
  if (/\b(backend|system|systems|go|distributed|server)\b/.test(text)) {
    return { type: 'Server tower', color: '#DCE9E2', roofColor: '#244C3C', accent: '#FBE1A0', kind: 'tower' };
  }
  if (/\b(web|react|next\.js|full-stack|frontend)\b/.test(text)) {
    return { type: 'Web pavilion', color: '#FBF3DF', roofColor: '#4164AD', accent: '#D45A45', kind: 'pavilion' };
  }
  return { type: 'Project outpost', color: '#EFECE3', roofColor: '#6D8576', accent: '#FBE1A0', kind: 'outpost' };
}

export function projectStructure(project, index) {
  const seed = stableSeed(project);
  const row = Math.floor(index / 4);
  const col = index % 4;
  // Arrange along Project Avenue outside the central Exhibition Hall ([1.8, 0, -4.4])
  const x = -3.8 + col * 3.7 + ((seed % 3) - 1) * 0.1;
  const z = row % 2 === 0 ? -1.4 - row * 2.2 : -8.0 - (row - 1) * 2.2;
  return {
    project,
    seed,
    archetype: getStructureArchetype(project),
    height: 1.25 + (seed % 5) * 0.14,
    width: 1.45 + ((seed >> 3) % 3) * 0.12,
    depth: 1.35 + ((seed >> 5) % 3) * 0.12,
    position: [x, 0, z],
    rotationY: row % 2 === 0 ? 0 : Math.PI,
  };
}
