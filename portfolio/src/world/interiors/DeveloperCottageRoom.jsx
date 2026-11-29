import React from 'react';
import BuildingShell from './BuildingShell';
import {
  DeskLamp,
  DeveloperCharacter,
  InteractiveProp,
  PottedPlant,
} from './RoomFurniture';
import { TOWN_COLORS } from '../TownMaterials';

export default function DeveloperCottageRoom({
  smoothFloatRef,
  onSelectObject,
  reducedMotion = false,
}) {
  const exteriorExtras = (
    <group>
      <mesh position={[1.2, 3.0, -0.75]} castShadow>
        <boxGeometry args={[0.38, 0.9, 0.38]} />
        <meshStandardMaterial color="#B96550" roughness={0.9} />
      </mesh>
      <group position={[-2.95, 0, 0.8]}>
        <mesh position={[0, 0.22, 0]} castShadow>
          <boxGeometry args={[0.38, 0.08, 0.9]} />
          <meshStandardMaterial color={TOWN_COLORS.woodLight} roughness={0.85} />
        </mesh>
      </group>
      <group position={[-2.2, 0, 2.5]}>
        <mesh position={[0, 0.28, 0]} castShadow>
          <cylinderGeometry args={[0.04, 0.04, 0.56, 8]} />
          <meshStandardMaterial color={TOWN_COLORS.wood} roughness={0.9} />
        </mesh>
        <mesh position={[0, 0.58, 0]} castShadow>
          <boxGeometry args={[0.26, 0.18, 0.34]} />
          <meshStandardMaterial color={TOWN_COLORS.roofBlue} roughness={0.75} />
        </mesh>
      </group>
    </group>
  );

  return (
    <BuildingShell
      position={[-9.0, 0, 5.2]}
      roofColor={TOWN_COLORS.terracotta}
      doorColor={TOWN_COLORS.forest}
      chapterIndex={1}
      smoothFloatRef={smoothFloatRef}
      name="builders-home"
      exteriorExtras={exteriorExtras}
    >
      {/* Woven sage-and-cream studio rug */}
      <mesh position={[0.45, 0.09, -0.25]} receiveShadow>
        <boxGeometry args={[2.7, 0.02, 1.9]} />
        <meshStandardMaterial color="#E6DEC8" roughness={0.95} />
      </mesh>

      {/* Developer Workstation Desk below the sunlit picture window */}
      <group position={[0.45, 0, -1.15]}>
        <mesh position={[0, 0.56, 0]} castShadow receiveShadow>
          <boxGeometry args={[1.95, 0.08, 0.78]} />
          <meshStandardMaterial color={TOWN_COLORS.woodLight} roughness={0.82} />
        </mesh>
        <mesh position={[-0.86, 0.28, 0]} castShadow>
          <boxGeometry args={[0.08, 0.56, 0.66]} />
          <meshStandardMaterial color={TOWN_COLORS.wood} roughness={0.85} />
        </mesh>
        <mesh position={[0.86, 0.28, 0]} castShadow>
          <boxGeometry args={[0.08, 0.56, 0.66]} />
          <meshStandardMaterial color={TOWN_COLORS.wood} roughness={0.85} />
        </mesh>

        {/* Interactive Dual Monitors (Engineering Interests) */}
        <InteractiveProp
          position={[-0.12, 0.84, -0.14]}
          onClick={() => onSelectObject?.('computer')}
        >
          <mesh castShadow>
            <boxGeometry args={[0.68, 0.42, 0.04]} />
            <meshStandardMaterial color="#243E32" roughness={0.5} />
          </mesh>
          <mesh position={[0, 0, 0.025]}>
            <boxGeometry args={[0.62, 0.35, 0.01]} />
            <meshStandardMaterial color="#7EC4EC" emissive="#4164AD" emissiveIntensity={0.45} />
          </mesh>
          <mesh position={[0.56, -0.02, 0.06]} rotation={[0, -0.25, 0]} castShadow>
            <boxGeometry args={[0.44, 0.34, 0.04]} />
            <meshStandardMaterial color="#243E32" roughness={0.5} />
          </mesh>
          <mesh position={[0.56, -0.02, 0.085]} rotation={[0, -0.25, 0]}>
            <boxGeometry args={[0.38, 0.27, 0.01]} />
            <meshStandardMaterial color="#9CCB81" emissive="#244C3C" emissiveIntensity={0.35} />
          </mesh>
        </InteractiveProp>

        {/* Keyboard & Mouse */}
        <mesh position={[0.02, 0.61, 0.14]} castShadow>
          <boxGeometry args={[0.46, 0.02, 0.16]} />
          <meshStandardMaterial color="#FBF8EE" roughness={0.7} />
        </mesh>
        <mesh position={[0.36, 0.61, 0.14]} castShadow>
          <boxGeometry args={[0.08, 0.02, 0.12]} />
          <meshStandardMaterial color="#FBF8EE" roughness={0.7} />
        </mesh>

        {/* Interactive Notebook (Education) */}
        <InteractiveProp
          position={[-0.64, 0.62, 0.14]}
          onClick={() => onSelectObject?.('notebook')}
        >
          <mesh castShadow>
            <boxGeometry args={[0.28, 0.035, 0.22]} />
            <meshStandardMaterial color={TOWN_COLORS.roofBlue} roughness={0.6} />
          </mesh>
          <mesh position={[0, 0.022, 0]}>
            <boxGeometry args={[0.24, 0.01, 0.18]} />
            <meshStandardMaterial color="#FBF8EE" roughness={0.8} />
          </mesh>
        </InteractiveProp>

        <DeskLamp position={[0.74, 0.6, -0.1]} />
      </group>

      {/* Comfortable Forest-Green Office Chair & Developer Character */}
      <group position={[0.42, 0, -0.35]}>
        <mesh position={[0, 0.36, 0]} castShadow>
          <boxGeometry args={[0.46, 0.08, 0.46]} />
          <meshStandardMaterial color={TOWN_COLORS.forest} roughness={0.8} />
        </mesh>
        <DeveloperCharacter position={[0, 0.16, 0]} reducedMotion={reducedMotion} />
      </group>

      {/* Interactive Bookshelf (Learning Journey) */}
      <InteractiveProp
        position={[1.95, 0, -1.65]}
        onClick={() => onSelectObject?.('bookshelf')}
      >
        <mesh position={[0, 0.78, 0]} castShadow>
          <boxGeometry args={[0.88, 1.56, 0.38]} />
          <meshStandardMaterial color={TOWN_COLORS.wood} roughness={0.85} />
        </mesh>
        {[0.42, 0.84, 1.24].map((by, idx) => (
          <group key={idx} position={[0, by, 0.08]}>
            <mesh position={[-0.2, 0, 0]}>
              <boxGeometry args={[0.14, 0.24, 0.2]} />
              <meshStandardMaterial color={TOWN_COLORS.terracotta} roughness={0.75} />
            </mesh>
            <mesh position={[0, 0, 0]}>
              <boxGeometry args={[0.14, 0.26, 0.2]} />
              <meshStandardMaterial color={TOWN_COLORS.roofBlue} roughness={0.75} />
            </mesh>
            <mesh position={[0.2, 0, 0]}>
              <boxGeometry args={[0.14, 0.22, 0.2]} />
              <meshStandardMaterial color={TOWN_COLORS.sunshine} roughness={0.75} />
            </mesh>
          </group>
        ))}
      </InteractiveProp>

      {/* Interactive Noticeboard (Experience & Milestones) */}
      <InteractiveProp
        position={[2.52, 1.35, -0.25]}
        rotation={[0, -Math.PI / 2, 0]}
        onClick={() => onSelectObject?.('noticeboard')}
      >
        <mesh castShadow>
          <boxGeometry args={[1.05, 0.72, 0.05]} />
          <meshStandardMaterial color={TOWN_COLORS.woodLight} roughness={0.85} />
        </mesh>
        <mesh position={[-0.24, 0.1, 0.035]}>
          <boxGeometry args={[0.28, 0.2, 0.01]} />
          <meshStandardMaterial color={TOWN_COLORS.sunshine} roughness={0.7} />
        </mesh>
        <mesh position={[0.2, -0.06, 0.035]}>
          <boxGeometry args={[0.3, 0.24, 0.01]} />
          <meshStandardMaterial color="#D6EBFA" roughness={0.7} />
        </mesh>
      </InteractiveProp>

      <PottedPlant position={[-0.95, 0, -1.55]} scale={1.1} />
      <PottedPlant position={[2.1, 0, 0.9]} scale={1.2} />
    </BuildingShell>
  );
}
