import React, { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

/**
 * Procedural Floating Sky Island with Grass Top & Cascading Waterfall
 */
function FloatingSkyIsland({ position = [0, 0, 0], scale = 1, rotationSpeed = 0.05 }) {
  const islandRef = useRef();
  const waterfallRef = useRef();

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (islandRef.current) {
      islandRef.current.position.y = position[1] + Math.sin(t * 0.8 + position[0]) * 0.25;
    }
    if (waterfallRef.current) {
      // Flowing waterfall animation
      waterfallRef.current.position.y = -1.2 + ((t * 2) % 0.8);
    }
  });

  return (
    <group ref={islandRef} position={position} scale={scale}>
      {/* Grassy Island Surface (Stepped Voxel Block) */}
      <mesh position={[0, 0, 0]}>
        <boxGeometry args={[4.2, 0.8, 3.2]} />
        <meshStandardMaterial color="#4D7C0F" roughness={0.9} />
      </mesh>

      {/* Dirt & Stone Sub-layer */}
      <mesh position={[0, -0.6, 0]}>
        <boxGeometry args={[3.6, 0.8, 2.6]} />
        <meshStandardMaterial color="#78350F" roughness={1.0} />
      </mesh>

      {/* Deepslate Bedrock Bottom Tip */}
      <mesh position={[0, -1.2, 0]}>
        <boxGeometry args={[2.2, 0.8, 1.8]} />
        <meshStandardMaterial color="#334155" roughness={1.0} />
      </mesh>

      {/* Small Crystal / Ore Outcrop on the cliff */}
      <mesh position={[1.4, 0.6, 0.8]}>
        <boxGeometry args={[0.6, 0.8, 0.6]} />
        <meshStandardMaterial color="#00F0FF" emissive="#00F0FF" emissiveIntensity={0.6} />
      </mesh>

      {/* Small Tree on the island */}
      <group position={[-1.0, 0.4, -0.5]}>
        {/* Trunk */}
        <mesh position={[0, 0.6, 0]}>
          <boxGeometry args={[0.4, 1.2, 0.4]} />
          <meshStandardMaterial color="#5C3317" />
        </mesh>
        {/* Sakura / Autumn Foliage */}
        <mesh position={[0, 1.5, 0]}>
          <boxGeometry args={[1.6, 1.2, 1.6]} />
          <meshStandardMaterial color="#FB7185" roughness={0.8} />
        </mesh>
      </group>

      {/* Cascading Waterfall */}
      <group position={[0.8, -0.2, 1.6]}>
        <mesh ref={waterfallRef}>
          <boxGeometry args={[0.7, 2.2, 0.2]} />
          <meshStandardMaterial 
            color="#38BDF8" 
            emissive="#0284C7" 
            emissiveIntensity={0.4} 
            transparent 
            opacity={0.85} 
          />
        </mesh>
      </group>
    </group>
  );
}

/**
 * Starfield with twinkling celestial particles
 */
function TwinklingStarfield() {
  const pointsRef = useRef();

  const [positions, colors] = useMemo(() => {
    const count = 300;
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);

    const palette = [
      new THREE.Color('#FFFFFF'),
      new THREE.Color('#BAE6FD'),
      new THREE.Color('#FDE68A'),
      new THREE.Color('#E9D5FF'),
      new THREE.Color('#6EE7B7'),
    ];

    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 55;
      pos[i * 3 + 1] = Math.random() * 25 - 4;
      pos[i * 3 + 2] = -18 - Math.random() * 15;

      const c = palette[Math.floor(Math.random() * palette.length)];
      col[i * 3] = c.r;
      col[i * 3 + 1] = c.g;
      col[i * 3 + 2] = c.b;
    }
    return [pos, col];
  }, []);

  useFrame((state) => {
    if (pointsRef.current) {
      const t = state.clock.getElapsedTime();
      pointsRef.current.rotation.y = t * 0.005;
    }
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
        <bufferAttribute
          attach="attributes-color"
          args={[colors, 3]}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.16}
        vertexColors
        transparent
        opacity={0.85}
        sizeAttenuation
      />
    </points>
  );
}

/**
 * Luminous Celestial Moon
 */
function CelestialMoon() {
  const moonRef = useRef();

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (moonRef.current) {
      moonRef.current.position.y = 7.0 + Math.sin(t * 0.3) * 0.15;
    }
  });

  return (
    <group ref={moonRef} position={[0, 7.0, -22]}>
      {/* Outer Divine Glow Halo */}
      <mesh scale={[1.15, 1.15, 1.15]}>
        <sphereGeometry args={[4.2, 32, 32]} />
        <meshBasicMaterial
          color="#93C5FD"
          transparent
          opacity={0.18}
          side={THREE.BackSide}
        />
      </mesh>

      {/* Main Celestial Moon Sphere */}
      <mesh>
        <sphereGeometry args={[3.8, 32, 32]} />
        <meshStandardMaterial
          color="#F8FAFC"
          emissive="#BAE6FD"
          emissiveIntensity={0.65}
          roughness={0.9}
        />
      </mesh>
    </group>
  );
}

/**
 * Composite Celestial Sky Environment
 */
export default function CelestialSky() {
  return (
    <group>
      {/* Background Starfield */}
      <TwinklingStarfield />

      {/* Luminous Glowing Moon */}
      <CelestialMoon />

      {/* Left Floating Sky Island with Sakura Tree & Waterfall */}
      <FloatingSkyIsland 
        position={[-9.5, 2.2, -14]} 
        scale={1.05} 
      />

      {/* Right Floating Sky Island with Crystal Citadel & Waterfall */}
      <FloatingSkyIsland 
        position={[10.5, 1.8, -15]} 
        scale={0.95} 
      />
    </group>
  );
}
