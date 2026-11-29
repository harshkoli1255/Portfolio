import React, { useLayoutEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { TOWN_COLORS } from '../TownMaterials';

const TREE_SPOTS = [
  [-12.8, 4.2, 1.15], [-12.2, 7.6, 0.95], [-6.8, 9.2, 1.05], [-10.5, 1.6, 0.9],
  [-12.6, -5.2, 1.1], [-11.8, -14.2, 1.2], [-5.2, -15.2, 0.95], [-13.4, -11.0, 1.0],
  [5.4, -15.4, 1.1], [9.8, -14.2, 1.05], [13.2, -6.5, 1.15], [13.8, -1.2, 0.95],
  [13.4, 4.8, 1.1], [8.5, 7.4, 0.9], [4.2, 10.6, 1.0], [-1.8, 12.2, 0.85],
  [7.8, -8.2, 0.92], [-5.8, -7.8, 0.98],
];

const BUSH_SPOTS = [
  [-7.2, 5.4, 0.55], [-10.8, 6.2, 0.48], [8.4, 1.2, 0.5], [11.6, 3.6, 0.52],
  [-7.0, -12.6, 0.48], [2.2, -15.8, 0.52], [-2.2, -15.8, 0.52], [3.8, 6.8, 0.45],
  [-4.2, -2.5, 0.42], [6.4, -5.4, 0.46],
];

const FLOWER_SPOTS = [
  [-8.0, 6.9], [-9.8, 6.8], [-10.2, 4.0], [9.0, 3.5], [11.2, 0.8],
  [-7.5, -10.8], [-9.5, -11.0], [1.8, -14.4], [-1.8, -14.4], [2.8, -17.8],
  [-2.8, -17.8], [-3.2, 6.4], [4.8, 5.8],
];

export default function TownVegetation({ reducedMotion = false }) {
  const trunkRef = useRef();
  const canopyBottomRef = useRef();
  const canopyTopRef = useRef();
  const bushRef = useRef();
  const flowerRef = useRef();
  const dummy = useMemo(() => new THREE.Object3D(), []);

  useLayoutEffect(() => {
    TREE_SPOTS.forEach(([x, z, s], i) => {
      dummy.position.set(x, 0.35 * s, z);
      dummy.scale.set(s, s, s);
      dummy.rotation.set(0, i * 1.1, 0);
      dummy.updateMatrix();
      trunkRef.current?.setMatrixAt(i, dummy.matrix);

      dummy.position.set(x, 0.98 * s, z);
      dummy.scale.set(s, s, s);
      dummy.updateMatrix();
      canopyBottomRef.current?.setMatrixAt(i, dummy.matrix);

      dummy.position.set(x, 1.48 * s, z);
      dummy.scale.set(s * 0.72, s * 0.78, s * 0.72);
      dummy.updateMatrix();
      canopyTopRef.current?.setMatrixAt(i, dummy.matrix);
    });
    if (trunkRef.current) trunkRef.current.instanceMatrix.needsUpdate = true;
    if (canopyBottomRef.current) canopyBottomRef.current.instanceMatrix.needsUpdate = true;
    if (canopyTopRef.current) canopyTopRef.current.instanceMatrix.needsUpdate = true;

    BUSH_SPOTS.forEach(([x, z, s], i) => {
      dummy.position.set(x, 0.22 * s, z);
      dummy.scale.set(s * 1.25, s * 0.9, s);
      dummy.rotation.set(0, i * 0.8, 0);
      dummy.updateMatrix();
      bushRef.current?.setMatrixAt(i, dummy.matrix);
    });
    if (bushRef.current) bushRef.current.instanceMatrix.needsUpdate = true;

    const palette = [
      new THREE.Color(TOWN_COLORS.sunshine),
      new THREE.Color(TOWN_COLORS.terracotta),
      new THREE.Color(TOWN_COLORS.peach),
    ];
    FLOWER_SPOTS.forEach(([x, z], i) => {
      dummy.position.set(x, 0.08, z);
      dummy.scale.set(1, 1, 1);
      dummy.rotation.set(0, i * 0.5, 0);
      dummy.updateMatrix();
      flowerRef.current?.setMatrixAt(i, dummy.matrix);
      flowerRef.current?.setColorAt(i, palette[i % palette.length]);
    });
    if (flowerRef.current) {
      flowerRef.current.instanceMatrix.needsUpdate = true;
      if (flowerRef.current.instanceColor) flowerRef.current.instanceColor.needsUpdate = true;
    }
  }, [dummy]);

  useFrame((state) => {
    if (reducedMotion || !canopyTopRef.current) return;
    const t = state.clock.elapsedTime;
    canopyTopRef.current.rotation.z = Math.sin(t * 0.8) * 0.008;
  });

  return (
    <group name="town-vegetation">
      {/* Tree trunks */}
      <instancedMesh ref={trunkRef} args={[null, null, TREE_SPOTS.length]} castShadow>
        <cylinderGeometry args={[0.1, 0.14, 0.72, 8]} />
        <meshStandardMaterial color={TOWN_COLORS.wood} roughness={0.9} />
      </instancedMesh>

      {/* Tree lower canopies */}
      <instancedMesh ref={canopyBottomRef} args={[null, null, TREE_SPOTS.length]} castShadow receiveShadow>
        <dodecahedronGeometry args={[0.56, 1]} />
        <meshStandardMaterial color={TOWN_COLORS.forest} roughness={0.86} />
      </instancedMesh>

      {/* Tree upper canopies */}
      <instancedMesh ref={canopyTopRef} args={[null, null, TREE_SPOTS.length]} castShadow>
        <dodecahedronGeometry args={[0.48, 1]} />
        <meshStandardMaterial color="#387259" roughness={0.84} />
      </instancedMesh>

      {/* Bushes */}
      <instancedMesh ref={bushRef} args={[null, null, BUSH_SPOTS.length]} castShadow receiveShadow>
        <dodecahedronGeometry args={[0.45, 1]} />
        <meshStandardMaterial color="#5A9656" roughness={0.88} />
      </instancedMesh>

      {/* Flowers */}
      <instancedMesh ref={flowerRef} args={[null, null, FLOWER_SPOTS.length]}>
        <sphereGeometry args={[0.1, 8, 8]} />
        <meshStandardMaterial roughness={0.7} />
      </instancedMesh>
    </group>
  );
}
