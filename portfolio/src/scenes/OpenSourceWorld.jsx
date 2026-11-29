import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';

const nodeGeo = new RoundedBoxGeometry(0.42, 0.42, 0.42, 4, 0.08);

export default function OpenSourceWorld({ chapterFloatRef, reducedMotion = false }) {
  const orbitRef = useRef();

  useFrame((state) => {
    if (!orbitRef.current) return;
    if (chapterFloatRef) {
      const f = chapterFloatRef.current || 0;
      const expand = reducedMotion ? 1 : THREE.MathUtils.smoothstep(f, 3.15, 3.95);
      orbitRef.current.scale.setScalar(0.55 + expand * 0.45);
    }
    if (reducedMotion) return;
    const t = state.clock.getElapsedTime();
    orbitRef.current.rotation.y = Math.sin(t * 0.45) * 0.16;
  });

  return (
    <group position={[0.35, -0.35, 0]}>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.01, 0]} receiveShadow>
        <circleGeometry args={[2.0, 48]} />
        <meshStandardMaterial color="#CAE3CA" roughness={0.92} />
      </mesh>

      <group ref={orbitRef} position={[0, 0.85, 0]}>
        {/* Central Hub Node */}
        <mesh geometry={nodeGeo} castShadow>
          <meshStandardMaterial color="#253D80" roughness={0.4} />
        </mesh>

        {/* Connected Repository Nodes & Bridges */}
        {[
          { pos: [-0.95, 0.22, 0.25], color: '#FF8800', rot: [0, 0, -0.22] },
          { pos: [0.95, 0.18, -0.2], color: '#91C943', rot: [0, 0, 0.18] },
          { pos: [0.1, 0.45, -0.9], color: '#F9D65C', rot: [0.4, 0, 0] },
        ].map((node, idx) => (
          <group key={idx}>
            <mesh position={node.pos} castShadow>
              <sphereGeometry args={[0.2, 24, 24]} />
              <meshStandardMaterial color={node.color} roughness={0.4} />
            </mesh>
            <mesh
              position={[node.pos[0] * 0.5, node.pos[1] * 0.5, node.pos[2] * 0.5]}
              rotation={[Math.PI / 2, ...node.rot.slice(1)]}
              castShadow
            >
              <cylinderGeometry args={[0.025, 0.025, 0.92, 12]} />
              <meshStandardMaterial color="#27271F" roughness={0.5} />
            </mesh>
          </group>
        ))}
      </group>
    </group>
  );
}
