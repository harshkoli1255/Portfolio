import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

/**
 * Stylized 3D Developer Character
 * Tactile clay aesthetic:
 * - Coral-red hoodie with drawstring collar
 * - Stylized head with spectacles and over-ear headphones
 * - Floating slate laptop with glowing mint code screen
 * - Gentle breathing/floating idle motion and mouse reaction
 */
export default function DeveloperCharacter({ scrollProgress = 0, mousePos = { x: 0, y: 0 } }) {
  const groupRef = useRef();
  const headRef = useRef();
  const laptopRef = useRef();
  const leftArmRef = useRef();
  const rightArmRef = useRef();

  useFrame((state) => {
    const time = state.clock.getElapsedTime();

    if (groupRef.current) {
      // Gentle idle floating (sine wave bobbing)
      const baseBob = Math.sin(time * 1.8) * 0.12;
      
      // On scroll, translate character down and slightly to the right, scale smoothly
      const targetY = -0.15 + baseBob - scrollProgress * 1.8;
      const targetX = (mousePos.x * 0.3) + (scrollProgress > 0.1 ? Math.sin(scrollProgress * Math.PI) * 1.5 : 0);
      const targetZ = -scrollProgress * 2.5;

      groupRef.current.position.y = THREE.MathUtils.lerp(groupRef.current.position.y, targetY, 0.08);
      groupRef.current.position.x = THREE.MathUtils.lerp(groupRef.current.position.x, targetX, 0.08);
      groupRef.current.position.z = THREE.MathUtils.lerp(groupRef.current.position.z, targetZ, 0.08);

      // Subtle body sway & breathing scale
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        Math.sin(time * 0.9) * 0.06 + mousePos.x * 0.25 + scrollProgress * 0.5,
        0.08
      );
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        -mousePos.y * 0.15,
        0.08
      );
    }

    // Head subtle tilt towards mouse pointer
    if (headRef.current) {
      headRef.current.rotation.y = THREE.MathUtils.lerp(headRef.current.rotation.y, mousePos.x * 0.35, 0.1);
      headRef.current.rotation.x = THREE.MathUtils.lerp(headRef.current.rotation.x, -mousePos.y * 0.2, 0.1);
      headRef.current.rotation.z = Math.sin(time * 1.2) * 0.03;
    }

    // Laptop gentle float and screen flicker
    if (laptopRef.current) {
      laptopRef.current.position.y = -0.55 + Math.sin(time * 2.2) * 0.03;
    }
  });

  return (
    <group ref={groupRef} position={[0, -0.15, 0.5]}>
      
      {/* ================= HEAD & FACE ================= */}
      <group ref={headRef} position={[0, 0.72, 0]}>
        {/* Head Sphere (Warm Skin Tone) */}
        <mesh castShadow receiveShadow>
          <sphereGeometry args={[0.52, 32, 32]} />
          <meshStandardMaterial 
            color="#F4C2A1" 
            roughness={0.35} 
            metalness={0.05} 
          />
        </mesh>

        {/* Stylized Hair Cap (Dark Warm Slate) */}
        <mesh position={[0, 0.18, -0.06]} rotation={[-0.1, 0, 0]}>
          <sphereGeometry args={[0.54, 32, 32, 0, Math.PI * 2, 0, Math.PI * 0.52]} />
          <meshStandardMaterial 
            color="#221E2C" 
            roughness={0.65} 
            metalness={0.1} 
          />
        </mesh>
        
        {/* Hair Front Fringe Tufts */}
        <mesh position={[0, 0.42, 0.28]} rotation={[0.4, 0, 0]}>
          <boxGeometry args={[0.34, 0.14, 0.2]} />
          <meshStandardMaterial color="#221E2C" roughness={0.65} />
        </mesh>

        {/* Big Stylized Spectacles Frame */}
        <group position={[0, 0.04, 0.46]}>
          {/* Left Lens Frame */}
          <mesh position={[-0.19, 0, 0]}>
            <torusGeometry args={[0.13, 0.024, 16, 28]} />
            <meshStandardMaterial color="#1E1B4B" roughness={0.2} metalness={0.4} />
          </mesh>
          {/* Left Glass Sheen */}
          <mesh position={[-0.19, 0, 0.01]}>
            <circleGeometry args={[0.12, 24]} />
            <meshPhysicalMaterial 
              color="#A5F3FC" 
              transmission={0.8} 
              opacity={0.7} 
              transparent 
              roughness={0.1} 
            />
          </mesh>

          {/* Right Lens Frame */}
          <mesh position={[0.19, 0, 0]}>
            <torusGeometry args={[0.13, 0.024, 16, 28]} />
            <meshStandardMaterial color="#1E1B4B" roughness={0.2} metalness={0.4} />
          </mesh>
          {/* Right Glass Sheen */}
          <mesh position={[0.19, 0, 0.01]}>
            <circleGeometry args={[0.12, 24]} />
            <meshPhysicalMaterial 
              color="#A5F3FC" 
              transmission={0.8} 
              opacity={0.7} 
              transparent 
              roughness={0.1} 
            />
          </mesh>

          {/* Bridge */}
          <mesh position={[0, 0.02, 0]}>
            <boxGeometry args={[0.12, 0.025, 0.02]} />
            <meshStandardMaterial color="#1E1B4B" roughness={0.2} />
          </mesh>
        </group>

        {/* Rosy Cheeks */}
        <mesh position={[-0.32, -0.1, 0.35]}>
          <sphereGeometry args={[0.07, 16, 16]} />
          <meshBasicMaterial color="#FB7185" transparent opacity={0.5} />
        </mesh>
        <mesh position={[0.32, -0.1, 0.35]}>
          <sphereGeometry args={[0.07, 16, 16]} />
          <meshBasicMaterial color="#FB7185" transparent opacity={0.5} />
        </mesh>

        {/* Friendly Smile */}
        <mesh position={[0, -0.16, 0.47]} rotation={[0, 0, Math.PI]}>
          <torusGeometry args={[0.08, 0.016, 8, 16, Math.PI * 0.7]} />
          <meshStandardMaterial color="#9F1239" roughness={0.3} />
        </mesh>

        {/* ================= OVER-EAR HEADPHONES ================= */}
        {/* Headband Arc */}
        <mesh position={[0, 0.22, 0]} rotation={[0, 0, Math.PI * 0.5]}>
          <torusGeometry args={[0.54, 0.045, 16, 32, Math.PI]} />
          <meshStandardMaterial color="#4930CE" roughness={0.3} metalness={0.2} />
        </mesh>
        {/* Left Ear Cup */}
        <mesh position={[-0.53, 0.05, 0]} rotation={[0, 0, Math.PI * 0.5]}>
          <cylinderGeometry args={[0.19, 0.21, 0.15, 24]} />
          <meshStandardMaterial color="#EE4B61" roughness={0.25} metalness={0.1} />
        </mesh>
        <mesh position={[-0.56, 0.05, 0]} rotation={[0, 0, Math.PI * 0.5]}>
          <cylinderGeometry args={[0.16, 0.16, 0.06, 24]} />
          <meshStandardMaterial color="#312E81" roughness={0.4} />
        </mesh>
        {/* Right Ear Cup */}
        <mesh position={[0.53, 0.05, 0]} rotation={[0, 0, -Math.PI * 0.5]}>
          <cylinderGeometry args={[0.19, 0.21, 0.15, 24]} />
          <meshStandardMaterial color="#EE4B61" roughness={0.25} metalness={0.1} />
        </mesh>
        <mesh position={[0.56, 0.05, 0]} rotation={[0, 0, -Math.PI * 0.5]}>
          <cylinderGeometry args={[0.16, 0.16, 0.06, 24]} />
          <meshStandardMaterial color="#312E81" roughness={0.4} />
        </mesh>
      </group>

      {/* ================= TORSO & HOODIE ================= */}
      {/* Main Hoodie Body (Tactile Vibrant Coral) */}
      <mesh position={[0, -0.22, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.42, 0.58, 0.95, 24]} />
        <meshStandardMaterial 
          color="#EE4B61" 
          roughness={0.35} 
          metalness={0.05} 
        />
      </mesh>

      {/* Hoodie Collar Ring */}
      <mesh position={[0, 0.24, 0]} rotation={[Math.PI * 0.5, 0, 0]}>
        <torusGeometry args={[0.34, 0.09, 16, 24]} />
        <meshStandardMaterial color="#D9384E" roughness={0.4} />
      </mesh>

      {/* Hoodie Kangaroo Pocket */}
      <mesh position={[0, -0.32, 0.42]} rotation={[0.08, 0, 0]}>
        <boxGeometry args={[0.48, 0.24, 0.14]} />
        <meshStandardMaterial color="#D9384E" roughness={0.38} />
      </mesh>

      {/* Hoodie Drawstrings */}
      <mesh position={[-0.1, 0.05, 0.38]}>
        <cylinderGeometry args={[0.016, 0.016, 0.28, 8]} />
        <meshStandardMaterial color="#F8FAFC" roughness={0.5} />
      </mesh>
      <mesh position={[-0.1, -0.1, 0.38]}>
        <sphereGeometry args={[0.03, 12, 12]} />
        <meshStandardMaterial color="#FFAA42" roughness={0.3} />
      </mesh>
      <mesh position={[0.1, 0.05, 0.38]}>
        <cylinderGeometry args={[0.016, 0.016, 0.28, 8]} />
        <meshStandardMaterial color="#F8FAFC" roughness={0.5} />
      </mesh>
      <mesh position={[0.1, -0.1, 0.38]}>
        <sphereGeometry args={[0.03, 12, 12]} />
        <meshStandardMaterial color="#FFAA42" roughness={0.3} />
      </mesh>

      {/* ================= ARMS & HANDS ================= */}
      {/* Left Arm holding laptop */}
      <group position={[-0.48, -0.08, 0.1]} rotation={[0.5, 0.2, -0.3]}>
        <mesh castShadow>
          <capsuleGeometry args={[0.13, 0.52, 12, 16]} />
          <meshStandardMaterial color="#EE4B61" roughness={0.35} />
        </mesh>
        {/* Hand */}
        <mesh position={[0, -0.34, 0]}>
          <sphereGeometry args={[0.11, 16, 16]} />
          <meshStandardMaterial color="#F4C2A1" roughness={0.35} />
        </mesh>
      </group>

      {/* Right Arm holding laptop */}
      <group position={[0.48, -0.08, 0.1]} rotation={[0.5, -0.2, 0.3]}>
        <mesh castShadow>
          <capsuleGeometry args={[0.13, 0.52, 12, 16]} />
          <meshStandardMaterial color="#EE4B61" roughness={0.35} />
        </mesh>
        {/* Hand */}
        <mesh position={[0, -0.34, 0]}>
          <sphereGeometry args={[0.11, 16, 16]} />
          <meshStandardMaterial color="#F4C2A1" roughness={0.35} />
        </mesh>
      </group>

      {/* ================= FLOATING LAPTOP ================= */}
      <group ref={laptopRef} position={[0, -0.52, 0.55]} rotation={[-0.2, 0, 0]}>
        {/* Laptop Base (Dark Slate) */}
        <mesh castShadow position={[0, 0, 0]}>
          <boxGeometry args={[0.76, 0.035, 0.54]} />
          <meshStandardMaterial color="#1E293B" roughness={0.25} metalness={0.4} />
        </mesh>

        {/* Keyboard Trackpad */}
        <mesh position={[0, 0.02, 0.14]}>
          <boxGeometry args={[0.22, 0.005, 0.14]} />
          <meshStandardMaterial color="#334155" roughness={0.3} />
        </mesh>
        {/* Keyboard Keys Area */}
        <mesh position={[0, 0.02, -0.08]}>
          <boxGeometry args={[0.66, 0.005, 0.24]} />
          <meshStandardMaterial color="#0F172A" roughness={0.4} />
        </mesh>

        {/* Laptop Screen (Opened at 110 deg) */}
        <group position={[0, 0.02, -0.26]} rotation={[-1.25, 0, 0]}>
          {/* Screen Lid Back */}
          <mesh castShadow position={[0, 0.26, 0]}>
            <boxGeometry args={[0.76, 0.52, 0.028]} />
            <meshStandardMaterial color="#1E293B" roughness={0.25} metalness={0.4} />
          </mesh>
          {/* Logo on back of screen */}
          <mesh position={[0, 0.26, -0.016]}>
            <circleGeometry args={[0.06, 24]} />
            <meshBasicMaterial color="#71DC93" />
          </mesh>

          {/* Glowing Code Screen Front */}
          <mesh position={[0, 0.26, 0.016]}>
            <planeGeometry args={[0.7, 0.46]} />
            <meshStandardMaterial 
              color="#090D16" 
              emissive="#059669" 
              emissiveIntensity={0.3} 
              roughness={0.2} 
            />
          </mesh>

          {/* Simulated Code Lines */}
          <mesh position={[-0.1, 0.36, 0.02]}>
            <planeGeometry args={[0.42, 0.022]} />
            <meshBasicMaterial color="#71DC93" />
          </mesh>
          <mesh position={[-0.05, 0.31, 0.02]}>
            <planeGeometry args={[0.32, 0.02]} />
            <meshBasicMaterial color="#FFAA42" />
          </mesh>
          <mesh position={[-0.14, 0.26, 0.02]}>
            <planeGeometry args={[0.24, 0.018]} />
            <meshBasicMaterial color="#60A5FA" />
          </mesh>
          <mesh position={[-0.02, 0.21, 0.02]}>
            <planeGeometry args={[0.48, 0.02]} />
            <meshBasicMaterial color="#F472B6" />
          </mesh>
          <mesh position={[-0.08, 0.16, 0.02]}>
            <planeGeometry args={[0.36, 0.018]} />
            <meshBasicMaterial color="#A78BFA" />
          </mesh>
        </group>
      </group>

    </group>
  );
}
