import React from 'react';
import BuildingShell from './BuildingShell';
import { DeskLamp, InteractiveProp, PottedPlant } from './RoomFurniture';
import { TOWN_COLORS } from '../TownMaterials';

export default function TownLibraryRoom({
  blogs = [],
  smoothFloatRef,
  onSelectBook,
}) {
  const bookColors = [TOWN_COLORS.terracotta, TOWN_COLORS.roofBlue, TOWN_COLORS.forest, TOWN_COLORS.sunshine];

  return (
    <BuildingShell
      position={[-8.5, 0, -12.5]}
      wallColor="#F6E9CE"
      interiorColor="#FAF3E2"
      floorColor="#D3B184"
      roofColor={TOWN_COLORS.forest}
      doorColor={TOWN_COLORS.wood}
      chapterIndex={5}
      smoothFloatRef={smoothFloatRef}
      name="town-library"
    >
      {/* Bookshelves with individual colored books positioned on the right half */}
      {[0.25, 1.75].map((sx, sIdx) => (
        <group key={sIdx} position={[sx, 0, -1.65]}>
          <mesh position={[0, 0.85, 0]} castShadow>
            <boxGeometry args={[1.28, 1.7, 0.38]} />
            <meshStandardMaterial color={TOWN_COLORS.wood} roughness={0.85} />
          </mesh>
          {[0.45, 0.88, 1.3].map((by, rIdx) =>
            [-0.4, -0.14, 0.14, 0.4].map((bx, bIdx) => {
              const blogIdx = (sIdx * 4 + rIdx * 2 + bIdx) % Math.max(1, blogs.length);
              const post = blogs[blogIdx] || null;
              const color = bookColors[(sIdx + rIdx + bIdx) % bookColors.length];
              return (
                <InteractiveProp
                  key={`${rIdx}-${bIdx}`}
                  position={[bx, by, 0.08]}
                  onClick={() => post && onSelectBook?.(post)}
                >
                  <mesh castShadow>
                    <boxGeometry args={[0.15, 0.25, 0.22]} />
                    <meshStandardMaterial color={color} roughness={0.75} />
                  </mesh>
                </InteractiveProp>
              );
            })
          )}
        </group>
      ))}

      {/* Cozy reading desk & lamp on the right half */}
      <group position={[0.95, 0, -0.35]}>
        <mesh position={[0, 0.48, 0]} castShadow receiveShadow>
          <boxGeometry args={[1.25, 0.07, 0.68]} />
          <meshStandardMaterial color={TOWN_COLORS.woodLight} roughness={0.82} />
        </mesh>
        <mesh position={[-0.52, 0.24, 0]} castShadow>
          <boxGeometry args={[0.07, 0.48, 0.56]} />
          <meshStandardMaterial color={TOWN_COLORS.wood} roughness={0.85} />
        </mesh>
        <mesh position={[0.52, 0.24, 0]} castShadow>
          <boxGeometry args={[0.07, 0.48, 0.56]} />
          <meshStandardMaterial color={TOWN_COLORS.wood} roughness={0.85} />
        </mesh>
        <DeskLamp position={[0.38, 0.52, -0.12]} />
      </group>

      <PottedPlant position={[2.15, 0, 0.9]} />
    </BuildingShell>
  );
}
