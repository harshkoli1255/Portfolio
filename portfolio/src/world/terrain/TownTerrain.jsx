import React, { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { TOWN_COLORS } from '../TownMaterials';

const ROAD_MAIN_POINTS = [
  new THREE.Vector3(0, 0.035, 11.5),
  new THREE.Vector3(-4.2, 0.035, 8.2),
  new THREE.Vector3(-8.5, 0.035, 4.6),
  new THREE.Vector3(-4.8, 0.035, 0.2),
  new THREE.Vector3(0.8, 0.035, -3.4),
  new THREE.Vector3(6.2, 0.035, -3.8),
  new THREE.Vector3(9.4, 0.035, 1.4),
];

const ROAD_NORTH_POINTS = [
  new THREE.Vector3(0.5, 0.035, -3.4),
  new THREE.Vector3(0.5, 0.035, -7.8),
  new THREE.Vector3(0.5, 0.035, -10.8),
  new THREE.Vector3(0.0, 0.035, -16.0),
];

const ROAD_LIBRARY_POINTS = [
  new THREE.Vector3(0.5, 0.035, -12.6),
  new THREE.Vector3(-4.2, 0.035, -12.8),
  new THREE.Vector3(-8.2, 0.035, -12.2),
];

const RIVER_POINTS = [
  new THREE.Vector3(-22, -0.05, -8.5),
  new THREE.Vector3(-11, -0.05, -10.4),
  new THREE.Vector3(0.5, -0.05, -10.8),
  new THREE.Vector3(11, -0.05, -9.8),
  new THREE.Vector3(22, -0.05, -11.4),
];

export const VEHICLE_PATH_POINTS = [
  new THREE.Vector3(-8.5, 0.08, 4.6),
  new THREE.Vector3(-4.8, 0.08, 0.2),
  new THREE.Vector3(0.8, 0.08, -3.4),
  new THREE.Vector3(6.2, 0.08, -3.8),
  new THREE.Vector3(9.4, 0.08, 1.4),
  new THREE.Vector3(4.5, 0.08, 7.6),
  new THREE.Vector3(-3.5, 0.08, 8.8),
];

export default function TownTerrain({ reducedMotion = false }) {
  const waterRef = useRef();

  const { mainRoadGeo, northRoadGeo, libRoadGeo, riverGeo } = useMemo(() => {
    const createFlatRibbon = (points, radius, tubularSegments = 56) => {
      const curve = new THREE.CatmullRomCurve3(points);
      const geo = new THREE.TubeGeometry(curve, tubularSegments, radius, 8, false);
      geo.scale(1, 0.06, 1);
      return geo;
    };

    return {
      mainRoadGeo: createFlatRibbon(ROAD_MAIN_POINTS, 0.72, 64),
      northRoadGeo: createFlatRibbon(ROAD_NORTH_POINTS, 0.68, 40),
      libRoadGeo: createFlatRibbon(ROAD_LIBRARY_POINTS, 0.54, 28),
      riverGeo: createFlatRibbon(RIVER_POINTS, 1.35, 64),
    };
  }, []);

  useFrame((state) => {
    if (reducedMotion || !waterRef.current) return;
    waterRef.current.position.y = -0.03 + Math.sin(state.clock.elapsedTime * 1.4) * 0.015;
  });

  return (
    <group name="town-terrain">
      {/* Main rounded floating island meadow */}
      <mesh position={[0, -0.45, -3.2]} receiveShadow>
        <cylinderGeometry args={[21.5, 19.8, 0.9, 56]} />
        <meshStandardMaterial color={TOWN_COLORS.grass} roughness={0.92} metalness={0.0} />
      </mesh>

      {/* Layered soil & warm earth base */}
      <mesh position={[0, -1.25, -3.2]} receiveShadow>
        <cylinderGeometry args={[19.7, 17.5, 0.85, 56]} />
        <meshStandardMaterial color={TOWN_COLORS.soilTop} roughness={0.95} />
      </mesh>
      <mesh position={[0, -2.05, -3.2]}>
        <cylinderGeometry args={[17.4, 13.5, 0.95, 48]} />
        <meshStandardMaterial color={TOWN_COLORS.soilDeep} roughness={0.96} />
      </mesh>

      {/* Gentle rolling hills around town perimeter */}
      <mesh position={[-14.5, -0.1, -13.5]} scale={[1.4, 0.45, 1.1]} receiveShadow>
        <sphereGeometry args={[3.4, 24, 16]} />
        <meshStandardMaterial color={TOWN_COLORS.grassHill} roughness={0.92} />
      </mesh>
      <mesh position={[14.2, -0.1, -12.5]} scale={[1.3, 0.42, 1.2]} receiveShadow>
        <sphereGeometry args={[3.6, 24, 16]} />
        <meshStandardMaterial color={TOWN_COLORS.grassHill} roughness={0.92} />
      </mesh>
      <mesh position={[-14.0, -0.15, 7.5]} scale={[1.2, 0.35, 1.0]} receiveShadow>
        <sphereGeometry args={[3.0, 20, 14]} />
        <meshStandardMaterial color={TOWN_COLORS.grassHill} roughness={0.92} />
      </mesh>
      <mesh position={[14.8, -0.15, 6.2]} scale={[1.2, 0.35, 1.1]} receiveShadow>
        <sphereGeometry args={[2.8, 20, 14]} />
        <meshStandardMaterial color={TOWN_COLORS.grassHill} roughness={0.92} />
      </mesh>

      {/* Winding town roads */}
      <mesh geometry={mainRoadGeo} receiveShadow>
        <meshStandardMaterial color={TOWN_COLORS.road} roughness={0.9} />
      </mesh>
      <mesh geometry={northRoadGeo} receiveShadow>
        <meshStandardMaterial color={TOWN_COLORS.road} roughness={0.9} />
      </mesh>
      <mesh geometry={libRoadGeo} receiveShadow>
        <meshStandardMaterial color={TOWN_COLORS.road} roughness={0.9} />
      </mesh>

      {/* Flowing river */}
      <mesh ref={waterRef} geometry={riverGeo} position={[0, -0.03, 0]} receiveShadow>
        <meshStandardMaterial
          color={TOWN_COLORS.water}
          roughness={0.22}
          metalness={0.08}
          transparent
          opacity={0.88}
        />
      </mesh>
    </group>
  );
}
