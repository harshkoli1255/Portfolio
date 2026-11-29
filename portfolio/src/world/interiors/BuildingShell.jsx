import React, { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { createGableRoofGeometry, TOWN_COLORS } from '../TownMaterials';

/**
 * Spacious, camera-friendly architectural building shell:
 * - Default 5.4 x 4.4 x 2.6 volume so interior furniture is framed cleanly without wall crowding
 * - Real back-wall picture window opening overlooking Tiny Tech Town
 * - Animated swinging front door + clean cutaway roof & front facade handoff
 */
export default function BuildingShell({
  position = [0, 0, 0],
  width = 5.4,
  height = 2.6,
  depth = 4.4,
  wallColor = TOWN_COLORS.creamWall,
  interiorColor = '#FAF4E6',
  floorColor = '#D3B184',
  roofColor = TOWN_COLORS.terracotta,
  doorColor = TOWN_COLORS.forest,
  chapterIndex = 1,
  activeRange = null,
  smoothFloatRef,
  name = 'building-shell',
  children,
  exteriorExtras,
}) {
  const roofRef = useRef();
  const roofMatRef = useRef();
  const frontGroupRef = useRef();
  const frontMatRefs = useRef([]);
  const doorPivotRef = useRef();

  const roofGeo = useMemo(
    () => createGableRoofGeometry(width + 0.45, 1.25, depth + 0.4),
    [width, depth]
  );

  const t = 0.14;
  const hw = width / 2;
  const hd = depth / 2;

  // Back wall picture window dimensions
  const winW = 2.1;
  const winH = 1.05;
  const winBottom = 0.85;
  const sideW = (width - winW) / 2;

  useFrame(() => {
    const f = smoothFloatRef?.current ?? 0;
    const minCh = activeRange ? activeRange[0] : chapterIndex;
    const maxCh = activeRange ? activeRange[1] : chapterIndex;
    const dist = f < minCh ? minCh - f : f > maxCh ? f - maxCh : 0;

    // Door swings open cleanly during approach (dist ~0.85 -> 0.30)
    const doorOpen = THREE.MathUtils.clamp(1 - (dist - 0.25) / 0.55, 0, 1);
    // Keep front wall and roof 100% solid outside; hide only once camera is inside the room
    const insideRoom = dist < 0.22;

    if (roofRef.current) {
      roofRef.current.visible = !insideRoom;
    }
    if (frontGroupRef.current) {
      frontGroupRef.current.visible = !insideRoom;
    }
    if (doorPivotRef.current) {
      doorPivotRef.current.rotation.y = -doorOpen * (Math.PI * 0.85);
    }
  });

  const setFrontMatRef = (idx) => (el) => {
    frontMatRefs.current[idx] = el;
  };

  return (
    <group position={position} name={name}>
      {/* Warm wooden interior floor */}
      <mesh position={[0, 0.04, 0]} receiveShadow>
        <boxGeometry args={[width - 0.06, 0.08, depth - 0.06]} />
        <meshStandardMaterial color={floorColor} roughness={0.84} />
      </mesh>

      {/* Back wall constructed around a real sunlit picture window opening */}
      <group position={[0, 0, -hd + t / 2]}>
        {/* Lower wall below window */}
        <mesh position={[0, winBottom / 2, 0]} receiveShadow>
          <boxGeometry args={[width, winBottom, t]} />
          <meshStandardMaterial color={interiorColor} roughness={0.88} />
        </mesh>
        {/* Upper header above window */}
        <mesh position={[0, height - (height - winBottom - winH) / 2, 0]} receiveShadow>
          <boxGeometry args={[width, height - winBottom - winH, t]} />
          <meshStandardMaterial color={interiorColor} roughness={0.88} />
        </mesh>
        {/* Left & right piers */}
        <mesh position={[-hw + sideW / 2, height / 2, 0]} receiveShadow>
          <boxGeometry args={[sideW, height, t]} />
          <meshStandardMaterial color={interiorColor} roughness={0.88} />
        </mesh>
        <mesh position={[hw - sideW / 2, height / 2, 0]} receiveShadow>
          <boxGeometry args={[sideW, height, t]} />
          <meshStandardMaterial color={interiorColor} roughness={0.88} />
        </mesh>
        {/* Wooden window frame */}
        <mesh position={[0, winBottom + 0.03, 0]}>
          <boxGeometry args={[winW + 0.12, 0.06, t + 0.04]} />
          <meshStandardMaterial color={TOWN_COLORS.woodLight} roughness={0.82} />
        </mesh>
        <mesh position={[0, winBottom + winH - 0.03, 0]}>
          <boxGeometry args={[winW + 0.12, 0.06, t + 0.04]} />
          <meshStandardMaterial color={TOWN_COLORS.woodLight} roughness={0.82} />
        </mesh>
      </group>

      {/* Left & Right side walls */}
      <mesh position={[-hw + t / 2, height / 2, 0]} castShadow receiveShadow>
        <boxGeometry args={[t, height, depth]} />
        <meshStandardMaterial color={wallColor} roughness={0.86} />
      </mesh>
      <mesh position={[hw - t / 2, height / 2, 0]} castShadow receiveShadow>
        <boxGeometry args={[t, height, depth]} />
        <meshStandardMaterial color={wallColor} roughness={0.86} />
      </mesh>

      {/* Front facade with real wide doorway opening, wooden trim, entrance step & swinging door */}
      <group ref={frontGroupRef} position={[0, 0, hd - t / 2]}>
        <mesh position={[-hw + (width - 1.56) / 4, height / 2, 0]} castShadow>
          <boxGeometry args={[(width - 1.56) / 2, height, t]} />
          <meshStandardMaterial color={wallColor} roughness={0.86} />
        </mesh>
        <mesh position={[hw - (width - 1.56) / 4, height / 2, 0]} castShadow>
          <boxGeometry args={[(width - 1.56) / 2, height, t]} />
          <meshStandardMaterial color={wallColor} roughness={0.86} />
        </mesh>
        <mesh position={[0, height - 0.32, 0]} castShadow>
          <boxGeometry args={[1.6, 0.64, t]} />
          <meshStandardMaterial color={wallColor} roughness={0.86} />
        </mesh>

        {/* Doorway wooden frame */}
        <mesh position={[-0.78, 0.98, 0.03]} castShadow>
          <boxGeometry args={[0.08, 1.96, t + 0.04]} />
          <meshStandardMaterial color={TOWN_COLORS.woodLight} roughness={0.82} />
        </mesh>
        <mesh position={[0.78, 0.98, 0.03]} castShadow>
          <boxGeometry args={[0.08, 1.96, t + 0.04]} />
          <meshStandardMaterial color={TOWN_COLORS.woodLight} roughness={0.82} />
        </mesh>
        <mesh position={[0, 1.98, 0.03]} castShadow>
          <boxGeometry args={[1.64, 0.08, t + 0.04]} />
          <meshStandardMaterial color={TOWN_COLORS.woodLight} roughness={0.82} />
        </mesh>

        {/* Stone entrance step */}
        <mesh position={[0, 0.04, 0.24]} receiveShadow>
          <boxGeometry args={[1.72, 0.08, 0.42]} />
          <meshStandardMaterial color="#D6D2C4" roughness={0.92} />
        </mesh>

        {/* Front decorative windows */}
        {[-1.75, 1.75].map((wx, idx) => (
          <group key={idx} position={[wx, 1.32, 0.075]}>
            <mesh>
              <boxGeometry args={[0.68, 0.62, 0.03]} />
              <meshStandardMaterial color={TOWN_COLORS.woodLight} roughness={0.82} />
            </mesh>
            <mesh position={[0, 0, 0.015]}>
              <boxGeometry args={[0.56, 0.5, 0.02]} />
              <meshStandardMaterial color="#FBE1A0" emissive="#FBE1A0" emissiveIntensity={0.22} roughness={0.5} />
            </mesh>
          </group>
        ))}

        {/* Animated swinging front door */}
        <group ref={doorPivotRef} position={[-0.74, 0, 0.02]}>
          <mesh position={[0.74, 0.96, 0]} castShadow>
            <boxGeometry args={[1.46, 1.9, 0.07]} />
            <meshStandardMaterial color={doorColor} roughness={0.8} />
          </mesh>
        </group>
      </group>

      {/* Solid cutaway roof */}
      <mesh ref={roofRef} geometry={roofGeo} position={[0, height - 0.02, 0]} castShadow>
        <meshStandardMaterial color={roofColor} roughness={0.82} />
      </mesh>

      {/* Exterior architectural details */}
      {exteriorExtras}

      {/* Furnished interior */}
      {children}
    </group>
  );
}
