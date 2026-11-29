import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';

const plinthGeo = new RoundedBoxGeometry(0.68, 0.75, 0.68, 4, 0.06);
const screenGeo = new RoundedBoxGeometry(0.76, 0.52, 0.045, 3, 0.02);

export default function ProjectGallery({ chapterFloatRef, reducedMotion = false }) {
  const groupRef = useRef();
  const floatRef = useRef();

  useFrame((state) => {
    if (groupRef.current && chapterFloatRef) {
      const f = chapterFloatRef.current || 0;
      const assemble = reducedMotion ? 1 : THREE.MathUtils.smoothstep(f, 1.15, 1.95);
      groupRef.current.position.y = -0.35 - (1 - assemble) * 0.45;
      groupRef.current.scale.setScalar(0.85 + assemble * 0.15);
    }
    if (reducedMotion || !floatRef.current) return;
    const t = state.clock.getElapsedTime();
    floatRef.current.position.y = 1.08 + Math.sin(t * 1.4) * 0.04;
    floatRef.current.rotation.y = Math.sin(t * 0.5) * 0.06;
  });

  return (
    <group ref={groupRef} position={[0.35, -0.35, -0.2]}>
      {/* Gallery Floor Disc */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.01, 0]} receiveShadow>
        <circleGeometry args={[2.1, 48]} />
        <meshStandardMaterial color="#DDD4F5" roughness={0.92} />
      </mesh>

      {/* Three Modular Exhibition Pedestals */}
      <group position={[-0.95, 0, 0.25]}>
        <mesh geometry={plinthGeo} position={[0, 0.375, 0]} castShadow receiveShadow>
          <meshStandardMaterial color="#FFFCF6" roughness={0.5} />
        </mesh>
        <mesh position={[0, 0.98, 0]} rotation={[0.25, 0.4, 0]} castShadow>
          <octahedronGeometry args={[0.22, 0]} />
          <meshStandardMaterial color="#FF8800" roughness={0.35} />
        </mesh>
      </group>

      <group position={[0, 0, -0.2]}>
        <mesh geometry={plinthGeo} position={[0, 0.44, 0]} scale={[1.15, 1.18, 1.15]} castShadow receiveShadow>
          <meshStandardMaterial color="#253D80" roughness={0.45} />
        </mesh>
        <group ref={floatRef} position={[0, 1.08, 0]}>
          <mesh geometry={screenGeo} castShadow>
            <meshStandardMaterial color="#27271F" roughness={0.35} />
          </mesh>
          <mesh position={[0, 0, 0.026]}>
            <planeGeometry args={[0.68, 0.44]} />
            <meshBasicMaterial color="#9BC9E1" />
          </mesh>
        </group>
      </group>

      <group position={[0.95, 0, 0.3]}>
        <mesh geometry={plinthGeo} position={[0, 0.32, 0]} scale={[0.9, 0.85, 0.9]} castShadow receiveShadow>
          <meshStandardMaterial color="#FFFCF6" roughness={0.5} />
        </mesh>
        <mesh position={[0, 0.85, 0]} castShadow>
          <torusKnotGeometry args={[0.16, 0.055, 64, 12]} />
          <meshStandardMaterial color="#91C943" roughness={0.35} />
        </mesh>
      </group>
    </group>
  );
}
