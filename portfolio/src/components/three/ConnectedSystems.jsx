import React, { useEffect, useMemo, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';

/**
 * Concept A — Connected Systems
 * Restrained architectural network of modular matte-stone & sage-accented nodes
 * connected by structural edges, representing distributed systems & infrastructure.
 */
const NODES = [
  { pos: [0, 0.4, 0], scale: [0.85, 0.85, 0.85], color: '#A8C5AD' },
  { pos: [-1.8, 0.9, -0.6], scale: [0.6, 0.6, 0.6], color: '#D1BA96' },
  { pos: [1.7, 1.0, -0.4], scale: [0.65, 0.65, 0.65], color: '#2E3630' },
  { pos: [-1.5, -0.9, 0.7], scale: [0.55, 0.55, 0.55], color: '#2E3630' },
  { pos: [1.6, -0.8, 0.6], scale: [0.7, 0.7, 0.7], color: '#A8C5AD' },
  { pos: [0.1, 1.8, 0.3], scale: [0.5, 0.5, 0.5], color: '#2E3630' },
  { pos: [-0.2, -1.5, -0.5], scale: [0.55, 0.55, 0.55], color: '#D1BA96' },
  { pos: [-2.4, -0.1, -0.9], scale: [0.45, 0.45, 0.45], color: '#252B26' },
  { pos: [2.3, 0.1, -0.8], scale: [0.48, 0.48, 0.48], color: '#252B26' },
];

const EDGES = [
  [0, 1], [0, 2], [0, 3], [0, 4], [0, 5], [0, 6],
  [1, 5], [1, 7], [2, 5], [2, 8], [3, 6], [4, 6],
  [3, 7], [4, 8],
];

export default function ConnectedSystems({ mousePos = { x: 0, y: 0 }, scrollProgressRef, reducedMotion = false }) {
  const { camera } = useThree();
  const groupRef = useRef();
  const nodesRef = useRef();
  const dummy = useMemo(() => new THREE.Object3D(), []);

  const lineGeometry = useMemo(() => {
    const points = [];
    EDGES.forEach(([a, b]) => {
      points.push(...NODES[a].pos, ...NODES[b].pos);
    });
    const geom = new THREE.BufferGeometry();
    geom.setAttribute('position', new THREE.Float32BufferAttribute(points, 3));
    return geom;
  }, []);

  useEffect(() => {
    if (!nodesRef.current) return;
    NODES.forEach((n, i) => {
      dummy.position.set(...n.pos);
      dummy.scale.set(...n.scale);
      dummy.updateMatrix();
      nodesRef.current.setMatrixAt(i, dummy.matrix);
      nodesRef.current.setColorAt(i, new THREE.Color(n.color));
    });
    nodesRef.current.instanceMatrix.needsUpdate = true;
    if (nodesRef.current.instanceColor) nodesRef.current.instanceColor.needsUpdate = true;

    return () => {
      lineGeometry.dispose();
    };
  }, [dummy, lineGeometry]);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const damp = reducedMotion ? 1 : 1 - Math.exp(-dt * 4);
    const scrollT = THREE.MathUtils.clamp(scrollProgressRef?.current ?? 0, 0, 1);

    const targetX = mousePos.x * 0.35 + scrollT * 0.8;
    const targetY = -mousePos.y * 0.25 + scrollT * 0.5;
    const targetZ = 6.2 - scrollT * 1.1;

    camera.position.x = THREE.MathUtils.lerp(camera.position.x, targetX, damp);
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, targetY, damp);
    camera.position.z = THREE.MathUtils.lerp(camera.position.z, targetZ, damp);
    camera.lookAt(0, 0, 0);

    if (groupRef.current && !reducedMotion) {
      groupRef.current.rotation.y += dt * 0.08;
      groupRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.25) * 0.06;
    }
  });

  return (
    <>
      <ambientLight intensity={0.7} color="#F4F5F2" />
      <directionalLight position={[5, 7, 6]} intensity={1.8} color="#F4F5F2" />
      <directionalLight position={[-5, -3, -4]} intensity={0.8} color="#A8C5AD" />

      <group ref={groupRef}>
        <instancedMesh ref={nodesRef} args={[null, null, NODES.length]}>
          <boxGeometry args={[1, 1, 1]} />
          <meshStandardMaterial roughness={0.65} metalness={0.18} />
        </instancedMesh>

        <lineSegments geometry={lineGeometry}>
          <lineBasicMaterial color="#3F4A41" transparent opacity={0.85} />
        </lineSegments>
      </group>
    </>
  );
}
