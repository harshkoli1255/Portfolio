import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';

const chairGeo = new RoundedBoxGeometry(0.92, 0.24, 0.88, 5, 0.1);
const backGeo = new RoundedBoxGeometry(0.92, 0.86, 0.24, 5, 0.1);
const tableGeo = new RoundedBoxGeometry(0.68, 0.06, 0.68, 4, 0.03);
const shelfGeo = new RoundedBoxGeometry(1.15, 0.06, 0.34, 3, 0.02);

export default function AboutCorner({ reducedMotion = false }) {
  const steamRef = useRef();

  useFrame((state) => {
    if (reducedMotion || !steamRef.current) return;
    const t = state.clock.getElapsedTime();
    steamRef.current.position.y = 0.72 + Math.sin(t * 1.6) * 0.04;
    steamRef.current.rotation.y = t * 0.4;
  });

  return (
    <group position={[-0.6, -0.35, 0]}>
      {/* Warm Peach Reading Rug */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.01, 0]} receiveShadow>
        <circleGeometry args={[1.85, 48]} />
        <meshStandardMaterial color="#F3CBB4" roughness={0.94} />
      </mesh>

      {/* Cozy Armchair */}
      <group position={[-0.45, 0, -0.15]} rotation={[0, 0.35, 0]}>
        <mesh geometry={chairGeo} position={[0, 0.36, 0]} castShadow receiveShadow>
          <meshStandardMaterial color="#FF8800" roughness={0.72} />
        </mesh>
        <mesh geometry={backGeo} position={[0, 0.76, -0.34]} rotation={[-0.12, 0, 0]} castShadow>
          <meshStandardMaterial color="#FF8800" roughness={0.72} />
        </mesh>
        {/* Armrests */}
        <mesh position={[-0.44, 0.56, 0]} castShadow>
          <capsuleGeometry args={[0.1, 0.52, 8, 14]} />
          <meshStandardMaterial color="#E06E00" roughness={0.72} />
        </mesh>
        <mesh position={[0.44, 0.56, 0]} castShadow>
          <capsuleGeometry args={[0.1, 0.52, 8, 14]} />
          <meshStandardMaterial color="#E06E00" roughness={0.72} />
        </mesh>
        {[
          [-0.34, 0.14, -0.3],
          [0.34, 0.14, -0.3],
          [-0.34, 0.14, 0.3],
          [0.34, 0.14, 0.3],
        ].map(([x, y, z], i) => (
          <mesh key={i} position={[x, y, z]} castShadow>
            <cylinderGeometry args={[0.04, 0.03, 0.28, 12]} />
            <meshStandardMaterial color="#27271F" roughness={0.5} />
          </mesh>
        ))}
      </group>

      {/* Side Table with Notebook & Coffee */}
      <group position={[0.62, 0, 0.22]}>
        <mesh geometry={tableGeo} position={[0, 0.52, 0]} castShadow receiveShadow>
          <meshStandardMaterial color="#DFC5A4" roughness={0.55} />
        </mesh>
        <mesh position={[0, 0.26, 0]} castShadow>
          <cylinderGeometry args={[0.045, 0.06, 0.52, 16]} />
          <meshStandardMaterial color="#27271F" roughness={0.45} />
        </mesh>
        <mesh position={[0, 0.03, 0]} castShadow>
          <cylinderGeometry args={[0.24, 0.26, 0.05, 24]} />
          <meshStandardMaterial color="#27271F" roughness={0.45} />
        </mesh>

        {/* Notebook */}
        <mesh position={[-0.1, 0.565, 0.05]} rotation={[0, 0.2, 0]} castShadow>
          <boxGeometry args={[0.26, 0.03, 0.32]} />
          <meshStandardMaterial color="#253D80" roughness={0.6} />
        </mesh>

        {/* Coffee Cup */}
        <mesh position={[0.16, 0.61, -0.08]} castShadow>
          <cylinderGeometry args={[0.055, 0.048, 0.11, 18]} />
          <meshStandardMaterial color="#FCF8F2" roughness={0.35} />
        </mesh>
        <mesh ref={steamRef} position={[0.16, 0.72, -0.08]}>
          <sphereGeometry args={[0.028, 12, 12]} />
          <meshStandardMaterial color="#FCF8F2" transparent opacity={0.45} />
        </mesh>
      </group>

      {/* Small Reading Bookshelf */}
      <group position={[0.75, 1.35, -0.85]} rotation={[0, -0.2, 0]}>
        <mesh geometry={shelfGeo} castShadow>
          <meshStandardMaterial color="#DFC5A4" roughness={0.55} />
        </mesh>
        <mesh position={[-0.32, 0.19, 0]} castShadow>
          <boxGeometry args={[0.09, 0.32, 0.22]} />
          <meshStandardMaterial color="#253D80" roughness={0.6} />
        </mesh>
        <mesh position={[-0.2, 0.17, 0]} castShadow>
          <boxGeometry args={[0.08, 0.28, 0.22]} />
          <meshStandardMaterial color="#91C943" roughness={0.6} />
        </mesh>
        <mesh position={[0.28, 0.12, 0]} castShadow>
          <cylinderGeometry args={[0.09, 0.075, 0.18, 16]} />
          <meshStandardMaterial color="#F9D65C" roughness={0.5} />
        </mesh>
        <mesh position={[0.28, 0.25, 0]} castShadow>
          <sphereGeometry args={[0.12, 14, 14]} />
          <meshStandardMaterial color="#91C943" roughness={0.55} />
        </mesh>
      </group>
    </group>
  );
}
