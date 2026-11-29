import React, { useMemo, useRef, useEffect } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import {
  createCodeScreenTexture,
  createTelemetryScreenTexture,
} from '../components/studio/StudioTextures';

const basePlinthGeo = new RoundedBoxGeometry(3.1, 0.12, 1.85, 4, 0.05);
const mainMonitorGeo = new RoundedBoxGeometry(1.52, 0.96, 0.06, 4, 0.03);
const sideMonitorGeo = new RoundedBoxGeometry(0.92, 0.68, 0.05, 4, 0.025);
const glassPanelGeo = new RoundedBoxGeometry(1.18, 0.62, 0.02, 3, 0.02);
const moduleGeo = new RoundedBoxGeometry(0.28, 0.28, 0.28, 4, 0.06);
const keyboardGeo = new RoundedBoxGeometry(0.84, 0.035, 0.28, 3, 0.014);

export default function ArchitecturalStudio({ reducedMotion = false }) {
  const coreRef = useRef();
  const glassRef = useRef();
  const ringRef = useRef();

  const textures = useMemo(
    () => ({
      code: createCodeScreenTexture(),
      telemetry: createTelemetryScreenTexture(),
    }),
    []
  );

  useEffect(() => {
    return () => {
      textures.code.dispose();
      textures.telemetry.dispose();
    };
  }, [textures]);

  useFrame((state) => {
    if (reducedMotion) return;
    const t = state.clock.getElapsedTime();
    if (coreRef.current) {
      coreRef.current.rotation.y = Math.sin(t * 0.45) * 0.14;
      coreRef.current.position.y = 1.62 + Math.sin(t * 1.1) * 0.04;
    }
    if (glassRef.current) {
      glassRef.current.position.y = 0.88 + Math.sin(t * 1.3 + 0.8) * 0.03;
    }
    if (ringRef.current) {
      ringRef.current.rotation.z = t * 0.18;
    }
  });

  return (
    <group position={[0.85, -0.35, 0]}>
      {/* Shadow-catching studio floor */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
        <planeGeometry args={[40, 40]} />
        <shadowMaterial transparent opacity={0.22} />
      </mesh>

      {/* Subtle architectural floor rings */}
      <group position={[0, 0.01, 0]}>
        <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
          <circleGeometry args={[2.25, 64]} />
          <meshStandardMaterial color="#181526" roughness={0.9} />
        </mesh>
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.003, 0]}>
          <ringGeometry args={[2.02, 2.1, 64]} />
          <meshBasicMaterial color="#FF7A2F" transparent opacity={0.75} />
        </mesh>
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.004, 0]}>
          <ringGeometry args={[1.66, 1.72, 64]} />
          <meshBasicMaterial color="#38BDF8" transparent opacity={0.6} />
        </mesh>
      </group>

      {/* Sleek Matte Slate Studio Desk Platform */}
      <mesh geometry={basePlinthGeo} position={[0, 0.48, 0]} castShadow receiveShadow>
        <meshStandardMaterial color="#1F2437" roughness={0.48} metalness={0.2} />
      </mesh>
      {[
        [-1.32, 0.22, -0.7],
        [1.32, 0.22, -0.7],
        [-1.32, 0.22, 0.7],
        [1.32, 0.22, 0.7],
      ].map(([x, y, z], i) => (
        <mesh key={i} position={[x, y, z]} castShadow>
          <cylinderGeometry args={[0.04, 0.032, 0.44, 16]} />
          <meshStandardMaterial color="#0F1320" roughness={0.35} metalness={0.45} />
        </mesh>
      ))}

      {/* Warm Desk Underglow */}
      <pointLight position={[0, 0.9, 0.5]} color="#FF7A2F" intensity={1.8} distance={5} decay={2} />
      <pointLight position={[-0.6, 1.4, 0.8]} color="#38BDF8" intensity={1.4} distance={5} decay={2} />

      {/* Primary Code Display (Center-Right) */}
      <group position={[0.18, 1.12, -0.34]} rotation={[0, -0.14, 0]}>
        <mesh geometry={mainMonitorGeo} castShadow>
          <meshStandardMaterial color="#111522" roughness={0.35} metalness={0.35} />
        </mesh>
        <mesh position={[0, 0, 0.033]}>
          <planeGeometry args={[1.4, 0.84]} />
          <meshBasicMaterial map={textures.code} />
        </mesh>
        <mesh position={[0, -0.54, -0.02]} castShadow>
          <cylinderGeometry args={[0.04, 0.05, 0.22, 16]} />
          <meshStandardMaterial color="#2D354C" roughness={0.4} metalness={0.4} />
        </mesh>
      </group>

      {/* Secondary OpenTelemetry / Architecture Display (Left Angled) */}
      <group position={[-0.95, 1.02, -0.12]} rotation={[0, 0.34, 0]}>
        <mesh geometry={sideMonitorGeo} castShadow>
          <meshStandardMaterial color="#111522" roughness={0.35} metalness={0.35} />
        </mesh>
        <mesh position={[0, 0, 0.028]}>
          <planeGeometry args={[0.82, 0.58]} />
          <meshBasicMaterial map={textures.telemetry} />
        </mesh>
        <mesh position={[0, -0.4, -0.02]} castShadow>
          <cylinderGeometry args={[0.03, 0.04, 0.22, 14]} />
          <meshStandardMaterial color="#2D354C" roughness={0.4} metalness={0.4} />
        </mesh>
      </group>

      {/* Floating Translucent Glass Layer (UI Depth) */}
      <group ref={glassRef} position={[-0.18, 0.88, 0.32]} rotation={[-0.08, 0.12, 0]}>
        <mesh geometry={glassPanelGeo}>
          <meshPhysicalMaterial
            color="#38BDF8"
            transparent
            opacity={0.16}
            roughness={0.15}
            metalness={0.1}
          />
        </mesh>
        {/* Crisp UI accent bars on the glass layer */}
        <mesh position={[-0.3, 0.14, 0.015]}>
          <boxGeometry args={[0.38, 0.045, 0.008]} />
          <meshBasicMaterial color="#FF7A2F" />
        </mesh>
        <mesh position={[-0.18, 0.02, 0.015]}>
          <boxGeometry args={[0.62, 0.035, 0.008]} />
          <meshBasicMaterial color="#F8FAFC" transparent opacity={0.8} />
        </mesh>
        <mesh position={[-0.25, -0.1, 0.015]}>
          <boxGeometry args={[0.48, 0.035, 0.008]} />
          <meshBasicMaterial color="#91C943" />
        </mesh>
      </group>

      {/* Mechanical Keyboard with Illuminated Keycap Blocks */}
      <group position={[0.1, 0.56, 0.45]} rotation={[0, -0.08, 0]}>
        <mesh geometry={keyboardGeo} castShadow>
          <meshStandardMaterial color="#111522" roughness={0.4} />
        </mesh>
        <mesh position={[-0.26, 0.022, 0]}>
          <boxGeometry args={[0.16, 0.014, 0.18]} />
          <meshStandardMaterial color="#FF7A2F" emissive="#FF7A2F" emissiveIntensity={0.25} />
        </mesh>
        <mesh position={[0.02, 0.022, 0]}>
          <boxGeometry args={[0.34, 0.014, 0.18]} />
          <meshStandardMaterial color="#38BDF8" emissive="#38BDF8" emissiveIntensity={0.2} />
        </mesh>
        <mesh position={[0.28, 0.022, 0]}>
          <boxGeometry args={[0.12, 0.014, 0.18]} />
          <meshStandardMaterial color="#91C943" emissive="#91C943" emissiveIntensity={0.25} />
        </mesh>
      </group>

      {/* Floating System Architecture Core Above Monitors */}
      <group ref={coreRef} position={[-0.32, 1.62, -0.55]}>
        <mesh geometry={moduleGeo} castShadow>
          <meshStandardMaterial color="#253D80" roughness={0.3} metalness={0.3} />
        </mesh>
        <mesh ref={ringRef} rotation={[Math.PI / 3, 0.2, 0]}>
          <torusGeometry args={[0.42, 0.014, 12, 48]} />
          <meshBasicMaterial color="#FF7A2F" />
        </mesh>
        <mesh position={[0.44, 0.18, 0.1]}>
          <sphereGeometry args={[0.075, 16, 16]} />
          <meshStandardMaterial color="#91C943" emissive="#91C943" emissiveIntensity={0.5} />
        </mesh>
        <mesh position={[-0.42, -0.14, 0.12]}>
          <sphereGeometry args={[0.065, 16, 16]} />
          <meshStandardMaterial color="#FBBF24" emissive="#FBBF24" emissiveIntensity={0.5} />
        </mesh>
      </group>
    </group>
  );
}
