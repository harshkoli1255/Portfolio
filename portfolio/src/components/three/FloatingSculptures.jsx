import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

/**
 * Procedural Minecraft Voxel Block Component
 * Renders authentic cubic blocks with pixelated stepped details
 */
function VoxelGrassBlock({ position, scale = 1, rotationSpeed = 0.5 }) {
  const meshRef = useRef();

  useFrame((state) => {
    if (meshRef.current) {
      const t = state.clock.getElapsedTime();
      meshRef.current.rotation.x = t * rotationSpeed * 0.4;
      meshRef.current.rotation.y = t * rotationSpeed;
    }
  });

  return (
    <group ref={meshRef} position={position} scale={scale}>
      {/* Dirt Base Cube */}
      <mesh castShadow receiveShadow>
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial color="#866043" roughness={0.9} />
      </mesh>
      {/* Grass Top Layer */}
      <mesh position={[0, 0.49, 0]}>
        <boxGeometry args={[1.02, 0.08, 1.02]} />
        <meshStandardMaterial color="#5B8E32" roughness={0.8} />
      </mesh>
      {/* Stepped Grass Side Drops */}
      <mesh position={[0, 0.38, 0.51]}>
        <boxGeometry args={[0.7, 0.18, 0.02]} />
        <meshStandardMaterial color="#5B8E32" roughness={0.8} />
      </mesh>
      <mesh position={[0, 0.38, -0.51]}>
        <boxGeometry args={[0.7, 0.18, 0.02]} />
        <meshStandardMaterial color="#5B8E32" roughness={0.8} />
      </mesh>
      <mesh position={[0.51, 0.38, 0]}>
        <boxGeometry args={[0.02, 0.18, 0.7]} />
        <meshStandardMaterial color="#5B8E32" roughness={0.8} />
      </mesh>
      <mesh position={[-0.51, 0.38, 0]}>
        <boxGeometry args={[0.02, 0.18, 0.7]} />
        <meshStandardMaterial color="#5B8E32" roughness={0.8} />
      </mesh>
    </group>
  );
}

function VoxelDiamondOreBlock({ position, scale = 1, rotationSpeed = 0.4 }) {
  const meshRef = useRef();

  useFrame((state) => {
    if (meshRef.current) {
      const t = state.clock.getElapsedTime();
      meshRef.current.rotation.y = t * rotationSpeed;
      meshRef.current.rotation.z = Math.sin(t * 0.8) * 0.1;
    }
  });

  return (
    <group ref={meshRef} position={position} scale={scale}>
      {/* Stone Base */}
      <mesh castShadow receiveShadow>
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial color="#737373" roughness={0.9} />
      </mesh>
      {/* Diamond Gem Insets */}
      <mesh position={[0.18, 0.18, 0.51]}>
        <boxGeometry args={[0.22, 0.22, 0.03]} />
        <meshStandardMaterial color="#00F0FF" emissive="#00F0FF" emissiveIntensity={0.6} roughness={0.2} />
      </mesh>
      <mesh position={[-0.2, -0.15, 0.51]}>
        <boxGeometry args={[0.18, 0.18, 0.03]} />
        <meshStandardMaterial color="#00F0FF" emissive="#00F0FF" emissiveIntensity={0.6} roughness={0.2} />
      </mesh>
      <mesh position={[0.51, 0.15, -0.18]}>
        <boxGeometry args={[0.03, 0.22, 0.22]} />
        <meshStandardMaterial color="#00F0FF" emissive="#00F0FF" emissiveIntensity={0.6} roughness={0.2} />
      </mesh>
      <mesh position={[-0.51, -0.1, 0.1]}>
        <boxGeometry args={[0.03, 0.2, 0.2]} />
        <meshStandardMaterial color="#00F0FF" emissive="#00F0FF" emissiveIntensity={0.6} roughness={0.2} />
      </mesh>
      <mesh position={[0.12, 0.51, -0.12]}>
        <boxGeometry args={[0.22, 0.03, 0.22]} />
        <meshStandardMaterial color="#00F0FF" emissive="#00F0FF" emissiveIntensity={0.6} roughness={0.2} />
      </mesh>
    </group>
  );
}

