import React, { useRef, useMemo } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { ContactShadows } from '@react-three/drei';
import * as THREE from 'three';
import VoxelDeveloper from './DeveloperCharacter';
import Typography3D from './Typography3D';
import FloatingSculptures from './FloatingSculptures';

/**
 * Procedural Voxel Clouds
 * Floating cubic clouds drifting in the background sky
 */
function VoxelClouds() {
  const cloudsRef = useRef();

  const cloudBlocks = useMemo(() => {
    return [
      { pos: [-12, 6, -10], scale: [4.5, 0.6, 2.2] },
      { pos: [-9.5, 6.4, -9.8], scale: [3.2, 0.8, 1.8] },
      { pos: [8, 5.5, -12], scale: [5.2, 0.7, 2.5] },
      { pos: [10, 6.0, -11.6], scale: [3.6, 0.9, 2.0] },
      { pos: [-2, 7.2, -14], scale: [6.0, 0.8, 3.0] },
      { pos: [14, 4.8, -9], scale: [3.8, 0.6, 1.9] },
    ];
  }, []);

  useFrame((state) => {
    if (cloudsRef.current) {
      const t = state.clock.getElapsedTime();
      cloudsRef.current.position.x = Math.sin(t * 0.05) * 1.5;
    }
  });

  return (
    <group ref={cloudsRef}>
      {cloudBlocks.map((c, i) => (
        <mesh key={i} position={c.pos} scale={c.scale}>
          <boxGeometry args={[1, 1, 1]} />
          <meshStandardMaterial 
            color="#FFFFFF" 
            transparent 
            opacity={0.7} 
            roughness={1.0} 
          />
        </mesh>
      ))}
    </group>
  );
}

export default function SceneExperience({ scrollProgress = 0, chapter = 0, mousePos = { x: 0, y: 0 } }) {
  const { camera } = useThree();
  const sceneGroupRef = useRef();

  useFrame(() => {
    let targetCamX = mousePos.x * 0.35;
    let targetCamY = -mousePos.y * 0.25;
    let targetCamZ = 11;

    if (chapter === 1) { // About / Lore
      targetCamX += 1.4;
      targetCamY += -0.2;
      targetCamZ = 10.5;
    } else if (chapter === 2) { // Projects / Crafting
      targetCamX += -1.5;
      targetCamY += -0.4;
      targetCamZ = 10.8;
    } else if (chapter === 3) { // Open Source / Nether
      targetCamX += 1.2;
      targetCamY += 0.2;
      targetCamZ = 11.2;
    } else if (chapter === 4) { // Skills / Brewing
      targetCamX += -1.0;
      targetCamY += 0.4;
      targetCamZ = 10.6;
    } else if (chapter === 5) { // Contact / Beacon
      targetCamX += 0;
      targetCamY += 0.2;
      targetCamZ = 10.2;
    }

    camera.position.x = THREE.MathUtils.lerp(camera.position.x, targetCamX, 0.05);
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, targetCamY, 0.05);
    camera.position.z = THREE.MathUtils.lerp(camera.position.z, targetCamZ, 0.05);
    camera.lookAt(0, 0, 0);

    if (sceneGroupRef.current) {
      sceneGroupRef.current.rotation.y = THREE.MathUtils.lerp(
        sceneGroupRef.current.rotation.y,
        mousePos.x * 0.04,
        0.05
      );
      sceneGroupRef.current.rotation.x = THREE.MathUtils.lerp(
        sceneGroupRef.current.rotation.x,
        -mousePos.y * 0.03,
        0.05
      );
    }
  });

  return (
    <>
      {/* ================= MINECRAFT LIGHTING (RTX SUN & SKY) ================= */}
      {/* Warm Ambient Sunlight */}
      <ambientLight intensity={1.1} color="#FFFBF5" />

      {/* Primary Minecraft Directional Sun */}
      <directionalLight
        position={[7, 10, 8]}
        intensity={2.4}
        color="#FFF9E6"
        castShadow
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
        shadow-camera-far={25}
        shadow-camera-left={-8}
        shadow-camera-right={8}
        shadow-camera-top={8}
        shadow-camera-bottom={-8}
        shadow-bias={-0.0001}
      />

      {/* Sky Skylight Fill */}
      <directionalLight
        position={[-7, -3, -5]}
        intensity={0.8}
        color="#7DD3FC"
      />

      {/* Redstone & Torch Glow Bounce */}
      <pointLight
        position={[0, -3.5, 3]}
        intensity={1.2}
        color="#FDE047"
        distance={12}
      />

      {/* Voxel Clouds in the background */}
      <VoxelClouds />

      {/* ================= 3D MESH GROUP ================= */}
      <group ref={sceneGroupRef}>
        {/* Authentic 3D Voxel Developer Avatar (hidden below hero so he never peeks awkwardly behind text cards) */}
        {chapter === 0 && scrollProgress < 0.75 && (
          <VoxelDeveloper
            scrollProgress={scrollProgress}
            mousePos={mousePos}
          />
        )}

        {/* 3D Extruded Ore & Gem Typography "CREATIVE DEVELOPER" */}
        <Typography3D
          scrollProgress={scrollProgress}
          mousePos={mousePos}
        />

        {/* Floating Minecraft Voxel Blocks (Grass, Diamond Ore, Redstone, Crafting Table, Bookshelf, XP Orbs) */}
        <FloatingSculptures
          scrollProgress={scrollProgress}
          mousePos={mousePos}
        />

        {/* Contact Shadow Grounding */}
        <ContactShadows
          position={[0, -3.2, 0]}
          opacity={0.4}
          scale={16}
          blur={2.0}
          far={6}
          color="#1E1B4B"
        />
      </group>
    </>
  );
}
