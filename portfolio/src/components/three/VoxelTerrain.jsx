import React, { useRef, useMemo, useEffect } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

/**
 * Deterministic seeded PRNG for consistent procedural voxel island generation
 */
function seededRandom(seed) {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

/**
 * VoxelTerrain
 * Renders an instanced procedural floating island, voxel trees, wooden bridge,
 * cascading water stream, and glowing lantern crystals in minimal draw calls.
 */
export default function VoxelTerrain({ isNight = true, quality = 'balanced', visible = true }) {
  const grassRef = useRef();
  const stoneRef = useRef();
  const woodRef = useRef();
  const leafRef = useRef();
  const waterRef = useRef();
  const crystalRef = useRef();

  const terrainData = useMemo(() => {
    const rand = seededRandom(1255);
    const grass = [];
    const stone = [];
    const wood = [];
    const leaves = [];
    const water = [];
    const crystals = [];

    // Main floating island base (subtle offset in background so hero center stays clear)
    const cx = -7.5;
    const cy = -3.8;
    const cz = -6.5;

    for (let x = -3; x <= 3; x++) {
      for (let z = -3; z <= 3; z++) {
        const dist = Math.sqrt(x * x + z * z);
        if (dist <= 3.4) {
          const depth = Math.max(1, Math.round(3.5 - dist + rand() * 0.8));
          // Top grass layer
          grass.push([cx + x * 0.65, cy, cz + z * 0.65]);
          // Stone & dirt under-strata
          for (let y = 1; y <= depth; y++) {
            stone.push([cx + x * 0.65, cy - y * 0.65, cz + z * 0.65]);
          }
        }
      }
    }

    // Secondary floating island on right side
    const rx = 8.2;
    const ry = -2.9;
    const rz = -7.5;
    for (let x = -2; x <= 2; x++) {
      for (let z = -2; z <= 2; z++) {
        const dist = Math.sqrt(x * x + z * z);
        if (dist <= 2.4) {
          grass.push([rx + x * 0.65, ry, rz + z * 0.65]);
          const depth = Math.max(1, Math.round(2.4 - dist));
          for (let y = 1; y <= depth; y++) {
            stone.push([rx + x * 0.65, ry - y * 0.65, rz + z * 0.65]);
          }
        }
      }
    }

    // Wooden bridge connecting islands in background
    for (let i = -3; i <= 3; i++) {
      wood.push([i * 1.4, -3.4 + Math.cos(i * 0.35) * 0.2, -7.0]);
    }

    // Voxel Tree on left island
    const tx = cx - 1.2;
    const ty = cy + 0.65;
    const tz = cz - 0.5;
    for (let y = 0; y < 3; y++) {
      wood.push([tx, ty + y * 0.65, tz]);
    }
    for (let lx = -1; lx <= 1; lx++) {
      for (let lz = -1; lz <= 1; lz++) {
        for (let ly = 0; ly <= 1; ly++) {
          if (ly === 1 && Math.abs(lx) + Math.abs(lz) > 1) continue;
          leaves.push([tx + lx * 0.62, ty + 2.0 + ly * 0.62, tz + lz * 0.62]);
        }
      }
    }

    // Cascading water stream blocks off right island edge
    for (let wy = 0; wy < 6; wy++) {
      water.push([rx - 1.3, ry - wy * 0.6, rz + 1.1]);
    }

    // Glowing crystals / lanterns
    crystals.push([cx + 1.3, cy + 0.65, cz + 0.8]);
    crystals.push([rx + 0.8, ry + 0.65, rz - 0.6]);
    crystals.push([0, -3.1, -6.9]);

    return { grass, stone, wood, leaves, water, crystals };
  }, []);

  const blockGeo = useMemo(() => new THREE.BoxGeometry(0.62, 0.62, 0.62), []);
  const crystalGeo = useMemo(() => new THREE.OctahedronGeometry(0.32, 0), []);

  useEffect(() => {
    return () => {
      blockGeo.dispose();
      crystalGeo.dispose();
    };
  }, [blockGeo, crystalGeo]);

  useEffect(() => {
    const dummy = new THREE.Object3D();
    const populate = (ref, positions) => {
      if (!ref.current) return;
      positions.forEach((pos, idx) => {
        dummy.position.set(pos[0], pos[1], pos[2]);
        dummy.updateMatrix();
        ref.current.setMatrixAt(idx, dummy.matrix);
      });
      ref.current.instanceMatrix.needsUpdate = true;
    };

    populate(grassRef, terrainData.grass);
    populate(stoneRef, terrainData.stone);
    populate(woodRef, terrainData.wood);
    populate(leafRef, terrainData.leaves);
    populate(waterRef, terrainData.water);
    populate(crystalRef, terrainData.crystals);
  }, [terrainData]);

  useFrame((state) => {
    if (!visible || quality === 'performance') return;
    const t = state.clock.getElapsedTime();
    if (waterRef.current) {
      waterRef.current.position.y = Math.sin(t * 2.5) * 0.08;
    }
    if (crystalRef.current) {
      crystalRef.current.position.y = Math.sin(t * 1.8) * 0.12;
    }
  });

  if (!visible) return null;

  return (
    <group>
      <instancedMesh ref={grassRef} args={[blockGeo, null, terrainData.grass.length]} receiveShadow>
        <meshStandardMaterial color={isNight ? '#4D7837' : '#78B94C'} roughness={0.85} />
      </instancedMesh>

      <instancedMesh ref={stoneRef} args={[blockGeo, null, terrainData.stone.length]} receiveShadow>
        <meshStandardMaterial color="#646B73" roughness={0.95} />
      </instancedMesh>

      <instancedMesh ref={woodRef} args={[blockGeo, null, terrainData.wood.length]} castShadow>
        <meshStandardMaterial color="#7C4D2B" roughness={0.9} />
      </instancedMesh>

      <instancedMesh ref={leafRef} args={[blockGeo, null, terrainData.leaves.length]} castShadow>
        <meshStandardMaterial color={isNight ? '#3B6E4C' : '#58B368'} roughness={0.8} />
      </instancedMesh>

      <instancedMesh ref={waterRef} args={[blockGeo, null, terrainData.water.length]}>
        <meshStandardMaterial
          color="#38BDF8"
          emissive="#0284C7"
          emissiveIntensity={isNight ? 0.5 : 0.2}
          transparent
          opacity={0.78}
          roughness={0.15}
        />
      </instancedMesh>

      <instancedMesh ref={crystalRef} args={[crystalGeo, null, terrainData.crystals.length]}>
        <meshStandardMaterial
          color="#64DDE5"
          emissive={isNight ? '#00F0FF' : '#FFD58A'}
          emissiveIntensity={isNight ? 1.4 : 0.7}
          roughness={0.2}
          metalness={0.3}
        />
      </instancedMesh>
    </group>
  );
}
