import React, { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { VEHICLE_PATH_POINTS } from '../terrain/TownTerrain';
import { TOWN_COLORS } from '../TownMaterials';

const CLOUDS = [
  { pos: [-11, 7.6, -6], scale: 1.1, speed: 0.22 },
  { pos: [2, 8.4, -14], scale: 1.3, speed: 0.16 },
  { pos: [12, 7.8, -4], scale: 0.95, speed: 0.25 },
  { pos: [-6, 8.2, 4], scale: 0.9, speed: 0.18 },
];

function MovingCloud({ initialPos, scale, speed, reducedMotion }) {
  const ref = useRef();

  useFrame((state) => {
    if (reducedMotion || !ref.current) return;
    const t = state.clock.elapsedTime * speed;
    ref.current.position.x = initialPos[0] + Math.sin(t) * 2.2;
    ref.current.position.y = initialPos[1] + Math.cos(t * 1.3) * 0.16;
  });

  return (
    <group ref={ref} position={initialPos} scale={scale}>
      <mesh position={[0, 0, 0]}>
        <sphereGeometry args={[0.85, 14, 12]} />
        <meshStandardMaterial color="#FFFFFF" roughness={0.95} />
      </mesh>
      <mesh position={[-0.72, -0.14, 0.08]}>
        <sphereGeometry args={[0.62, 12, 10]} />
        <meshStandardMaterial color="#FFFFFF" roughness={0.95} />
      </mesh>
      <mesh position={[0.74, -0.12, -0.05]}>
        <sphereGeometry args={[0.66, 12, 10]} />
        <meshStandardMaterial color="#FFFFFF" roughness={0.95} />
      </mesh>
    </group>
  );
}

function AnimatedVehicle({ reducedMotion }) {
  const carRef = useRef();
  const curve = useMemo(() => new THREE.CatmullRomCurve3(VEHICLE_PATH_POINTS, true), []);
  const pos = useMemo(() => new THREE.Vector3(), []);
  const nextPos = useMemo(() => new THREE.Vector3(), []);

  useFrame((state) => {
    if (!carRef.current) return;
    const t = reducedMotion ? 0.18 : (state.clock.elapsedTime * 0.032) % 1;
    curve.getPointAt(t, pos);
    curve.getPointAt((t + 0.01) % 1, nextPos);
    carRef.current.position.copy(pos);
    carRef.current.lookAt(nextPos.x, pos.y, nextPos.z);
  });

  return (
    <group ref={carRef} name="town-commuter-van">
      {/* Van body */}
      <mesh position={[0, 0.24, 0]} castShadow>
        <boxGeometry args={[0.42, 0.26, 0.72]} />
        <meshStandardMaterial color={TOWN_COLORS.terracotta} roughness={0.7} />
      </mesh>
      {/* Cream cabin top */}
      <mesh position={[0, 0.42, -0.04]} castShadow>
        <boxGeometry args={[0.36, 0.16, 0.44]} />
        <meshStandardMaterial color={TOWN_COLORS.creamWall} roughness={0.75} />
      </mesh>
      {/* Wheels */}
      {[
        [-0.2, 0.1, 0.22], [0.2, 0.1, 0.22], [-0.2, 0.1, -0.22], [0.2, 0.1, -0.22],
      ].map(([wx, wy, wz], idx) => (
        <mesh key={idx} position={[wx, wy, wz]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.09, 0.09, 0.06, 10]} />
          <meshStandardMaterial color={TOWN_COLORS.ink} roughness={0.85} />
        </mesh>
      ))}
    </group>
  );
}

export default function TownAtmosphere({ reducedMotion = false }) {
  return (
    <group name="town-atmosphere">
      {CLOUDS.map((c, idx) => (
        <MovingCloud
          key={idx}
          initialPos={c.pos}
          scale={c.scale}
          speed={c.speed}
          reducedMotion={reducedMotion}
        />
      ))}
      <AnimatedVehicle reducedMotion={reducedMotion} />
    </group>
  );
}
