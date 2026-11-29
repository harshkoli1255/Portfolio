import React from 'react';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';

const deskGeo = new RoundedBoxGeometry(1.75, 0.08, 0.95, 4, 0.035);

export default function DeveloperLibrary() {
  return (
    <group position={[-0.35, -0.35, 0]}>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.01, 0]} receiveShadow>
        <circleGeometry args={[1.85, 48]} />
        <meshStandardMaterial color="#EFE0AE" roughness={0.92} />
      </mesh>

      {/* Writing Desk */}
      <mesh geometry={deskGeo} position={[0, 0.74, 0]} castShadow receiveShadow>
        <meshStandardMaterial color="#DFC5A4" roughness={0.55} />
      </mesh>
      {[
        [-0.72, 0.36, -0.34],
        [0.72, 0.36, -0.34],
        [-0.72, 0.36, 0.34],
        [0.72, 0.36, 0.34],
      ].map(([x, y, z], i) => (
        <mesh key={i} position={[x, y, z]} castShadow>
          <cylinderGeometry args={[0.04, 0.03, 0.72, 14]} />
          <meshStandardMaterial color="#27271F" roughness={0.45} />
        </mesh>
      ))}

      {/* Open Notebook */}
      <group position={[-0.08, 0.79, 0.08]} rotation={[0, 0.1, 0]}>
        <mesh position={[-0.14, 0, 0]} rotation={[0, 0, 0.05]} castShadow>
          <boxGeometry args={[0.26, 0.025, 0.34]} />
          <meshStandardMaterial color="#FFFCF6" roughness={0.7} />
        </mesh>
        <mesh position={[0.14, 0, 0]} rotation={[0, 0, -0.05]} castShadow>
          <boxGeometry args={[0.26, 0.025, 0.34]} />
          <meshStandardMaterial color="#FFFCF6" roughness={0.7} />
        </mesh>
      </group>

      {/* Stacked Books */}
      <group position={[-0.56, 0.78, -0.12]}>
        <mesh position={[0, 0.04, 0]} castShadow>
          <boxGeometry args={[0.32, 0.08, 0.24]} />
          <meshStandardMaterial color="#253D80" roughness={0.6} />
        </mesh>
        <mesh position={[0.02, 0.11, 0]} rotation={[0, 0.12, 0]} castShadow>
          <boxGeometry args={[0.28, 0.06, 0.22]} />
          <meshStandardMaterial color="#FF8800" roughness={0.6} />
        </mesh>
        <mesh position={[-0.01, 0.17, 0]} rotation={[0, -0.08, 0]} castShadow>
          <boxGeometry args={[0.26, 0.06, 0.2]} />
          <meshStandardMaterial color="#91C943" roughness={0.6} />
        </mesh>
      </group>

      {/* Warm Reading Lamp */}
      <group position={[0.56, 0.78, -0.18]}>
        <mesh position={[0, 0.02, 0]} castShadow>
          <cylinderGeometry args={[0.1, 0.11, 0.04, 18]} />
          <meshStandardMaterial color="#27271F" roughness={0.4} />
        </mesh>
        <mesh position={[0, 0.24, 0]} castShadow>
          <cylinderGeometry args={[0.018, 0.018, 0.42, 12]} />
          <meshStandardMaterial color="#27271F" roughness={0.4} />
        </mesh>
        <mesh position={[0, 0.44, 0]} castShadow>
          <coneGeometry args={[0.15, 0.18, 22]} />
          <meshStandardMaterial color="#FF8800" roughness={0.4} />
        </mesh>
      </group>
    </group>
  );
}
