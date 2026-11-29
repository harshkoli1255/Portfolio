import React, { useLayoutEffect, useRef } from 'react';
import * as THREE from 'three';
// A single draw call for a collection of colored blocks. R3F owns/disposes the resources.
export default function VoxelBatch({ blocks, ...props }) {
  const ref = useRef();
  useLayoutEffect(() => {
    const transform = new THREE.Object3D();
    const color = new THREE.Color();
    blocks.forEach((block, i) => {
      transform.position.fromArray(block.p);
      transform.scale.fromArray(block.s || [1, 1, 1]);
      transform.rotation.set(0, block.r || 0, 0);
      transform.updateMatrix();
      ref.current.setMatrixAt(i, transform.matrix);
      ref.current.setColorAt(i, color.set(block.c));
    });
    ref.current.instanceMatrix.needsUpdate = true;
    if (ref.current.instanceColor) ref.current.instanceColor.needsUpdate = true;
    ref.current.computeBoundingSphere();
  }, [blocks]);
  return <instancedMesh ref={ref} args={[undefined, undefined, blocks.length]} castShadow receiveShadow {...props}>
    <boxGeometry /><meshStandardMaterial roughness={0.88} />
  </instancedMesh>;
}
