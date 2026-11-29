import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import BuildingShell from './BuildingShell';
import { DeskLamp, PottedPlant } from './RoomFurniture';
import { TOWN_COLORS } from '../TownMaterials';

export default function PostOfficeRoom({
  smoothFloatRef,
  mailSent = false,
  reducedMotion = false,
}) {
  const envelopeRef = useRef();

  useFrame((state, delta) => {
    if (!envelopeRef.current) return;
    if (mailSent) {
      const targetZ = -1.35;
      const z = envelopeRef.current.position.z;
      envelopeRef.current.position.z = reducedMotion
        ? targetZ
        : z + (targetZ - z) * Math.min(1, delta * 4);
      envelopeRef.current.position.y = 0.78 + Math.sin(state.clock.elapsedTime * 3) * 0.02;
    } else {
      envelopeRef.current.position.set(-0.95, 0.78, -0.5);
    }
  });

  return (
    <BuildingShell
      position={[0.0, 0, -21.4]}
      wallColor={TOWN_COLORS.creamWall}
      interiorColor="#FDF2E9"
      floorColor="#D3B184"
      roofColor={TOWN_COLORS.terracotta}
      doorColor={TOWN_COLORS.roofBlue}
      chapterIndex={6}
      smoothFloatRef={smoothFloatRef}
      name="post-office"
    >
      {/* Wooden Post Office Service Counter on the left half */}
      <group position={[-0.85, 0, -0.55]}>
        <mesh position={[0, 0.38, 0]} castShadow receiveShadow>
          <boxGeometry args={[2.1, 0.76, 0.58]} />
          <meshStandardMaterial color={TOWN_COLORS.woodLight} roughness={0.82} />
        </mesh>
        <DeskLamp position={[0.72, 0.76, -0.05]} />
      </group>

      {/* Mail Sorting Cubbies on the left-back pier */}
      <group position={[-0.95, 1.0, -1.68]}>
        <mesh castShadow>
          <boxGeometry args={[2.0, 1.18, 0.28]} />
          <meshStandardMaterial color={TOWN_COLORS.wood} roughness={0.86} />
        </mesh>
        {[-0.6, 0, 0.6].map((cx, idx) => (
          <mesh key={idx} position={[cx, 0.16, 0.12]}>
            <boxGeometry args={[0.44, 0.28, 0.08]} />
            <meshStandardMaterial color={TOWN_COLORS.sunshine} roughness={0.75} />
          </mesh>
        ))}
      </group>

      {/* Animated Envelope */}
      <mesh ref={envelopeRef} position={[-0.95, 0.78, -0.5]} castShadow>
        <boxGeometry args={[0.34, 0.04, 0.22]} />
        <meshStandardMaterial color="#FFFFFF" roughness={0.6} />
      </mesh>

      <PottedPlant position={[-2.15, 0, 0.85]} />
    </BuildingShell>
  );
}
