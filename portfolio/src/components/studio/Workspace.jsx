import React, { useMemo, useEffect } from 'react';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import {
  createCodeScreenTexture,
  createTelemetryScreenTexture,
  createPosterTexture,
} from './StudioTextures';

const deskTopGeo = new RoundedBoxGeometry(2.8, 0.1, 1.32, 4, 0.045);
const monitorBezelGeo = new RoundedBoxGeometry(0.96, 0.62, 0.045, 3, 0.02);
const chairSeatGeo = new RoundedBoxGeometry(0.68, 0.12, 0.62, 4, 0.05);
const chairBackGeo = new RoundedBoxGeometry(0.62, 0.72, 0.11, 4, 0.05);
const keyboardGeo = new RoundedBoxGeometry(0.56, 0.032, 0.21, 3, 0.012);
const shelfGeo = new RoundedBoxGeometry(1.5, 0.06, 0.34, 3, 0.02);
const boardGeo = new RoundedBoxGeometry(1.42, 0.96, 0.05, 3, 0.02);

export default function Workspace({ lampLightRef }) {
  const textures = useMemo(() => {
    return {
      codeScreen: createCodeScreenTexture(),
      telemetryScreen: createTelemetryScreenTexture(),
      posterA: createPosterTexture(0),
      posterB: createPosterTexture(1),
    };
  }, []);

  useEffect(() => {
    return () => {
      textures.codeScreen.dispose();
      textures.telemetryScreen.dispose();
      textures.posterA.dispose();
      textures.posterB.dispose();
    };
  }, [textures]);

  return (
    <group>
      {/* Transparent shadow-receiving studio floor */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
        <planeGeometry args={[40, 40]} />
        <shadowMaterial transparent opacity={0.14} />
      </mesh>

      {/* Dark Twilight Woven Studio Rug */}
      <group position={[0, 0.008, 0.35]}>
        <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
          <circleGeometry args={[2.35, 48]} />
          <meshStandardMaterial color="#1E1B2E" roughness={0.95} />
        </mesh>
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.002, 0]}>
          <ringGeometry args={[1.95, 2.12, 48]} />
          <meshStandardMaterial color="#FF7A2F" roughness={0.85} />
        </mesh>
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.003, 0]}>
          <ringGeometry args={[1.55, 1.68, 48]} />
          <meshStandardMaterial color="#38BDF8" roughness={0.85} />
        </mesh>
      </group>

      {/* Subtle dark twilight acoustic panel behind desk */}
      <mesh position={[0, 1.95, -1.65]} receiveShadow>
        <boxGeometry args={[4.8, 2.8, 0.08]} />
        <meshStandardMaterial color="#1A1728" roughness={0.9} transparent opacity={0.72} />
      </mesh>

      {/* Warm Walnut Desk */}
      <group position={[0, 0, 0]}>
        <mesh geometry={deskTopGeo} position={[0, 0.86, 0]} castShadow receiveShadow>
          <meshStandardMaterial color="#7C5238" roughness={0.55} />
        </mesh>
        {[
          [-1.22, 0.42, -0.5],
          [1.22, 0.42, -0.5],
          [-1.22, 0.42, 0.5],
          [1.22, 0.42, 0.5],
        ].map(([x, y, z], idx) => (
          <mesh key={idx} position={[x, y, z]} castShadow>
            <cylinderGeometry args={[0.045, 0.032, 0.84, 16]} />
            <meshStandardMaterial color="#27271F" roughness={0.45} metalness={0.2} />
          </mesh>
        ))}

        {/* Desk Mat */}
        <mesh position={[0, 0.914, 0.14]} receiveShadow>
          <boxGeometry args={[1.18, 0.01, 0.52]} />
          <meshStandardMaterial color="#9BC9E1" roughness={0.85} />
        </mesh>

        {/* Mechanical Keyboard */}
        <group position={[-0.08, 0.935, 0.18]}>
          <mesh geometry={keyboardGeo} castShadow>
            <meshStandardMaterial color="#FCF8F2" roughness={0.45} />
          </mesh>
          <mesh position={[-0.18, 0.02, 0]} castShadow>
            <boxGeometry args={[0.09, 0.012, 0.14]} />
            <meshStandardMaterial color="#FF8800" roughness={0.4} />
          </mesh>
          <mesh position={[0.02, 0.02, 0]} castShadow>
            <boxGeometry args={[0.26, 0.012, 0.14]} />
            <meshStandardMaterial color="#253D80" roughness={0.4} />
          </mesh>
          <mesh position={[0.2, 0.02, 0]} castShadow>
            <boxGeometry args={[0.07, 0.012, 0.14]} />
            <meshStandardMaterial color="#F9D65C" roughness={0.4} />
          </mesh>
        </group>

        {/* Rounded Mouse */}
        <mesh position={[0.36, 0.935, 0.18]} scale={[1, 0.65, 1.35]} castShadow>
          <sphereGeometry args={[0.05, 16, 16]} />
          <meshStandardMaterial color="#FCF8F2" roughness={0.35} />
        </mesh>

        {/* Dual Monitors */}
        {/* Left Primary Code Monitor */}
        <group position={[-0.48, 1.32, -0.32]} rotation={[0, 0.16, 0]}>
          <mesh geometry={monitorBezelGeo} castShadow>
            <meshStandardMaterial color="#27271F" roughness={0.4} />
          </mesh>
          <mesh position={[0, 0, 0.026]}>
            <planeGeometry args={[0.88, 0.54]} />
            <meshBasicMaterial map={textures.codeScreen} />
          </mesh>
          <mesh position={[0, -0.36, -0.02]} castShadow>
            <cylinderGeometry args={[0.032, 0.04, 0.24, 14]} />
            <meshStandardMaterial color="#5C5B50" roughness={0.4} metalness={0.3} />
          </mesh>
        </group>

        {/* Right Telemetry / Architecture Monitor */}
        <group position={[0.52, 1.32, -0.3]} rotation={[0, -0.22, 0]}>
          <mesh geometry={monitorBezelGeo} castShadow>
            <meshStandardMaterial color="#27271F" roughness={0.4} />
          </mesh>
          <mesh position={[0, 0, 0.026]}>
            <planeGeometry args={[0.88, 0.54]} />
            <meshBasicMaterial map={textures.telemetryScreen} />
          </mesh>
          <mesh position={[0, -0.36, -0.02]} castShadow>
            <cylinderGeometry args={[0.032, 0.04, 0.24, 14]} />
            <meshStandardMaterial color="#5C5B50" roughness={0.4} metalness={0.3} />
          </mesh>
        </group>

        {/* Coffee Mug */}
        <group position={[0.86, 0.98, 0.26]}>
          <mesh castShadow>
            <cylinderGeometry args={[0.055, 0.05, 0.12, 18]} />
            <meshStandardMaterial color="#FF8800" roughness={0.35} />
          </mesh>
          <mesh position={[0.055, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
            <torusGeometry args={[0.03, 0.01, 10, 18, Math.PI]} />
            <meshStandardMaterial color="#FF8800" roughness={0.35} />
          </mesh>
        </group>

        {/* Articulated Yellow Desk Lamp */}
        <group position={[-1.08, 0.92, -0.32]}>
          <mesh position={[0, 0.02, 0]} castShadow>
            <cylinderGeometry args={[0.11, 0.12, 0.04, 20]} />
            <meshStandardMaterial color="#F9D65C" roughness={0.35} />
          </mesh>
          <mesh position={[0.04, 0.28, 0.02]} rotation={[0.1, 0, -0.22]} castShadow>
            <cylinderGeometry args={[0.02, 0.02, 0.52, 12]} />
            <meshStandardMaterial color="#27271F" roughness={0.4} />
          </mesh>
          <mesh position={[0.18, 0.52, 0.08]} rotation={[0.3, 0, -0.6]} castShadow>
            <coneGeometry args={[0.14, 0.2, 24]} />
            <meshStandardMaterial color="#F9D65C" roughness={0.32} />
          </mesh>
          <pointLight
            ref={lampLightRef}
            position={[0.2, 0.44, 0.12]}
            color="#FFD57E"
            intensity={1.6}
            distance={5.5}
            decay={2}
          />
        </group>

        {/* Desk Succulent */}
        <group position={[1.08, 0.98, -0.18]}>
          <mesh castShadow>
            <cylinderGeometry args={[0.075, 0.06, 0.13, 16]} />
            <meshStandardMaterial color="#FCF8F2" roughness={0.65} />
          </mesh>
          {[0, 1.2, 2.4, 3.6, 4.8].map((ang, i) => (
            <mesh
              key={i}
              position={[Math.cos(ang) * 0.04, 0.1, Math.sin(ang) * 0.04]}
              rotation={[0.45 * Math.sin(ang), ang, -0.45 * Math.cos(ang)]}
              castShadow
            >
              <capsuleGeometry args={[0.028, 0.07, 6, 10]} />
              <meshStandardMaterial color="#91C943" roughness={0.55} />
            </mesh>
          ))}
        </group>
      </group>

      {/* Studio Chair */}
      <group position={[0, 0, 0.88]}>
        <mesh geometry={chairSeatGeo} position={[0, 0.44, 0]} castShadow receiveShadow>
          <meshStandardMaterial color="#253D80" roughness={0.68} />
        </mesh>
        <mesh geometry={chairBackGeo} position={[0, 0.86, 0.28]} rotation={[-0.1, 0, 0]} castShadow>
          <meshStandardMaterial color="#253D80" roughness={0.68} />
        </mesh>
        <mesh position={[0, 0.24, 0]} castShadow>
          <cylinderGeometry args={[0.04, 0.04, 0.36, 14]} />
          <meshStandardMaterial color="#27271F" roughness={0.4} metalness={0.35} />
        </mesh>
        {[0, 1.25, 2.51, 3.77, 5.02].map((a, i) => (
          <mesh
            key={i}
            position={[Math.cos(a) * 0.16, 0.06, Math.sin(a) * 0.16]}
            rotation={[0, -a, Math.PI / 2]}
            castShadow
          >
            <capsuleGeometry args={[0.022, 0.24, 6, 10]} />
            <meshStandardMaterial color="#27271F" roughness={0.45} />
          </mesh>
        ))}
      </group>

      {/* Bookshelf & Toolkit Props (Chapter 03 focus) */}
      <group position={[-2.15, 1.65, -1.42]}>
        <mesh geometry={shelfGeo} castShadow receiveShadow>
          <meshStandardMaterial color="#DFC5A4" roughness={0.55} />
        </mesh>
        {/* Colorful Books */}
        <mesh position={[-0.45, 0.21, 0]} castShadow>
          <boxGeometry args={[0.09, 0.36, 0.24]} />
          <meshStandardMaterial color="#253D80" roughness={0.6} />
        </mesh>
        <mesh position={[-0.34, 0.19, 0]} castShadow>
          <boxGeometry args={[0.08, 0.32, 0.24]} />
          <meshStandardMaterial color="#FF8800" roughness={0.6} />
        </mesh>
        <mesh position={[-0.23, 0.22, 0]} castShadow>
          <boxGeometry args={[0.1, 0.38, 0.24]} />
          <meshStandardMaterial color="#91C943" roughness={0.6} />
        </mesh>
        <mesh position={[-0.1, 0.18, 0]} rotation={[0, 0, -0.15]} castShadow>
          <boxGeometry args={[0.08, 0.3, 0.24]} />
          <meshStandardMaterial color="#F9D65C" roughness={0.6} />
        </mesh>

        {/* Potted Trailing Plant on Shelf */}
        <group position={[0.42, 0.12, 0]}>
          <mesh castShadow>
            <cylinderGeometry args={[0.1, 0.08, 0.18, 16]} />
            <meshStandardMaterial color="#FF8800" roughness={0.6} />
          </mesh>
          <mesh position={[0, 0.15, 0]} castShadow>
            <sphereGeometry args={[0.13, 14, 14]} />
            <meshStandardMaterial color="#91C943" roughness={0.6} />
          </mesh>
        </group>
      </group>

      {/* Framed Posters on Back Wall */}
      <group position={[-0.45, 2.25, -1.56]}>
        <mesh castShadow>
          <boxGeometry args={[0.62, 0.78, 0.035]} />
          <meshStandardMaterial color="#27271F" roughness={0.5} />
        </mesh>
        <mesh position={[0, 0, 0.02]}>
          <planeGeometry args={[0.54, 0.7]} />
          <meshBasicMaterial map={textures.posterA} />
        </mesh>
      </group>
      <group position={[0.35, 2.32, -1.56]}>
        <mesh castShadow>
          <boxGeometry args={[0.56, 0.7, 0.035]} />
          <meshStandardMaterial color="#27271F" roughness={0.5} />
        </mesh>
        <mesh position={[0, 0, 0.02]}>
          <planeGeometry args={[0.48, 0.62]} />
          <meshBasicMaterial map={textures.posterB} />
        </mesh>
      </group>

      {/* Cork Noticeboard (Chapter 04 Open Source focus) */}
      <group position={[2.1, 1.85, -1.54]}>
        <mesh geometry={boardGeo} castShadow receiveShadow>
          <meshStandardMaterial color="#D6A97A" roughness={0.85} />
        </mesh>
        {/* Sticky Notes & Pinned Cards */}
        <mesh position={[-0.36, 0.18, 0.032]} rotation={[0, 0, 0.06]}>
          <boxGeometry args={[0.32, 0.28, 0.012]} />
          <meshStandardMaterial color="#F9D65C" roughness={0.6} />
        </mesh>
        <mesh position={[0.08, 0.2, 0.032]} rotation={[0, 0, -0.05]}>
          <boxGeometry args={[0.36, 0.26, 0.012]} />
          <meshStandardMaterial color="#9BC9E1" roughness={0.6} />
        </mesh>
        <mesh position={[0.42, -0.14, 0.032]} rotation={[0, 0, 0.04]}>
          <boxGeometry args={[0.3, 0.28, 0.012]} />
          <meshStandardMaterial color="#91C943" roughness={0.6} />
        </mesh>
        <mesh position={[-0.22, -0.18, 0.032]} rotation={[0, 0, -0.07]}>
          <boxGeometry args={[0.4, 0.24, 0.012]} />
          <meshStandardMaterial color="#FCF8F2" roughness={0.6} />
        </mesh>
      </group>

      {/* Tall Floor Plant beside Desk */}
      <group position={[-2.1, 0, 0.35]}>
        <mesh position={[0, 0.26, 0]} castShadow>
          <cylinderGeometry args={[0.24, 0.18, 0.52, 20]} />
          <meshStandardMaterial color="#E06E00" roughness={0.65} />
        </mesh>
        {[0, 1.05, 2.1, 3.15, 4.2, 5.25].map((ang, i) => (
          <mesh
            key={i}
            position={[Math.cos(ang) * 0.14, 0.72 + (i % 2) * 0.12, Math.sin(ang) * 0.14]}
            rotation={[0.45 * Math.sin(ang), ang, -0.45 * Math.cos(ang)]}
            castShadow
          >
            <capsuleGeometry args={[0.07, 0.36, 8, 12]} />
            <meshStandardMaterial color="#91C943" roughness={0.55} />
          </mesh>
        ))}
      </group>
    </group>
  );
}
