import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

/**
 * Playful 3D Floating Sculptures
 * - Rounded capsule (Pastel Yellow)
 * - Torus knot (Electric Purple)
 * - Stylized 3D Code Brackets { } and Chevrons < >
 * - Planet with orbital ring (Mint Green)
 * - Dodecahedron crystal (Pastel Rose)
 */
export default function FloatingSculptures({ scrollProgress = 0, mousePos = { x: 0, y: 0 } }) {
  const capsuleRef = useRef();
  const torusKnotRef = useRef();
  const planetRef = useRef();
  const ringRef = useRef();
  const crystalRef = useRef();
  const bracketLeftRef = useRef();
  const bracketRightRef = useRef();
  const chevronRef = useRef();

  useFrame((state) => {
    const t = state.clock.getElapsedTime();

    // 1. Rounded Capsule (Top Left)
    if (capsuleRef.current) {
      capsuleRef.current.rotation.x = t * 0.4;
      capsuleRef.current.rotation.y = t * 0.6;
      capsuleRef.current.position.y = 2.8 + Math.sin(t * 1.6) * 0.2 - scrollProgress * 2.0;
      capsuleRef.current.position.x = -5.2 + Math.cos(t * 0.9) * 0.15 - scrollProgress * 1.5;
    }

    // 2. Torus Knot (Top Right)
    if (torusKnotRef.current) {
      torusKnotRef.current.rotation.x = t * 0.5;
      torusKnotRef.current.rotation.z = t * 0.3;
      torusKnotRef.current.position.y = 2.6 + Math.cos(t * 1.4) * 0.22 - scrollProgress * 1.8;
      torusKnotRef.current.position.x = 5.3 + Math.sin(t * 1.1) * 0.15 + scrollProgress * 1.2;
    }

    // 3. Planet with Ring (Bottom Left)
    if (planetRef.current) {
      planetRef.current.rotation.y = t * 0.8;
      planetRef.current.position.y = -2.6 + Math.sin(t * 1.3) * 0.18 + scrollProgress * 1.5;
      planetRef.current.position.x = -5.0 + Math.sin(t * 0.7) * 0.2 - scrollProgress * 2.0;
    }
    if (ringRef.current) {
      ringRef.current.rotation.z = t * 0.25;
      ringRef.current.rotation.x = Math.PI * 0.35 + Math.sin(t * 0.5) * 0.08;
    }

    // 4. Crystal / Dodecahedron (Bottom Right)
    if (crystalRef.current) {
      crystalRef.current.rotation.y = t * 0.45;
      crystalRef.current.rotation.x = t * 0.35;
      crystalRef.current.position.y = -2.5 + Math.cos(t * 1.5) * 0.2 + scrollProgress * 1.2;
      crystalRef.current.position.x = 5.2 + Math.cos(t * 0.8) * 0.15 + scrollProgress * 2.0;
    }

    // 5. Stylized Code Chevron < (Mid Left)
    if (chevronRef.current) {
      chevronRef.current.rotation.z = Math.sin(t * 1.2) * 0.15;
      chevronRef.current.rotation.y = Math.cos(t * 0.9) * 0.2;
      chevronRef.current.position.y = 0.2 + Math.sin(t * 1.8) * 0.15;
      chevronRef.current.position.x = -5.8 - scrollProgress * 2.5;
    }

    // 6. Code Brackets { }
    if (bracketLeftRef.current) {
      bracketLeftRef.current.rotation.y = Math.sin(t * 1.1) * 0.2;
      bracketLeftRef.current.position.y = -0.4 + Math.sin(t * 1.4) * 0.12;
      bracketLeftRef.current.position.x = -2.8 - scrollProgress * 3.0;
    }
    if (bracketRightRef.current) {
      bracketRightRef.current.rotation.y = -Math.sin(t * 1.1) * 0.2;
      bracketRightRef.current.position.y = -0.4 + Math.sin(t * 1.4) * 0.12;
      bracketRightRef.current.position.x = 2.8 + scrollProgress * 3.0;
    }
  });

  return (
    <group position={[0, 0, 0]}>
      {/* 1. Yellow Tactile Capsule */}
      <mesh ref={capsuleRef} position={[-5.2, 2.8, -1]} castShadow>
        <capsuleGeometry args={[0.32, 0.7, 16, 24]} />
        <meshStandardMaterial 
          color="#FFD166" 
          roughness={0.25} 
          metalness={0.05} 
        />
      </mesh>

      {/* 2. Electric Purple Torus Knot */}
      <mesh ref={torusKnotRef} position={[5.3, 2.6, -1]} castShadow>
        <torusKnotGeometry args={[0.38, 0.12, 64, 16]} />
        <meshStandardMaterial 
          color="#4930CE" 
          roughness={0.2} 
          metalness={0.15} 
        />
      </mesh>

      {/* 3. Mint Planet with Orbital Ring */}
      <group ref={planetRef} position={[-5.0, -2.6, -0.5]}>
        <mesh castShadow>
          <sphereGeometry args={[0.42, 24, 24]} />
          <meshStandardMaterial color="#71DC93" roughness={0.28} />
        </mesh>
        <mesh ref={ringRef}>
          <ringGeometry args={[0.56, 0.74, 32]} />
          <meshStandardMaterial 
            color="#A7F3D0" 
            side={THREE.DoubleSide} 
            transparent 
            opacity={0.85} 
          />
        </mesh>
      </group>

      {/* 4. Pastel Rose Dodecahedron */}
      <mesh ref={crystalRef} position={[5.2, -2.5, -0.5]} castShadow>
        <dodecahedronGeometry args={[0.42, 0]} />
        <meshStandardMaterial 
          color="#FB7185" 
          roughness={0.2} 
          metalness={0.1} 
        />
      </mesh>

      {/* 5. Coral Chevron < */}
      <group ref={chevronRef} position={[-5.8, 0.2, 0]}>
        <mesh position={[0, 0.18, 0]} rotation={[0, 0, 0.75]}>
          <boxGeometry args={[0.08, 0.45, 0.08]} />
          <meshStandardMaterial color="#EE4B61" roughness={0.3} />
        </mesh>
        <mesh position={[0, -0.18, 0]} rotation={[0, 0, -0.75]}>
          <boxGeometry args={[0.08, 0.45, 0.08]} />
          <meshStandardMaterial color="#EE4B61" roughness={0.3} />
        </mesh>
      </group>

      {/* 6. Cyan Left Bracket { */}
      <group ref={bracketLeftRef} position={[-2.8, -0.4, 0.2]}>
        <mesh position={[0, 0.22, 0]} rotation={[0, 0, 0.2]}>
          <boxGeometry args={[0.06, 0.36, 0.06]} />
          <meshStandardMaterial color="#0EA5E9" roughness={0.3} />
        </mesh>
        <mesh position={[-0.06, 0, 0]}>
          <boxGeometry args={[0.12, 0.06, 0.06]} />
          <meshStandardMaterial color="#0EA5E9" roughness={0.3} />
        </mesh>
        <mesh position={[0, -0.22, 0]} rotation={[0, 0, -0.2]}>
          <boxGeometry args={[0.06, 0.36, 0.06]} />
          <meshStandardMaterial color="#0EA5E9" roughness={0.3} />
        </mesh>
      </group>

      {/* 7. Lavender Right Bracket } */}
      <group ref={bracketRightRef} position={[2.8, -0.4, 0.2]}>
        <mesh position={[0, 0.22, 0]} rotation={[0, 0, -0.2]}>
          <boxGeometry args={[0.06, 0.36, 0.06]} />
          <meshStandardMaterial color="#B5A0E8" roughness={0.3} />
        </mesh>
        <mesh position={[0.06, 0, 0]}>
          <boxGeometry args={[0.12, 0.06, 0.06]} />
          <meshStandardMaterial color="#B5A0E8" roughness={0.3} />
        </mesh>
        <mesh position={[0, -0.22, 0]} rotation={[0, 0, 0.2]}>
          <boxGeometry args={[0.06, 0.36, 0.06]} />
          <meshStandardMaterial color="#B5A0E8" roughness={0.3} />
        </mesh>
      </group>

      {/* Tiny floating playful beads */}
      <mesh position={[-3.6, 2.1, -1.5]}>
        <sphereGeometry args={[0.12, 16, 16]} />
        <meshStandardMaterial color="#F43F5E" roughness={0.2} />
      </mesh>
      <mesh position={[3.8, 1.9, -1.5]}>
        <sphereGeometry args={[0.14, 16, 16]} />
        <meshStandardMaterial color="#10B981" roughness={0.2} />
      </mesh>
      <mesh position={[-2.2, -2.8, -1.2]}>
        <sphereGeometry args={[0.1, 16, 16]} />
        <meshStandardMaterial color="#8B5CF6" roughness={0.2} />
      </mesh>
      <mesh position={[2.4, -2.7, -1.2]}>
        <sphereGeometry args={[0.12, 16, 16]} />
        <meshStandardMaterial color="#F59E0B" roughness={0.2} />
      </mesh>
    </group>
  );
}
