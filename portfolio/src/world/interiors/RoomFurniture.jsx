import React, { useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { TOWN_COLORS } from '../TownMaterials';

export function InteractiveProp({ onClick, children, position = [0, 0, 0], rotation = [0, 0, 0] }) {
  const [hovered, setHovered] = useState(false);
  const ref = useRef();

  useFrame((_, delta) => {
    if (!ref.current) return;
    const target = hovered ? 1.07 : 1;
    const s = ref.current.scale.x;
    ref.current.scale.setScalar(s + (target - s) * Math.min(1, delta * 12));
  });

  return (
    <group
      ref={ref}
      position={position}
      rotation={rotation}
      onPointerOver={(e) => {
        e.stopPropagation();
        setHovered(true);
        document.body.style.cursor = 'pointer';
      }}
      onPointerOut={() => {
        setHovered(false);
        document.body.style.cursor = 'auto';
      }}
      onClick={(e) => {
        e.stopPropagation();
        onClick?.();
      }}
    >
      {children}
    </group>
  );
}

export function PottedPlant({ position = [0, 0, 0], scale = 1 }) {
  return (
    <group position={position} scale={scale}>
      <mesh position={[0, 0.12, 0]} castShadow>
        <cylinderGeometry args={[0.11, 0.08, 0.24, 10]} />
        <meshStandardMaterial color={TOWN_COLORS.terracotta} roughness={0.85} />
      </mesh>
      <mesh position={[0, 0.34, 0]} castShadow>
        <dodecahedronGeometry args={[0.18, 1]} />
        <meshStandardMaterial color={TOWN_COLORS.forest} roughness={0.84} />
      </mesh>
    </group>
  );
}

export function DeskLamp({ position = [0, 0, 0] }) {
  return (
    <group position={position}>
      <mesh position={[0, 0.03, 0]}>
        <cylinderGeometry args={[0.08, 0.09, 0.04, 10]} />
        <meshStandardMaterial color={TOWN_COLORS.forest} roughness={0.6} />
      </mesh>
      <mesh position={[0, 0.18, 0]}>
        <cylinderGeometry args={[0.02, 0.02, 0.3, 8]} />
        <meshStandardMaterial color={TOWN_COLORS.forest} roughness={0.6} />
      </mesh>
      <mesh position={[0.05, 0.32, 0]} rotation={[0, 0, -0.35]}>
        <coneGeometry args={[0.1, 0.14, 12]} />
        <meshStandardMaterial color={TOWN_COLORS.sunshine} emissive="#FFCF70" emissiveIntensity={0.65} />
      </mesh>
    </group>
  );
}

export function DeveloperCharacter({ position = [0, 0, 0], reducedMotion = false }) {
  const headRef = useRef();
  useFrame((state) => {
    if (reducedMotion || !headRef.current) return;
    headRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 1.1) * 0.12;
  });

  return (
    <group position={position}>
      {/* Torso */}
      <mesh position={[0, 0.42, 0]} castShadow>
        <capsuleGeometry args={[0.13, 0.22, 6, 10]} />
        <meshStandardMaterial color={TOWN_COLORS.roofBlue} roughness={0.78} />
      </mesh>
      {/* Head */}
      <mesh ref={headRef} position={[0, 0.72, 0]} castShadow>
        <sphereGeometry args={[0.14, 14, 12]} />
        <meshStandardMaterial color="#F2C8A8" roughness={0.75} />
      </mesh>
      {/* Hair cap */}
      <mesh position={[0, 0.78, -0.02]}>
        <sphereGeometry args={[0.145, 12, 10, 0, Math.PI * 2, 0, Math.PI * 0.55]} />
        <meshStandardMaterial color={TOWN_COLORS.ink} roughness={0.85} />
      </mesh>
    </group>
  );
}
