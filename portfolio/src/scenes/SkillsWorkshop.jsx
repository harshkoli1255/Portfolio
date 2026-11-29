import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';

const benchGeo = new RoundedBoxGeometry(2.1, 0.1, 1.05, 4, 0.04);
const serverGeo = new RoundedBoxGeometry(0.46, 0.72, 0.42, 4, 0.05);
const keycapGeo = new RoundedBoxGeometry(0.28, 0.14, 0.28, 3, 0.04);

export default function SkillsWorkshop({ chapterFloatRef, reducedMotion = false }) {
  const groupRef = useRef();
  const pulseRef = useRef();

  useFrame((state) => {
    if (groupRef.current && chapterFloatRef) {
      const f = chapterFloatRef.current || 0;
      const assemble = reducedMotion ? 1 : THREE.MathUtils.smoothstep(f, 2.15, 2.95);
      groupRef.current.position.y = -0.35 - (1 - assemble) * 0.4;
      groupRef.current.rotation.y = (1 - assemble) * -0.18;
    }
    if (reducedMotion || !pulseRef.current) return;
    const t = state.clock.getElapsedTime();
    pulseRef.current.position.y = 1.08 + Math.sin(t * 2) * 0.03;
  });

  return (
    <group ref={groupRef} position={[-0.4, -0.35, 0]}>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.01, 0]} receiveShadow>
        <circleGeometry args={[2.0, 48]} />
        <meshStandardMaterial color="#CDE0F0" roughness={0.92} />
      </mesh>

      {/* Workbench */}
      <mesh geometry={benchGeo} position={[0, 0.72, 0]} castShadow receiveShadow>
        <meshStandardMaterial color="#FFFCF6" roughness={0.5} />
      </mesh>
      {[
        [-0.88, 0.35, -0.38],
        [0.88, 0.35, -0.38],
        [-0.88, 0.35, 0.38],
        [0.88, 0.35, 0.38],
      ].map(([x, y, z], i) => (
        <mesh key={i} position={[x, y, z]} castShadow>
          <cylinderGeometry args={[0.04, 0.03, 0.7, 14]} />
          <meshStandardMaterial color="#253D80" roughness={0.45} />
        </mesh>
      ))}

      {/* Stylized Server Stack */}
      <group position={[-0.58, 1.13, -0.1]}>
        <mesh geometry={serverGeo} castShadow>
          <meshStandardMaterial color="#253D80" roughness={0.45} />
        </mesh>
        {[0.18, 0, -0.18].map((y, idx) => (
          <mesh key={idx} position={[0, y, 0.22]}>
            <boxGeometry args={[0.3, 0.04, 0.015]} />
            <meshBasicMaterial color={idx === 0 ? '#91C943' : idx === 1 ? '#F9D65C' : '#9BC9E1'} />
          </mesh>
        ))}
      </group>

      {/* Giant Tactile Keycaps */}
      <group position={[0.1, 0.84, 0.14]}>
        <mesh geometry={keycapGeo} position={[-0.18, 0, 0]} castShadow>
          <meshStandardMaterial color="#FF8800" roughness={0.4} />
        </mesh>
        <mesh geometry={keycapGeo} position={[0.16, 0, 0]} castShadow>
          <meshStandardMaterial color="#F9D65C" roughness={0.4} />
        </mesh>
      </group>

      {/* Database Cylinders */}
      <group ref={pulseRef} position={[0.65, 1.08, -0.08]}>
        {[0, 0.16, 0.32].map((y, idx) => (
          <mesh key={idx} position={[0, y - 0.18, 0]} castShadow>
            <cylinderGeometry args={[0.2, 0.2, 0.11, 24]} />
            <meshStandardMaterial color={idx === 1 ? '#91C943' : '#27271F'} roughness={0.4} />
          </mesh>
        ))}
      </group>
    </group>
  );
}
