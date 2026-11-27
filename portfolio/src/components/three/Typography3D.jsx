import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Text3D, Center } from '@react-three/drei';
import * as THREE from 'three';

const ROW1 = [
  { char: 'C', color: '#00F0FF', rot: -0.04, depth: 0.36, size: 0.95, xOffset: -4.3 }, // Diamond
  { char: 'R', color: '#EF4444', rot: 0.04, depth: 0.32, size: 0.92, xOffset: -3.1 },  // Redstone
  { char: 'E', color: '#10B981', rot: -0.03, depth: 0.34, size: 0.94, xOffset: -1.9 }, // Emerald
  { char: 'A', color: '#F59E0B', rot: 0.04, depth: 0.38, size: 0.96, xOffset: -0.7 },  // Gold
  { char: 'T', color: '#3B82F6', rot: -0.04, depth: 0.32, size: 0.93, xOffset: 0.6 },  // Lapis
  { char: 'I', color: '#A855F7', rot: 0.03, depth: 0.35, size: 0.95, xOffset: 1.7 },  // Amethyst
  { char: 'V', color: '#F97316', rot: -0.05, depth: 0.33, size: 0.94, xOffset: 2.5 },  // Copper
  { char: 'E', color: '#06B6D4', rot: 0.04, depth: 0.34, size: 0.92, xOffset: 3.7 },  // Prismarine
];

const ROW2 = [
  { char: 'D', color: '#DC2626', rot: 0.04, depth: 0.38, size: 0.96, xOffset: -4.8 }, // Redstone
  { char: 'E', color: '#7C3AED', rot: -0.04, depth: 0.32, size: 0.92, xOffset: -3.6 }, // Obsidian
  { char: 'V', color: '#EAB308', rot: 0.03, depth: 0.35, size: 0.93, xOffset: -2.4 }, // Gold
  { char: 'E', color: '#059669', rot: -0.05, depth: 0.34, size: 0.94, xOffset: -1.2 }, // Emerald
  { char: 'L', color: '#2563EB', rot: 0.04, depth: 0.32, size: 0.92, xOffset: 0.0 },  // Lapis
  { char: 'O', color: '#FBBF24', rot: -0.03, depth: 0.38, size: 0.95, xOffset: 1.2 }, // Glowstone
  { char: 'P', color: '#C084FC', rot: 0.05, depth: 0.34, size: 0.94, xOffset: 2.4 },  // Amethyst
  { char: 'E', color: '#22D3EE', rot: -0.04, depth: 0.32, size: 0.92, xOffset: 3.6 }, // Diamond
  { char: 'R', color: '#F43F5E', rot: 0.05, depth: 0.36, size: 0.95, xOffset: 4.8 },  // Redstone
];

function LetterItem({ letter, index, row, scrollProgress, mousePos }) {
  const meshRef = useRef();

  useFrame((state) => {
    if (!meshRef.current) return;
    const time = state.clock.getElapsedTime();

    // Subtle individual breathing wiggle
    const wave = Math.sin(time * 1.5 + index * 0.4) * 0.05;
    const baseRotZ = letter.rot + Math.cos(time * 1.2 + index) * 0.02;

    // Dispersal physics on scroll
    // Letters on the left move further left & rotate outwards
    // Letters on the right move further right & rotate outwards
    const direction = letter.xOffset < 0 ? -1 : 1;
    const disperseDistance = Math.abs(letter.xOffset) * 1.8 + 1.5;
    
    // As scrollProgress increases, letters blast outward and rotate away
    const scrollDispX = direction * disperseDistance * scrollProgress * 1.6;
    const scrollDispY = (row === 1 ? 1 : -1) * scrollProgress * 2.2;
    const scrollDispZ = -scrollProgress * 4.0;
    const scrollRotZ = baseRotZ + direction * scrollProgress * 1.2;
    const scrollRotX = (row === 1 ? -1 : 1) * scrollProgress * 0.8;
    const scale = Math.max(0.1, 1 - scrollProgress * 0.85);

    // Mouse parallax contribution
    const mouseShiftX = mousePos.x * 0.15;
    const mouseShiftY = -mousePos.y * 0.1;

    meshRef.current.position.x = THREE.MathUtils.lerp(
      meshRef.current.position.x,
      letter.xOffset + scrollDispX + mouseShiftX,
      0.08
    );
    meshRef.current.position.y = THREE.MathUtils.lerp(
      meshRef.current.position.y,
      (row === 1 ? 1.7 : -1.8) + wave + scrollDispY + mouseShiftY,
      0.08
    );
    meshRef.current.position.z = THREE.MathUtils.lerp(
      meshRef.current.position.z,
      scrollDispZ,
      0.08
    );

    meshRef.current.rotation.z = THREE.MathUtils.lerp(meshRef.current.rotation.z, scrollRotZ, 0.08);
    meshRef.current.rotation.x = THREE.MathUtils.lerp(meshRef.current.rotation.x, scrollRotX, 0.08);
    meshRef.current.scale.setScalar(THREE.MathUtils.lerp(meshRef.current.scale.x, scale, 0.08));
  });

  return (
    <group ref={meshRef} position={[letter.xOffset, row === 1 ? 1.7 : -1.8, 0]}>
      <Center>
        <Text3D
          font="/fonts/bold.json"
          size={letter.size}
          height={letter.depth}
          curveSegments={16}
          bevelEnabled
          bevelThickness={0.035}
          bevelSize={0.025}
          bevelOffset={0}
          bevelSegments={5}
          castShadow
          receiveShadow
        >
          {letter.char}
          <meshStandardMaterial
            color={letter.color}
            roughness={0.25}
            metalness={0.05}
          />
        </Text3D>
      </Center>
    </group>
  );
}

export default function Typography3D({ scrollProgress = 0, mousePos = { x: 0, y: 0 } }) {
  return (
    <group position={[0, 0, -0.4]}>
      {/* Row 1: CREATIVE */}
      <group>
        {ROW1.map((item, idx) => (
          <LetterItem
            key={`r1-${item.char}-${idx}`}
            letter={item}
            index={idx}
            row={1}
            scrollProgress={scrollProgress}
            mousePos={mousePos}
          />
        ))}
      </group>

      {/* Row 2: DEVELOPER */}
      <group>
        {ROW2.map((item, idx) => (
          <LetterItem
            key={`r2-${item.char}-${idx}`}
            letter={item}
            index={idx}
            row={2}
            scrollProgress={scrollProgress}
            mousePos={mousePos}
          />
        ))}
      </group>
    </group>
  );
}
