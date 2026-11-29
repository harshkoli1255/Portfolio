import React, { useMemo, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';

const ROUTE_PRESETS = {
  '/': { cam: [0, 0.15, 7.0], rotSpeed: 0.2, scale: 1.0 },
  '/about': { cam: [-1.4, 0.5, 7.8], rotSpeed: 0.14, scale: 0.85 },
  '/work': { cam: [1.5, -0.25, 7.6], rotSpeed: 0.17, scale: 0.9 },
  '/open-source': { cam: [0, 1.0, 8.0], rotSpeed: 0.15, scale: 0.85 },
  '/skills': { cam: [-1.2, -0.4, 7.8], rotSpeed: 0.18, scale: 0.85 },
  '/blog': { cam: [1.0, 0.7, 8.2], rotSpeed: 0.12, scale: 0.8 },
  '/contact': { cam: [0, -0.15, 7.4], rotSpeed: 0.14, scale: 0.92 },
};

function ParticleField({ count = 240, reducedMotion }) {
  const pointsRef = useRef();

  const { positions, colors } = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);
    const palette = [
      new THREE.Color('#38BDF8'),
      new THREE.Color('#34D399'),
      new THREE.Color('#A78BFA'),
      new THREE.Color('#FBBF24'),
      new THREE.Color('#FB7185'),
    ];
    for (let i = 0; i < count; i++) {
      const r = 3.6 + ((i * 73) % 100) * 0.055;
      const theta = i * 2.39996;
      const phi = Math.acos(1 - (2 * (i + 0.5)) / count);
      pos[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      pos[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta) * 0.7;
      pos[i * 3 + 2] = r * Math.cos(phi);

      const c = palette[i % palette.length];
      col[i * 3] = c.r;
      col[i * 3 + 1] = c.g;
      col[i * 3 + 2] = c.b;
    }
    return { positions: pos, colors: col };
  }, [count]);

  useFrame(({ clock }) => {
    if (reducedMotion || !pointsRef.current) return;
    pointsRef.current.rotation.y = clock.elapsedTime * 0.03;
    pointsRef.current.rotation.x = Math.sin(clock.elapsedTime * 0.07) * 0.06;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-color" args={[colors, 3]} />
      </bufferGeometry>
      <pointsMaterial size={0.048} vertexColors transparent opacity={0.85} sizeAttenuation />
    </points>
  );
}

export default function StudioScene({ route = '/', mousePos = { x: 0, y: 0 }, reducedMotion = false }) {
  const { camera } = useThree();
  const groupRef = useRef();
  const knotRef = useRef();
  const ring1Ref = useRef();
  const ring2Ref = useRef();
  const ring3Ref = useRef();
  const targetCam = useRef(new THREE.Vector3(0, 0.15, 7.0));

  const preset = ROUTE_PRESETS[route] || ROUTE_PRESETS['/'];

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const damp = reducedMotion ? 1 : 1 - Math.exp(-dt * 4);

    targetCam.current.set(
      preset.cam[0] + mousePos.x * 0.4,
      preset.cam[1] - mousePos.y * 0.25,
      preset.cam[2]
    );
    camera.position.lerp(targetCam.current, damp);
    camera.lookAt(0, 0, 0);

    if (groupRef.current) {
      const s = THREE.MathUtils.lerp(groupRef.current.scale.x, preset.scale, damp);
      groupRef.current.scale.setScalar(s);
      groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, mousePos.x * 0.18, damp);
      groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, -mousePos.y * 0.14, damp);
    }

    if (reducedMotion) return;

    const t = state.clock.elapsedTime;
    if (knotRef.current) {
      knotRef.current.rotation.y += dt * preset.rotSpeed;
      knotRef.current.rotation.x = Math.sin(t * 0.3) * 0.24;
    }
    if (ring1Ref.current) ring1Ref.current.rotation.z += dt * 0.16;
    if (ring2Ref.current) ring2Ref.current.rotation.z -= dt * 0.12;
    if (ring3Ref.current) ring3Ref.current.rotation.y += dt * 0.1;
  });

  return (
    <>
      <ambientLight intensity={0.75} color="#E0F2FE" />
      <hemisphereLight args={['#38BDF8', '#4C1D95', 1.2]} />
      <directionalLight position={[5, 7, 5]} intensity={3.2} color="#F8FAFC" />
      <directionalLight position={[-6, 3, 4]} intensity={2.8} color="#06B6D4" />
      <directionalLight position={[4, -5, 3]} intensity={2.5} color="#EC4899" />
      <pointLight position={[0, 2.5, 3.5]} intensity={2.2} color="#34D399" distance={12} />
      <pointLight position={[-3, -2, 3]} intensity={1.8} color="#FBBF24" distance={12} />

      <group ref={groupRef} position={route === '/' ? [1.85, 0, 0] : [0, 0, 0]}>
        {/* Luminous Jewel-Toned Iridescent Sculpture */}
        <mesh ref={knotRef}>
          <torusKnotGeometry args={[1.05, 0.34, 220, 36, 2, 3]} />
          <meshPhysicalMaterial
            color="#2563EB"
            emissive="#1E1B4B"
            emissiveIntensity={0.45}
            metalness={0.65}
            roughness={0.14}
            clearcoat={1.0}
            clearcoatRoughness={0.08}
            iridescence={1.0}
            iridescenceIOR={1.5}
            iridescenceThicknessRange={[200, 650]}
            sheen={1.0}
            sheenColor="#34D399"
          />
        </mesh>

        {/* Precision Colorful Orbital Rings + Satellites */}
        <group ref={ring1Ref} rotation={[Math.PI * 0.36, 0.25, 0]}>
          <mesh>
            <torusGeometry args={[2.15, 0.018, 16, 128]} />
            <meshStandardMaterial color="#38BDF8" emissive="#38BDF8" emissiveIntensity={0.7} />
          </mesh>
          <mesh position={[2.15, 0, 0]}>
            <sphereGeometry args={[0.085, 16, 16]} />
            <meshStandardMaterial color="#38BDF8" emissive="#38BDF8" emissiveIntensity={1.2} />
          </mesh>
        </group>

        <group ref={ring2Ref} rotation={[-Math.PI * 0.32, -0.35, 0.4]}>
          <mesh>
            <torusGeometry args={[2.55, 0.015, 16, 128]} />
            <meshStandardMaterial color="#C084FC" emissive="#A855F7" emissiveIntensity={0.65} />
          </mesh>
          <mesh position={[-2.55, 0, 0]}>
            <sphereGeometry args={[0.08, 16, 16]} />
            <meshStandardMaterial color="#F472B6" emissive="#EC4899" emissiveIntensity={1.2} />
          </mesh>
        </group>

        <group ref={ring3Ref} rotation={[Math.PI * 0.5, 0.15, 0]}>
          <mesh>
            <torusGeometry args={[2.95, 0.012, 16, 128]} />
            <meshStandardMaterial color="#34D399" emissive="#10B981" emissiveIntensity={0.6} />
          </mesh>
          <mesh position={[0, 2.95, 0]}>
            <sphereGeometry args={[0.075, 16, 16]} />
            <meshStandardMaterial color="#FBBF24" emissive="#F59E0B" emissiveIntensity={1.2} />
          </mesh>
        </group>

        <ParticleField reducedMotion={reducedMotion} />
      </group>
    </>
  );
}
