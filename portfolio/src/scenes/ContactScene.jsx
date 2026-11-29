import React from 'react';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';

const windowFrameGeo = new RoundedBoxGeometry(1.5, 1.55, 0.08, 4, 0.03);
const sillGeo = new RoundedBoxGeometry(1.7, 0.08, 0.36, 3, 0.02);

export default function ContactScene() {
  return (
    <group position={[0.45, -0.35, 0]}>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.01, 0]} receiveShadow>
        <circleGeometry args={[1.9, 48]} />
        <meshStandardMaterial color="#EAC7A4" roughness={0.92} />
      </mesh>

      {/* Warm Sunset Window */}
      <group position={[0, 1.48, -0.85]}>
        <mesh geometry={windowFrameGeo} castShadow>
          <meshStandardMaterial color="#27271F" roughness={0.5} />
        </mesh>
        <mesh position={[0, 0, 0.045]}>
          <planeGeometry args={[1.34, 1.38]} />
          <meshBasicMaterial color="#FFB97A" />
        </mesh>
        {/* Window panes */}
        <mesh position={[0, 0, 0.055]}>
          <boxGeometry args={[0.04, 1.4, 0.02]} />
          <meshStandardMaterial color="#27271F" roughness={0.5} />
        </mesh>
        <mesh position={[0, 0, 0.055]}>
          <boxGeometry args={[1.36, 0.04, 0.02]} />
          <meshStandardMaterial color="#27271F" roughness={0.5} />
        </mesh>
        <mesh geometry={sillGeo} position={[0, -0.78, 0.14]} castShadow>
          <meshStandardMaterial color="#DFC5A4" roughness={0.55} />
        </mesh>
      </group>

      {/* Glowing Evening Table Lamp */}
      <group position={[-0.45, 0.72, 0.15]}>
        <mesh position={[0, 0.06, 0]} castShadow>
          <cylinderGeometry args={[0.12, 0.14, 0.12, 20]} />
          <meshStandardMaterial color="#253D80" roughness={0.4} />
        </mesh>
        <mesh position={[0, 0.3, 0]} castShadow>
          <cylinderGeometry args={[0.16, 0.22, 0.28, 24]} />
          <meshStandardMaterial color="#F9D65C" emissive="#FF9E3D" emissiveIntensity={0.45} roughness={0.45} />
        </mesh>
        <pointLight position={[0, 0.28, 0.12]} color="#FFBE73" intensity={2.6} distance={5.5} decay={2} />
      </group>

      {/* Stylized Envelope / Post Box */}
      <group position={[0.45, 0.85, 0.2]} rotation={[0, -0.25, 0]}>
        <mesh castShadow>
          <boxGeometry args={[0.52, 0.34, 0.08]} />
          <meshStandardMaterial color="#FFFCF6" roughness={0.45} />
        </mesh>
        <mesh position={[0, 0.04, 0.045]} rotation={[0, 0, Math.PI]}>
          <coneGeometry args={[0.26, 0.18, 3]} />
          <meshStandardMaterial color="#FF8800" roughness={0.45} />
        </mesh>
      </group>
    </group>
  );
}