function VoxelRedstoneOreBlock({ position, scale = 1, rotationSpeed = 0.45 }) {
  const meshRef = useRef();
  const lightRef = useRef();

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (meshRef.current) {
      meshRef.current.rotation.x = t * rotationSpeed * 0.5;
      meshRef.current.rotation.y = t * rotationSpeed;
    }
    if (lightRef.current) {
      lightRef.current.intensity = 1.0 + Math.sin(t * 6.0) * 0.4;
    }
  });

  return (
    <group ref={meshRef} position={position} scale={scale}>
      {/* Dark Stone Base */}
      <mesh castShadow receiveShadow>
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial color="#525252" roughness={0.9} />
      </mesh>
      {/* Glowing Redstone Insets */}
      <mesh position={[0.15, -0.12, 0.51]}>
        <boxGeometry args={[0.25, 0.25, 0.03]} />
        <meshStandardMaterial color="#EF4444" emissive="#DC2626" emissiveIntensity={0.8} />
      </mesh>
      <mesh position={[-0.18, 0.18, 0.51]}>
        <boxGeometry args={[0.2, 0.2, 0.03]} />
        <meshStandardMaterial color="#EF4444" emissive="#DC2626" emissiveIntensity={0.8} />
      </mesh>
      <mesh position={[0.51, -0.1, 0.15]}>
        <boxGeometry args={[0.03, 0.25, 0.25]} />
        <meshStandardMaterial color="#EF4444" emissive="#DC2626" emissiveIntensity={0.8} />
      </mesh>
      <pointLight ref={lightRef} color="#EF4444" distance={3.5} intensity={1.2} />
    </group>
  );
}

function VoxelCraftingTable({ position, scale = 1, rotationSpeed = 0.35 }) {
  const meshRef = useRef();

  useFrame((state) => {
    if (meshRef.current) {
      const t = state.clock.getElapsedTime();
      meshRef.current.rotation.y = t * rotationSpeed;
    }
  });

  return (
    <group ref={meshRef} position={position} scale={scale}>
      {/* Oak Plank Base */}
      <mesh castShadow receiveShadow>
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial color="#A1744B" roughness={0.8} />
      </mesh>
      {/* Dark Border Frame */}
      <mesh position={[0, 0.49, 0]}>
        <boxGeometry args={[0.96, 0.04, 0.96]} />
        <meshStandardMaterial color="#6E4A28" roughness={0.85} />
      </mesh>
      {/* Grid pattern on top (3x3 craft grid) */}
      <mesh position={[0, 0.51, 0]}>
        <boxGeometry args={[0.78, 0.02, 0.78]} />
        <meshStandardMaterial color="#B88A58" roughness={0.7} />
      </mesh>
      {/* Front Tool Insets (Saw & Hammer silhouette) */}
      <mesh position={[0, 0, 0.51]}>
        <boxGeometry args={[0.5, 0.4, 0.02]} />
        <meshStandardMaterial color="#4A341E" roughness={0.9} />
      </mesh>
    </group>
  );
}

function VoxelBookshelf({ position, scale = 1, rotationSpeed = 0.3 }) {
  const meshRef = useRef();

  useFrame((state) => {
    if (meshRef.current) {
      const t = state.clock.getElapsedTime();
      meshRef.current.rotation.y = t * rotationSpeed;
    }
  });

  return (
    <group ref={meshRef} position={position} scale={scale}>
      {/* Wood Frame */}
      <mesh castShadow receiveShadow>
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial color="#A1744B" roughness={0.8} />
      </mesh>
      {/* Front Shelf Recess */}
      <mesh position={[0, 0, 0.48]}>
        <boxGeometry args={[0.86, 0.86, 0.08]} />
        <meshStandardMaterial color="#3E2723" roughness={0.9} />
      </mesh>
      {/* Top Row of Books (Red, Blue, Green, Gold) */}
      <mesh position={[-0.28, 0.22, 0.5]}>
        <boxGeometry args={[0.18, 0.32, 0.08]} />
        <meshStandardMaterial color="#DC2626" roughness={0.6} />
      </mesh>
      <mesh position={[-0.08, 0.22, 0.5]}>
        <boxGeometry args={[0.16, 0.30, 0.08]} />
        <meshStandardMaterial color="#2563EB" roughness={0.6} />
      </mesh>
      <mesh position={[0.12, 0.22, 0.5]}>
        <boxGeometry args={[0.18, 0.32, 0.08]} />
        <meshStandardMaterial color="#059669" roughness={0.6} />
      </mesh>
      <mesh position={[0.30, 0.22, 0.5]}>
        <boxGeometry args={[0.14, 0.28, 0.08]} />
        <meshStandardMaterial color="#D97706" roughness={0.6} />
      </mesh>
      {/* Bottom Row of Books */}
      <mesh position={[-0.24, -0.22, 0.5]}>
        <boxGeometry args={[0.22, 0.32, 0.08]} />
        <meshStandardMaterial color="#7C3AED" roughness={0.6} />
      </mesh>
      <mesh position={[0.02, -0.22, 0.5]}>
        <boxGeometry args={[0.22, 0.30, 0.08]} />
        <meshStandardMaterial color="#E11D48" roughness={0.6} />
      </mesh>
      <mesh position={[0.26, -0.22, 0.5]}>
        <boxGeometry args={[0.20, 0.32, 0.08]} />
        <meshStandardMaterial color="#0891B2" roughness={0.6} />
      </mesh>
    </group>
  );
}

