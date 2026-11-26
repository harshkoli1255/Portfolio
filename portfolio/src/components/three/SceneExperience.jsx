import React, { useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { ContactShadows } from '@react-three/drei';
import * as THREE from 'three';
import DeveloperCharacter from './DeveloperCharacter';
import Typography3D from './Typography3D';
import FloatingSculptures from './FloatingSculptures';

export default function SceneExperience({ scrollProgress = 0, chapter = 0, mousePos = { x: 0, y: 0 } }) {
  const { camera } = useThree();
  const sceneGroupRef = useRef();

  useFrame((state) => {
    // Smooth camera choreography across chapters:
    // Chapter 0 (Hero): Centered at [0, 0, 11]
    // Chapter 1 (About): Slight pan right to let editorial text breathe on the left [1.2, 0, 10.5]
    // Chapter 2 (Projects): Pan left [-1.2, -0.5, 10.2]
    // Chapter 3 (Open Source): Pull back slightly for orbit view [0, -0.3, 11.2]
    // Chapter 4 (Skills): Lift camera [0.8, 0.4, 10.5]
    // Chapter 5 (Contact): Warm center-up perspective [0, 0.2, 10]

    let targetCamX = mousePos.x * 0.4;
    let targetCamY = -mousePos.y * 0.3;
    let targetCamZ = 11;

    if (chapter === 1) { // About
      targetCamX += 1.4;
      targetCamY += -0.2;
      targetCamZ = 10.5;
    } else if (chapter === 2) { // Projects
      targetCamX += -1.5;
      targetCamY += -0.4;
      targetCamZ = 10.8;
    } else if (chapter === 3) { // Open Source
      targetCamX += 1.2;
      targetCamY += 0.2;
      targetCamZ = 11.2;
    } else if (chapter === 4) { // Skills
      targetCamX += -1.0;
      targetCamY += 0.4;
      targetCamZ = 10.6;
    } else if (chapter === 5) { // Contact
      targetCamX += 0;
      targetCamY += 0.2;
      targetCamZ = 10.2;
    }

    camera.position.x = THREE.MathUtils.lerp(camera.position.x, targetCamX, 0.05);
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, targetCamY, 0.05);
    camera.position.z = THREE.MathUtils.lerp(camera.position.z, targetCamZ, 0.05);
    camera.lookAt(0, 0, 0);

    // Subtle gentle tilt on main group
    if (sceneGroupRef.current) {
      sceneGroupRef.current.rotation.y = THREE.MathUtils.lerp(
        sceneGroupRef.current.rotation.y,
        mousePos.x * 0.05,
        0.05
      );
      sceneGroupRef.current.rotation.x = THREE.MathUtils.lerp(
        sceneGroupRef.current.rotation.x,
        -mousePos.y * 0.04,
        0.05
      );
    }
  });

  return (
    <>
      {/* ================= LIGHTING SETUP ================= */}
      {/* Warm Ambient Base */}
      <ambientLight intensity={1.15} color="#FFFBF5" />

      {/* Primary Key Sun Light (Soft warm directional shadow caster) */}
      <directionalLight
        position={[6, 9, 8]}
        intensity={2.2}
        color="#FFFDF7"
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

      {/* Secondary Cool Fill Light */}
      <directionalLight
        position={[-8, -3, -5]}
        intensity={0.9}
        color="#BAE6FD"
      />

      {/* Warm Rim / Bounce Light from underneath */}
      <pointLight
        position={[0, -4, 4]}
        intensity={1.2}
        color="#FDE2D2"
        distance={15}
      />

      {/* Overhead Soft Accent Accent Light */}
      <pointLight
        position={[0, 6, 2]}
        intensity={0.8}
        color="#DDD6FE"
        distance={12}
      />

      {/* ================= 3D MESH GROUP ================= */}
      <group ref={sceneGroupRef}>
        {/* Stylized Clay 3D Developer Character */}
        <DeveloperCharacter
          scrollProgress={scrollProgress}
          mousePos={mousePos}
        />

        {/* Oversized Expressive 3D Typography "CREATIVE DEVELOPER" */}
        <Typography3D
          scrollProgress={scrollProgress}
          mousePos={mousePos}
        />

        {/* Playful Floating 3D Geometric Sculptures */}
        <FloatingSculptures
          scrollProgress={scrollProgress}
          mousePos={mousePos}
        />

        {/* Contact Shadows grounding the character and lower elements */}
        <ContactShadows
          position={[0, -3.2, 0]}
          opacity={0.35}
          scale={16}
          blur={2.4}
          far={6}
          color="#3B1C24"
        />
      </group>
    </>
  );
}
