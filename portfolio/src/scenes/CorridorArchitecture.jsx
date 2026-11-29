import React, { Suspense } from 'react';
import { Text } from '@react-three/drei';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { CHAPTERS } from '../experience/ChapterRegistry';

const pillarGeo = new RoundedBoxGeometry(0.28, 3.4, 0.28, 3, 0.06);
const lintelGeo = new RoundedBoxGeometry(4.4, 0.28, 0.32, 3, 0.06);

const ARCH_Z = [-5, -15, -25, -35, -45, -55];
const ARCH_COLORS = ['#FF7A2F', '#38BDF8', '#91C943', '#FBBF24', '#A855F7', '#FB7185'];

const STUDIO_ORBS = [
  { pos: [-2.6, 2.4, -2.5], color: '#38BDF8', r: 0.14 },
  { pos: [2.7, 2.6, -8.5], color: '#A855F7', r: 0.18 },
  { pos: [-2.5, 1.9, -14.2], color: '#91C943', r: 0.15 },
  { pos: [2.6, 2.5, -22.0], color: '#FF7A2F', r: 0.16 },
  { pos: [-2.7, 2.3, -32.0], color: '#FBBF24', r: 0.17 },
  { pos: [2.5, 2.1, -44.0], color: '#34D399', r: 0.15 },
];

export default function CorridorArchitecture({ activeChapter = 0 }) {
  return (
    <group position={[0, -0.35, 0]}>
      {/* Dark glowing studio runway connecting all 7 chapters */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.004, -30]} receiveShadow>
        <planeGeometry args={[5.2, 72]} />
        <meshStandardMaterial color="#151D33" roughness={0.85} transparent opacity={0.45} />
      </mesh>

      {/* Left & Right glowing guide rails */}
      <mesh position={[-2.35, 0.02, -30]}>
        <boxGeometry args={[0.06, 0.02, 70]} />
        <meshBasicMaterial color="#FF7A2F" transparent opacity={0.75} />
      </mesh>
      <mesh position={[2.35, 0.02, -30]}>
        <boxGeometry args={[0.06, 0.02, 70]} />
        <meshBasicMaterial color="#38BDF8" transparent opacity={0.75} />
      </mesh>

      {/* Colorful Ambient Studio Orbs along the corridor */}
      {STUDIO_ORBS.map((orb, i) => (
        <mesh key={i} position={orb.pos}>
          <sphereGeometry args={[orb.r, 18, 18]} />
          <meshStandardMaterial
            color={orb.color}
            emissive={orb.color}
            emissiveIntensity={0.65}
            roughness={0.3}
          />
        </mesh>
      ))}

      {/* Passing Architectural Portals & Cinematic 3D Chapter Signage */}
      {ARCH_Z.map((z, idx) => {
        const ch = CHAPTERS[idx + 1];
        return (
          <group key={z} position={[0, 0, z]}>
            <mesh geometry={pillarGeo} position={[-2.1, 1.7, 0]} castShadow>
              <meshStandardMaterial color={ARCH_COLORS[idx]} roughness={0.4} />
            </mesh>
            <mesh geometry={pillarGeo} position={[2.1, 1.7, 0]} castShadow>
              <meshStandardMaterial color={ARCH_COLORS[idx]} roughness={0.4} />
            </mesh>
            <mesh geometry={lintelGeo} position={[0, 3.35, 0]} castShadow>
              <meshStandardMaterial color="#1E293B" roughness={0.45} />
            </mesh>
            {ch && idx === activeChapter && activeChapter > 0 && (
              <Suspense fallback={null}>
                <Text
                  position={[0, 2.75, 0.2]}
                  fontSize={0.2}
                  color="#F8FAFC"
                  anchorX="center"
                  anchorY="middle"
                  letterSpacing={0.08}
                >
                  {ch.codeLabel}
                </Text>
              </Suspense>
            )}
          </group>
        );
      })}
    </group>
  );
}
