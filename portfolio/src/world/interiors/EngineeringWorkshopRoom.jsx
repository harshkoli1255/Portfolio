import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import BuildingShell from './BuildingShell';
import { InteractiveProp, PottedPlant } from './RoomFurniture';
import { TOWN_COLORS } from '../TownMaterials';

export default function EngineeringWorkshopRoom({
  smoothFloatRef,
  onSelectCategory,
  categories = [],
  reducedMotion = false,
}) {
  const gearRef = useRef();

  useFrame((_, delta) => {
    if (!reducedMotion && gearRef.current) {
      gearRef.current.rotation.z += delta * 0.7;
    }
  });

  const exteriorExtras = (
    <mesh ref={gearRef} position={[0, 3.15, 2.25]} castShadow>
      <torusGeometry args={[0.34, 0.085, 8, 12]} />
      <meshStandardMaterial color={TOWN_COLORS.sunshine} roughness={0.45} metalness={0.25} />
    </mesh>
  );

  const cat0 = categories[0] || 'Frontend & Creative';
  const cat1 = categories[1] || 'Backend & Systems';
  const cat2 = categories[2] || 'AI & Architecture';

  return (
    <BuildingShell
      position={[10.0, 0, 2.0]}
      wallColor="#F2E7D3"
      interiorColor="#F7F2E6"
      floorColor="#CBB08E"
      roofColor={TOWN_COLORS.roofBlue}
      doorColor={TOWN_COLORS.terracotta}
      chapterIndex={3}
      smoothFloatRef={smoothFloatRef}
      name="engineering-workshop"
      exteriorExtras={exteriorExtras}
    >
      {/* Frontend & Creative Workbench + Dual Monitors */}
      <InteractiveProp position={[-0.65, 0, -1.05]} onClick={() => onSelectCategory?.(cat0)}>
        <mesh position={[0, 0.44, 0]} castShadow receiveShadow>
          <boxGeometry args={[1.4, 0.88, 0.7]} />
          <meshStandardMaterial color={TOWN_COLORS.woodLight} roughness={0.82} />
        </mesh>
        <mesh position={[-0.26, 1.08, -0.1]} castShadow>
          <boxGeometry args={[0.48, 0.32, 0.04]} />
          <meshStandardMaterial color={TOWN_COLORS.roofBlue} emissive="#6BBBE8" emissiveIntensity={0.45} />
        </mesh>
        <mesh position={[0.28, 1.06, -0.05]} rotation={[0, -0.2, 0]} castShadow>
          <boxGeometry args={[0.4, 0.28, 0.04]} />
          <meshStandardMaterial color={TOWN_COLORS.forest} emissive="#9CCB81" emissiveIntensity={0.35} />
        </mesh>
      </InteractiveProp>

      {/* Backend & Systems Server Rack + Database Cylinder */}
      <InteractiveProp position={[-1.95, 0, -1.45]} onClick={() => onSelectCategory?.(cat1)}>
        <mesh position={[0, 0.68, 0]} castShadow>
          <boxGeometry args={[0.66, 1.36, 0.6]} />
          <meshStandardMaterial color={TOWN_COLORS.forest} roughness={0.75} />
        </mesh>
        {[0.38, 0.68, 0.98].map((ly, idx) => (
          <mesh key={idx} position={[0.16, ly, 0.32]}>
            <sphereGeometry args={[0.045, 8, 8]} />
            <meshStandardMaterial color="#9CCB81" emissive="#9CCB81" emissiveIntensity={0.9} />
          </mesh>
        ))}
        <mesh position={[0.62, 0.36, 0.08]} castShadow>
          <cylinderGeometry args={[0.24, 0.24, 0.72, 14]} />
          <meshStandardMaterial color={TOWN_COLORS.roofBlue} roughness={0.6} />
        </mesh>
      </InteractiveProp>

      {/* AI & Architecture Processor / Circuit Wall Module */}
      <InteractiveProp
        position={[-2.52, 1.35, -0.15]}
        rotation={[0, Math.PI / 2, 0]}
        onClick={() => onSelectCategory?.(cat2)}
      >
        <mesh castShadow>
          <boxGeometry args={[0.95, 0.68, 0.06]} />
          <meshStandardMaterial color={TOWN_COLORS.ink} roughness={0.5} />
        </mesh>
        <mesh position={[0, 0, 0.04]}>
          <boxGeometry args={[0.42, 0.42, 0.03]} />
          <meshStandardMaterial color={TOWN_COLORS.sunshine} emissive="#D45A45" emissiveIntensity={0.4} />
        </mesh>
      </InteractiveProp>

      <PottedPlant position={[-2.1, 0, 0.95]} />
    </BuildingShell>
  );
}
