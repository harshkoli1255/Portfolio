import React from 'react';
import BuildingShell from './BuildingShell';
import { InteractiveProp, PottedPlant } from './RoomFurniture';
import { TOWN_COLORS } from '../TownMaterials';

export default function ProjectExhibitionRoom({
  projects = [],
  smoothFloatRef,
  onSelectProject,
}) {
  const featured = Array.isArray(projects) ? projects.slice(0, 3) : [];

  return (
    <BuildingShell
      position={[1.8, 0, -4.4]}
      wallColor="#FBF8EE"
      interiorColor="#F2F7FC"
      floorColor="#E4DFD3"
      roofColor={TOWN_COLORS.roofBlue}
      doorColor={TOWN_COLORS.terracotta}
      chapterIndex={2}
      smoothFloatRef={smoothFloatRef}
      name="project-exhibition-hall"
    >
      {featured.map((project, idx) => {
        const x = (idx - 1) * 1.45;
        return (
          <InteractiveProp
            key={project.id ?? project.slug ?? idx}
            position={[x, 0, -0.85]}
            onClick={() => onSelectProject?.(project)}
          >
            <mesh position={[0, 0.44, 0]} castShadow receiveShadow>
              <cylinderGeometry args={[0.36, 0.42, 0.88, 16]} />
              <meshStandardMaterial color="#DCE6EF" roughness={0.75} />
            </mesh>
            <mesh position={[0, 1.12, 0]} castShadow>
              <boxGeometry args={[0.88, 0.56, 0.06]} />
              <meshStandardMaterial color={TOWN_COLORS.ink} roughness={0.5} />
            </mesh>
            <mesh position={[0, 1.12, 0.036]}>
              <boxGeometry args={[0.78, 0.46, 0.01]} />
              <meshStandardMaterial
                color={idx === 0 ? '#7EC4EC' : idx === 1 ? '#FBE1A0' : '#9CCB81'}
                emissive={idx === 0 ? '#4164AD' : idx === 1 ? '#D45A45' : '#244C3C'}
                emissiveIntensity={0.38}
              />
            </mesh>
          </InteractiveProp>
        );
      })}

      <PottedPlant position={[-2.15, 0, 0.9]} />
      <PottedPlant position={[2.15, 0, 0.9]} />
    </BuildingShell>
  );
}
