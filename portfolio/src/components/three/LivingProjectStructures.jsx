import React, { useMemo, useState } from 'react';
import { Html } from '@react-three/drei';
import * as THREE from 'three';

/**
 * Maps real project metadata (category / tags) to a procedural voxel architecture style.
 * Never fabricates project data — strictly derived from published backend project fields.
 */
function getStructureArchetype(project) {
  const text = `${project.category || ''} ${(project.tags || []).join(' ')}`.toLowerCase();
  if (text.includes('ai') || text.includes('rag') || text.includes('vision') || text.includes('ml')) {
    return { type: 'Research Lab', color: '#9B72D9', accent: '#64DDE5', height: 1.5 };
  }
  if (text.includes('backend') || text.includes('system') || text.includes('go') || text.includes('distributed')) {
    return { type: 'Server Tower', color: '#38BDF8', accent: '#10B981', height: 1.9 };
  }
  if (text.includes('tool') || text.includes('cli') || text.includes('dev')) {
    return { type: 'Workshop', color: '#F58B42', accent: '#FFD58A', height: 1.2 };
  }
  return { type: 'Web Pavilion', color: '#64DDE5', accent: '#F1E2BF', height: 1.35 };
}

export default function LivingProjectStructures({
  projects = [],
  exploreMode = false,
  onSelectProject,
}) {
  const [hoveredId, setHoveredId] = useState(null);

  const structures = useMemo(() => {
    const published = projects.filter((p) => p.published).slice(0, 6);
    return published.map((project, idx) => {
      const angle = (idx / Math.max(1, published.length)) * Math.PI * 1.4 - Math.PI * 0.7;
      const radius = 6.8;
      const x = Math.sin(angle) * radius;
      const z = -Math.cos(angle) * 3.5 - 3.5;
      const y = -1.6 + (idx % 2) * 0.6;
      const archetype = getStructureArchetype(project);

      return { project, pos: [x, y, z], archetype };
    });
  }, [projects]);

  if (!exploreMode || structures.length === 0) return null;

  return (
    <group>
      {structures.map(({ project, pos, archetype }) => {
        const isHovered = hoveredId === (project.id || project.title);
        return (
          <group
            key={project.id || project.slug || project.title}
            position={pos}
            onPointerOver={(e) => {
              e.stopPropagation();
              setHoveredId(project.id || project.title);
              document.body.style.cursor = 'pointer';
            }}
            onPointerOut={() => {
              setHoveredId(null);
              document.body.style.cursor = 'auto';
            }}
            onClick={(e) => {
              e.stopPropagation();
              if (onSelectProject) onSelectProject(project);
            }}
          >
            {/* Island Pedestal */}
            <mesh position={[0, -0.45, 0]} receiveShadow>
              <boxGeometry args={[1.6, 0.35, 1.6]} />
              <meshStandardMaterial color="#4D7837" roughness={0.85} />
            </mesh>

            {/* Procedural Structure Body */}
            <mesh position={[0, archetype.height / 2 - 0.25, 0]} castShadow>
              <boxGeometry args={[0.95, archetype.height, 0.95]} />
              <meshStandardMaterial
                color={archetype.color}
                emissive={archetype.color}
                emissiveIntensity={isHovered ? 0.5 : 0.18}
                roughness={0.35}
                metalness={0.25}
              />
            </mesh>

            {/* Glowing Beacon Cap */}
            <mesh position={[0, archetype.height + 0.05, 0]}>
              <octahedronGeometry args={[0.28, 0]} />
              <meshStandardMaterial
                color={archetype.accent}
                emissive={archetype.accent}
                emissiveIntensity={isHovered ? 1.8 : 0.9}
              />
            </mesh>

            {/* Accessible World Label */}
            <Html position={[0, archetype.height + 0.65, 0]} center distanceFactor={10}>
              <button
                type="button"
                onClick={() => onSelectProject && onSelectProject(project)}
                className="mc-panel px-2.5 py-1 text-[11px] font-pixel text-white whitespace-nowrap hover:border-[#00F0FF] cursor-pointer shadow-lg"
              >
                <span className="text-[#00F0FF]">{archetype.type}:</span> {project.title}
              </button>
            </Html>
          </group>
        );
      })}
    </group>
  );
}
