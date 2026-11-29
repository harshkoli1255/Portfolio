import React from 'react';
import BuildingShell from './BuildingShell';
import { InteractiveProp, PottedPlant } from './RoomFurniture';
import { TOWN_COLORS } from '../TownMaterials';

export default function CollaborationHQRoom({
  contributions = [],
  smoothFloatRef,
  onSelectContribution,
}) {
  const items = Array.isArray(contributions) ? contributions.slice(0, 3) : [];

  return (
    <BuildingShell
      position={[0.5, 0, -13.2]}
      wallColor={TOWN_COLORS.creamWall}
      interiorColor="#F2F7EC"
      floorColor="#D8C8AE"
      roofColor={TOWN_COLORS.forest}
      doorColor={TOWN_COLORS.terracotta}
      chapterIndex={4}
      smoothFloatRef={smoothFloatRef}
      name="collaboration-hq"
    >
      {/* Observability contribution wall on left side */}
      <mesh position={[-1.95, 1.35, -0.2]} rotation={[0, Math.PI / 2, 0]} castShadow>
        <boxGeometry args={[1.9, 0.85, 0.06]} />
        <meshStandardMaterial color={TOWN_COLORS.ink} roughness={0.6} />
      </mesh>
      <mesh position={[-1.91, 1.35, -0.2]} rotation={[0, Math.PI / 2, 0]}>
        <boxGeometry args={[1.7, 0.68, 0.02]} />
        <meshStandardMaterial color="#E6F2DC" emissive="#9CCB81" emissiveIntensity={0.32} />
      </mesh>

      {/* Repository workstations positioned on the left half */}
      {items.map((item, idx) => {
        const x = -1.65 + idx * 1.05;
        const statusColor =
          item.status === 'merged'
            ? '#9CCB81'
            : item.status === 'closed'
              ? '#D45A45'
              : '#7EC4EC';
        return (
          <InteractiveProp
            key={item.id ?? idx}
            position={[x, 0, -1.05]}
            onClick={() => onSelectContribution?.(item)}
          >
            <mesh position={[0, 0.45, 0]} castShadow>
              <boxGeometry args={[0.84, 0.07, 0.52]} />
              <meshStandardMaterial color={TOWN_COLORS.woodLight} roughness={0.82} />
            </mesh>
            <mesh position={[0, 0.72, -0.1]} castShadow>
              <boxGeometry args={[0.54, 0.36, 0.04]} />
              <meshStandardMaterial color={TOWN_COLORS.ink} roughness={0.5} />
            </mesh>
            <mesh position={[0, 0.72, -0.075]}>
              <boxGeometry args={[0.48, 0.29, 0.01]} />
              <meshStandardMaterial color={statusColor} emissive={statusColor} emissiveIntensity={0.38} />
            </mesh>
          </InteractiveProp>
        );
      })}

      <PottedPlant position={[-2.15, 0, 0.9]} />
    </BuildingShell>
  );
}
