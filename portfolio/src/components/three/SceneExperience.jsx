import React, { useRef, useMemo, useEffect } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { ContactShadows, OrbitControls } from '@react-three/drei';
import * as THREE from 'three';
import VoxelDeveloper from './DeveloperCharacter';
import Typography3D from './Typography3D';
import FloatingSculptures from './FloatingSculptures';
import VoxelTerrain from './VoxelTerrain';
import LivingProjectStructures from './LivingProjectStructures';

/**
 * Procedural Voxel Clouds
 * Floating cubic clouds drifting in the background sky
 */
function VoxelClouds({ isNight = true, quality = 'balanced' }) {
  const cloudsRef = useRef();

  const cloudBlocks = useMemo(() => {
    const blocks = [
      { pos: [-12, 6, -10], scale: [4.5, 0.6, 2.2] },
      { pos: [-9.5, 6.4, -9.8], scale: [3.2, 0.8, 1.8] },
      { pos: [8, 5.5, -12], scale: [5.2, 0.7, 2.5] },
      { pos: [10, 6.0, -11.6], scale: [3.6, 0.9, 2.0] },
      { pos: [-2, 7.2, -14], scale: [6.0, 0.8, 3.0] },
      { pos: [14, 4.8, -9], scale: [3.8, 0.6, 1.9] },
    ];
    return quality === 'performance' ? blocks.slice(0, 3) : blocks;
  }, [quality]);

  useFrame((state) => {
    if (cloudsRef.current && quality !== 'performance') {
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
            color={isNight ? '#CBD5E1' : '#FFFFFF'}
            transparent
            opacity={isNight ? 0.55 : 0.85}
            roughness={1.0}
          />
        </mesh>
      ))}
    </group>
  );
}

export default function SceneExperience({
  scrollProgress = 0,
  chapter = 0,
  mousePos = { x: 0, y: 0 },
  isNight = true,
  quality = 'balanced',
  exploreMode = false,
  projects = [],
  onSelectProject,
}) {
  const { camera } = useThree();
  const sceneGroupRef = useRef();
  const keysPressed = useRef({});

  useEffect(() => {
    if (!exploreMode) return;
    const onKeyDown = (e) => {
      keysPressed.current[e.code] = true;
    };
    const onKeyUp = (e) => {
      keysPressed.current[e.code] = false;
    };
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
      keysPressed.current = {};
    };
  }, [exploreMode]);

  useFrame((_, delta) => {
    if (exploreMode) {
      // Interactive WASD / Arrow Key movement in Explore World Mode
      const speed = Math.min(delta, 0.05) * 6;
      const keys = keysPressed.current;
      if (keys.KeyW || keys.ArrowUp) camera.position.z -= speed;
      if (keys.KeyS || keys.ArrowDown) camera.position.z += speed;
      if (keys.KeyA || keys.ArrowLeft) camera.position.x -= speed;
      if (keys.KeyD || keys.ArrowRight) camera.position.x += speed;
      return;
    }

    let targetCamX = mousePos.x * 0.35;
    let targetCamY = -mousePos.y * 0.25;
    let targetCamZ = 11;

    if (chapter === 1) {
      targetCamX += 1.4;
      targetCamY += -0.2;
      targetCamZ = 10.5;
    } else if (chapter === 2) {
      targetCamX += -1.5;
      targetCamY += -0.4;
      targetCamZ = 10.8;
    } else if (chapter === 3) {
      targetCamX += 1.2;
      targetCamY += 0.2;
      targetCamZ = 11.2;
    } else if (chapter === 4) {
      targetCamX += -1.0;
      targetCamY += 0.4;
      targetCamZ = 10.6;
    } else if (chapter >= 5) {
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
      <fog attach="fog" args={[isNight ? '#0D1321' : '#DBEAFE', 14, 34]} />

      {/* ================= DAY / NIGHT LIGHTING ================= */}
      <ambientLight intensity={isNight ? 0.9 : 1.35} color={isNight ? '#CBD5E1' : '#FFFBF5'} />

      <directionalLight
        position={[7, 10, 8]}
        intensity={isNight ? 1.8 : 2.6}
        color={isNight ? '#93C5FD' : '#FFF9E6'}
        castShadow={quality !== 'performance'}
        shadow-mapSize-width={quality === 'cinematic' ? 1024 : 512}
        shadow-mapSize-height={quality === 'cinematic' ? 1024 : 512}
        shadow-camera-far={25}
        shadow-camera-left={-8}
        shadow-camera-right={8}
        shadow-camera-top={8}
        shadow-camera-bottom={-8}
        shadow-bias={-0.0001}
      />

      <directionalLight
        position={[-7, -3, -5]}
        intensity={isNight ? 0.7 : 0.9}
        color={isNight ? '#64DDE5' : '#BAE6FD'}
      />

      <pointLight
        position={[0, -3.5, 3]}
        intensity={isNight ? 1.4 : 0.6}
        color={isNight ? '#FFD58A' : '#FDE047'}
        distance={14}
      />

      {exploreMode && (
        <OrbitControls
          makeDefault
          enableDamping
          dampingFactor={0.08}
          maxDistance={22}
          minDistance={5}
        />
      )}

      {/* Voxel Clouds in the background */}
      <VoxelClouds isNight={isNight} quality={quality} />

      {/* Instanced Procedural Voxel Terrain Island + Water + Bridge + Tree */}
      <VoxelTerrain isNight={isNight} quality={quality} visible={exploreMode || chapter >= 2} />

      {/* Living World Project Structures (Explore Mode) */}
      <LivingProjectStructures
        projects={projects}
        exploreMode={exploreMode}
        onSelectProject={onSelectProject}
      />

      {/* ================= 3D MESH GROUP ================= */}
      <group ref={sceneGroupRef}>
        {(exploreMode || (chapter === 0 && scrollProgress < 0.75)) && (
          <VoxelDeveloper
            scrollProgress={exploreMode ? 0 : scrollProgress}
            mousePos={mousePos}
          />
        )}

        {exploreMode && (
          <Typography3D
            scrollProgress={0}
            mousePos={mousePos}
          />
        )}

        <FloatingSculptures
          scrollProgress={scrollProgress}
          mousePos={mousePos}
        />

        {quality !== 'performance' && (
          <ContactShadows
            position={[0, -3.2, 0]}
            opacity={0.35}
            scale={16}
            blur={2.0}
            far={6}
            color="#1E1B4B"
          />
        )}
      </group>
    </>
  );
}
