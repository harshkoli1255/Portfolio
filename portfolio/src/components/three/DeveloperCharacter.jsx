import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

/**
 * Authentic 3D Minecraft Voxel Developer Character
 * - Blocky Steve-proportioned cuboids (Head 8x8x8, Body 8x12x4, Arms 4x12x4, Legs 4x12x4)
 * - Stylized developer skin:
 *   - Dark pixel hair & over-ear headphones
 *   - Spectacles with glass sheen
 *   - Coral red hoodie with pixelated front pouch
 *   - Holding a glowing Voxel Laptop with green terminal code
 *   - Dynamic breathing, arm sway, and mouse tracking
 */
export default function VoxelDeveloper({ scrollProgress = 0, mousePos = { x: 0, y: 0 } }) {
  const groupRef = useRef();
  const headRef = useRef();
  const leftArmRef = useRef();
  const rightArmRef = useRef();
  const laptopRef = useRef();

  useFrame((state) => {
    const t = state.clock.getElapsedTime();

    if (groupRef.current) {
      // Idle breathing float
      const bob = Math.sin(t * 2.0) * 0.08;
      
      const targetY = -0.2 + bob - scrollProgress * 1.6;
      const targetX = (mousePos.x * 0.3) + (scrollProgress > 0.05 ? Math.sin(scrollProgress * Math.PI) * 1.6 : 0);
      const targetZ = -scrollProgress * 2.5;

      groupRef.current.position.y = THREE.MathUtils.lerp(groupRef.current.position.y, targetY, 0.08);
      groupRef.current.position.x = THREE.MathUtils.lerp(groupRef.current.position.x, targetX, 0.08);
      groupRef.current.position.z = THREE.MathUtils.lerp(groupRef.current.position.z, targetZ, 0.08);

      // Body rotation
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        Math.sin(t * 0.8) * 0.05 + mousePos.x * 0.25 + scrollProgress * 0.4,
        0.08
      );
    }

    // Head tracking mouse
    if (headRef.current) {
      headRef.current.rotation.y = THREE.MathUtils.lerp(headRef.current.rotation.y, mousePos.x * 0.4, 0.1);
      headRef.current.rotation.x = THREE.MathUtils.lerp(headRef.current.rotation.x, -mousePos.y * 0.25, 0.1);
    }

    // Right arm holding laptop / waving
    if (rightArmRef.current) {
      rightArmRef.current.rotation.x = THREE.MathUtils.lerp(
        rightArmRef.current.rotation.x,
        0.5 + Math.sin(t * 2.0) * 0.04,
        0.1
      );
    }

    // Left arm holding laptop
    if (leftArmRef.current) {
      leftArmRef.current.rotation.x = THREE.MathUtils.lerp(
        leftArmRef.current.rotation.x,
        0.5 - Math.sin(t * 2.0) * 0.04,
        0.1
      );
    }

    // Laptop gentle float
    if (laptopRef.current) {
      laptopRef.current.position.y = -0.48 + Math.sin(t * 2.5) * 0.02;
    }
  });

  return (
    <group ref={groupRef} position={[0, -0.2, 0.6]}>
      
      {/* ================= HEAD (8x8x8 cuboid) ================= */}
      <group ref={headRef} position={[0, 0.95, 0]}>
        {/* Base Head Block (Warm Skin Tone) */}
        <mesh castShadow receiveShadow>
          <boxGeometry args={[0.75, 0.75, 0.75]} />
          <meshStandardMaterial color="#E8AF88" roughness={0.7} />
        </mesh>

        {/* Hair Cap (Dark Voxel Slate) */}
        <mesh position={[0, 0.12, -0.06]}>
          <boxGeometry args={[0.78, 0.58, 0.68]} />
          <meshStandardMaterial color="#2B1E16" roughness={0.8} />
        </mesh>
        {/* Front Hair Tufts */}
        <mesh position={[0, 0.35, 0.22]}>
          <boxGeometry args={[0.78, 0.16, 0.34]} />
          <meshStandardMaterial color="#2B1E16" roughness={0.8} />
        </mesh>

        {/* Minecraft Eyes (Pixelated whites & dark pupils) */}
        <mesh position={[-0.18, 0.02, 0.38]}>
          <boxGeometry args={[0.14, 0.08, 0.02]} />
          <meshBasicMaterial color="#FFFFFF" />
        </mesh>
        <mesh position={[-0.15, 0.02, 0.39]}>
          <boxGeometry args={[0.07, 0.08, 0.02]} />
          <meshBasicMaterial color="#1E3A8A" />
        </mesh>

        <mesh position={[0.18, 0.02, 0.38]}>
          <boxGeometry args={[0.14, 0.08, 0.02]} />
          <meshBasicMaterial color="#FFFFFF" />
        </mesh>
        <mesh position={[0.21, 0.02, 0.39]}>
          <boxGeometry args={[0.07, 0.08, 0.02]} />
          <meshBasicMaterial color="#1E3A8A" />
        </mesh>

        {/* Minecraft Spectacles (Blocky Frame) */}
        <mesh position={[-0.18, 0.02, 0.40]}>
          <boxGeometry args={[0.22, 0.16, 0.04]} />
          <meshStandardMaterial color="#1E1B4B" roughness={0.3} />
        </mesh>
        <mesh position={[0.18, 0.02, 0.40]}>
          <boxGeometry args={[0.22, 0.16, 0.04]} />
          <meshStandardMaterial color="#1E1B4B" roughness={0.3} />
        </mesh>
        {/* Spectacles Bridge */}
        <mesh position={[0, 0.02, 0.40]}>
          <boxGeometry args={[0.15, 0.04, 0.03]} />
          <meshStandardMaterial color="#1E1B4B" roughness={0.3} />
        </mesh>

        {/* Friendly Voxel Smile */}
        <mesh position={[0, -0.18, 0.38]}>
          <boxGeometry args={[0.22, 0.05, 0.02]} />
          <meshStandardMaterial color="#991B1B" roughness={0.5} />
        </mesh>

        {/* Headphones (Blocky Over-Ear) */}
        {/* Headband */}
        <mesh position={[0, 0.42, 0]}>
          <boxGeometry args={[0.84, 0.08, 0.22]} />
          <meshStandardMaterial color="#4930CE" roughness={0.4} />
        </mesh>
        {/* Left Ear Cup */}
        <mesh position={[-0.42, 0.05, 0]}>
          <boxGeometry args={[0.12, 0.32, 0.28]} />
          <meshStandardMaterial color="#EE4B61" roughness={0.3} />
        </mesh>
        <mesh position={[-0.45, 0.05, 0]}>
          <boxGeometry args={[0.06, 0.22, 0.18]} />
          <meshStandardMaterial color="#312E81" roughness={0.4} />
        </mesh>
        {/* Right Ear Cup */}
        <mesh position={[0.42, 0.05, 0]}>
          <boxGeometry args={[0.12, 0.32, 0.28]} />
          <meshStandardMaterial color="#EE4B61" roughness={0.3} />
        </mesh>
        <mesh position={[0.45, 0.05, 0]}>
          <boxGeometry args={[0.06, 0.22, 0.18]} />
          <meshStandardMaterial color="#312E81" roughness={0.4} />
        </mesh>
      </group>

      {/* ================= TORSO (8x12x4 cuboid) ================= */}
      <mesh position={[0, 0.18, 0]} castShadow receiveShadow>
        <boxGeometry args={[0.75, 0.85, 0.42]} />
        <meshStandardMaterial color="#D9384E" roughness={0.65} />
      </mesh>
      {/* Front Hoodie Pouch */}
      <mesh position={[0, 0.02, 0.23]}>
        <boxGeometry args={[0.54, 0.32, 0.08]} />
        <meshStandardMaterial color="#B91C1C" roughness={0.65} />
      </mesh>
      {/* Emerald / Creeper chest badge */}
      <mesh position={[0, 0.34, 0.22]}>
        <boxGeometry args={[0.14, 0.14, 0.04]} />
        <meshStandardMaterial color="#10B981" roughness={0.3} emissive="#059669" emissiveIntensity={0.4} />
      </mesh>

      {/* ================= LEFT ARM ================= */}
      <group ref={leftArmRef} position={[-0.56, 0.52, 0]}>
        <mesh position={[0, -0.38, 0]} castShadow>
          <boxGeometry args={[0.34, 0.82, 0.34]} />
          <meshStandardMaterial color="#D9384E" roughness={0.65} />
        </mesh>
        {/* Hand */}
        <mesh position={[0, -0.84, 0]}>
          <boxGeometry args={[0.32, 0.14, 0.32]} />
          <meshStandardMaterial color="#E8AF88" roughness={0.7} />
        </mesh>
      </group>

      {/* ================= RIGHT ARM ================= */}
      <group ref={rightArmRef} position={[0.56, 0.52, 0]}>
        <mesh position={[0, -0.38, 0]} castShadow>
          <boxGeometry args={[0.34, 0.82, 0.34]} />
          <meshStandardMaterial color="#D9384E" roughness={0.65} />
        </mesh>
        {/* Hand */}
        <mesh position={[0, -0.84, 0]}>
          <boxGeometry args={[0.32, 0.14, 0.32]} />
          <meshStandardMaterial color="#E8AF88" roughness={0.7} />
        </mesh>
      </group>

      {/* ================= LEGS ================= */}
      {/* Left Leg */}
      <mesh position={[-0.19, -0.68, 0]} castShadow>
        <boxGeometry args={[0.35, 0.85, 0.40]} />
        <meshStandardMaterial color="#1E293B" roughness={0.8} />
      </mesh>
      {/* Right Leg */}
      <mesh position={[0.19, -0.68, 0]} castShadow>
        <boxGeometry args={[0.35, 0.85, 0.40]} />
        <meshStandardMaterial color="#1E293B" roughness={0.8} />
      </mesh>
      {/* Shoes / Boots */}
      <mesh position={[-0.19, -1.06, 0.04]}>
        <boxGeometry args={[0.37, 0.14, 0.46]} />
        <meshStandardMaterial color="#0F172A" roughness={0.7} />
      </mesh>
      <mesh position={[0.19, -1.06, 0.04]}>
        <boxGeometry args={[0.37, 0.14, 0.46]} />
        <meshStandardMaterial color="#0F172A" roughness={0.7} />
      </mesh>

      {/* ================= FLOATING VOXEL LAPTOP ================= */}
      <group ref={laptopRef} position={[0, -0.46, 0.52]} rotation={[-0.15, 0, 0]}>
        {/* Base */}
        <mesh castShadow>
          <boxGeometry args={[0.74, 0.04, 0.50]} />
          <meshStandardMaterial color="#1E293B" roughness={0.4} metalness={0.3} />
        </mesh>
        {/* Trackpad */}
        <mesh position={[0, 0.025, 0.12]}>
          <boxGeometry args={[0.22, 0.01, 0.14]} />
          <meshStandardMaterial color="#334155" roughness={0.3} />
        </mesh>
        {/* Keyboard Pixels */}
        <mesh position={[0, 0.025, -0.08]}>
          <boxGeometry args={[0.64, 0.01, 0.22]} />
          <meshStandardMaterial color="#0F172A" roughness={0.6} />
        </mesh>

        {/* Screen (Angled) */}
        <group position={[0, 0.02, -0.24]} rotation={[-1.25, 0, 0]}>
          {/* Lid */}
          <mesh castShadow position={[0, 0.25, 0]}>
            <boxGeometry args={[0.74, 0.50, 0.03]} />
            <meshStandardMaterial color="#1E293B" roughness={0.4} metalness={0.3} />
          </mesh>
          {/* Glowing Green Terminal Screen */}
          <mesh position={[0, 0.25, 0.02]}>
            <planeGeometry args={[0.68, 0.44]} />
            <meshStandardMaterial 
              color="#022C22" 
              emissive="#10B981" 
              emissiveIntensity={0.4} 
              roughness={0.2} 
            />
          </mesh>
          {/* Code lines */}
          <mesh position={[-0.1, 0.35, 0.025]}>
            <planeGeometry args={[0.42, 0.025]} />
            <meshBasicMaterial color="#34D399" />
          </mesh>
          <mesh position={[-0.05, 0.29, 0.025]}>
            <planeGeometry args={[0.32, 0.02]} />
            <meshBasicMaterial color="#FBBF24" />
          </mesh>
          <mesh position={[-0.14, 0.23, 0.025]}>
            <planeGeometry args={[0.24, 0.02]} />
            <meshBasicMaterial color="#60A5FA" />
          </mesh>
          <mesh position={[0, 0.17, 0.025]}>
            <planeGeometry args={[0.48, 0.02]} />
            <meshBasicMaterial color="#A78BFA" />
          </mesh>
        </group>
      </group>

    </group>
  );
}