function FloatingXPOrb({ position, speed = 1.5, offset = 0 }) {
  const meshRef = useRef();

  useFrame((state) => {
    if (meshRef.current) {
      const t = state.clock.getElapsedTime();
      meshRef.current.position.y = position[1] + Math.sin(t * speed + offset) * 0.25;
      meshRef.current.rotation.x = t * 2.0;
      meshRef.current.rotation.y = t * 2.5;
    }
  });

  return (
    <group ref={meshRef} position={position}>
      {/* Small glowing diamond prism */}
      <mesh>
        <octahedronGeometry args={[0.14, 0]} />
        <meshStandardMaterial 
          color="#A3E635" 
          emissive="#84CC16" 
          emissiveIntensity={0.9} 
          roughness={0.2} 
        />
      </mesh>
      <mesh scale={0.7}>
        <octahedronGeometry args={[0.14, 0]} />
        <meshBasicMaterial color="#FEF08A" />
      </mesh>
    </group>
  );
}

export default function FloatingSculptures({ scrollProgress = 0, mousePos = { x: 0, y: 0 } }) {
  return (
    <group position={[0, 0, 0]}>
      {/* 1. Grass Block (Top Left) */}
      <VoxelGrassBlock
        position={[-5.3 - scrollProgress * 1.5, 2.7 - scrollProgress * 1.8, -0.8]}
        scale={0.8}
        rotationSpeed={0.5}
      />

      {/* 2. Diamond Ore Block (Top Right) */}
      <VoxelDiamondOreBlock
        position={[5.4 + scrollProgress * 1.2, 2.5 - scrollProgress * 1.6, -0.8]}
        scale={0.85}
        rotationSpeed={0.4}
      />

      {/* 3. Redstone Ore Block with dynamic light (Bottom Left) */}
      <VoxelRedstoneOreBlock
        position={[-5.2 - scrollProgress * 2.0, -2.5 + scrollProgress * 1.5, -0.5]}
        scale={0.8}
        rotationSpeed={0.45}
      />

      {/* 4. Crafting Table (Bottom Right) */}
      <VoxelCraftingTable
        position={[5.3 + scrollProgress * 2.0, -2.4 + scrollProgress * 1.4, -0.5]}
        scale={0.82}
        rotationSpeed={0.35}
      />

      {/* 5. Bookshelf Block (Mid Left) */}
      <VoxelBookshelf
        position={[-5.8 - scrollProgress * 2.5, 0.1, 0.2]}
        scale={0.75}
        rotationSpeed={0.3}
      />

      {/* 6. Floating Minecraft XP Orbs */}
      <FloatingXPOrb position={[-3.8, 1.8, -1.2]} speed={2.0} offset={0} />
      <FloatingXPOrb position={[3.9, 1.6, -1.2]} speed={1.8} offset={1.5} />
      <FloatingXPOrb position={[-2.4, -2.7, -1.0]} speed={2.2} offset={2.8} />
      <FloatingXPOrb position={[2.6, -2.6, -1.0]} speed={1.9} offset={4.1} />
      <FloatingXPOrb position={[4.6, 0.2, -0.6]} speed={2.4} offset={5.2} />
    </group>
  );
}
