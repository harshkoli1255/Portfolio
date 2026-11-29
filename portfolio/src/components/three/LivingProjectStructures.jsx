import React, { useMemo, useState } from 'react';
import { Html } from '@react-three/drei';
import VoxelBatch from './VoxelBatch';
import { projectStructure } from '../../utils/projectWorld';

export default function LivingProjectStructures({ projects = [], onSelectProject }) {
  const [hoveredId, setHoveredId] = useState(null);
  const structures = useMemo(() => projects.filter(p => p.published).map(projectStructure), [projects]);
  return <group>{structures.map(({ project, position, height, archetype, seed }) => {
    const isHovered = hoveredId === project.id;
    const blocks = [
      { p: [0, -.4, 0], s: [2.3, .4, 2.1], c: '#607945' },
      { p: [0, -.9, 0], s: [1.8, .6, 1.6], c: '#5E6B5F' },
      { p: [0, height / 2, 0], s: [1.3, height, 1], c: archetype.color },
      { p: [0, height + .1, 0], s: [1.6, .2, 1.3], c: archetype.accent },
      { p: [-.3, .65, .52], s: [.3, .3, .05], c: '#FAE1A7' },
      { p: [.3, .65, .52], s: [.3, .3, .05], c: '#FAE1A7' },
    ];
    if (archetype.kind === 'tower') for (let n = 0; n < 3; n++) blocks.push({ p: [0, height + .3 + n * .28, 0], s: [.8, .2, .8], c: n % 2 ? '#294B45' : archetype.accent });
    if (archetype.kind === 'workshop') for (let n = 0; n < 3; n++) blocks.push({ p: [0, height + .3 + n * .18, 0], s: [1.4 - n * .4, .18, 1.5], c: '#9C633E' });
    if (archetype.kind === 'lab') blocks.push({ p: [.4, height + .5, 0], s: [.25, .8, .25], c: '#64DDE5' });
    if (archetype.kind === 'vault') blocks.push({ p: [0, .6, .57], s: [.6, .8, .1], c: '#334A4B' });
    return (
      <group
        key={seed + ':' + project.id}
        position={position}
        onPointerOver={(e) => { e.stopPropagation(); setHoveredId(project.id); document.body.style.cursor = 'pointer'; }}
        onPointerOut={() => { setHoveredId(null); document.body.style.cursor = 'auto'; }}
        onClick={(e) => { e.stopPropagation(); onSelectProject?.(project); }}
      >
        <VoxelBatch blocks={blocks} />
        {isHovered && (
          <Html position={[0, height + 1.1, 0]} center distanceFactor={14} style={{ pointerEvents: 'none' }}>
            <div className="px-2.5 py-1 bg-[#15261B]/95 border border-[#B5CA88] text-[#F1E2BF] text-[11px] font-mono whitespace-nowrap shadow-lg">
              {project.title} · Inspect ↗
            </div>
          </Html>
        )}
      </group>
    );
  })}</group>;
}
