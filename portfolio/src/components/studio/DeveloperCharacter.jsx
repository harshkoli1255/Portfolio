import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';

const torsoGeo = new RoundedBoxGeometry(0.62, 0.72, 0.38, 4, 0.14);
const headGeo = new RoundedBoxGeometry(0.46, 0.48, 0.44, 5, 0.18);

export default function DeveloperCharacter({ reducedMotion = false }) {
  const torsoRef = useRef();
  const headRef = useRef();
  const leftArmRef = useRef();
  const rightArmRef = useRef();

  useFrame((state) => {
    if (reducedMotion) return;
    const t = state.clock.getElapsedTime();

    if (torsoRef.current) {
      torsoRef.current.position.y = 0.88 + Math.sin(t * 1.8) * 0.012;
      torsoRef.current.rotation.x = 0.06 + Math.sin(t * 1.8) * 0.015;
    }
    if (headRef.current) {
      headRef.current.rotation.y = Math.sin(t * 0.7) * 0.08;
      headRef.current.rotation.x = 0.08 + Math.sin(t * 1.4) * 0.025;
    }
    if (leftArmRef.current) {
      leftArmRef.current.rotation.x = -0.78 + Math.sin(t * 7.5) * 0.05;
    }
    if (rightArmRef.current) {
      rightArmRef.current.rotation.x = -0.78 + Math.cos(t * 7.5) * 0.05;
    }
  });

  return (
    <group position={[0, 0.04, 0.72]} rotation={[0, Math.PI, 0]}>
      {/* Seated legs (Royal Blue trousers) */}
      <mesh position={[-0.16, 0.48, 0.16]} rotation={[Math.PI / 2 - 0.1, 0, 0]} castShadow>
        <capsuleGeometry args={[0.1, 0.34, 8, 16]} />
        <meshStandardMaterial color="#253D80" roughness={0.7} />
      </mesh>
      <mesh position={[0.16, 0.48, 0.16]} rotation={[Math.PI / 2 - 0.1, 0, 0]} castShadow>
        <capsuleGeometry args={[0.1, 0.34, 8, 16]} />
        <meshStandardMaterial color="#253D80" roughness={0.7} />
      </mesh>

      {/* Lower legs */}
      <mesh position={[-0.16, 0.24, 0.38]} castShadow>
        <capsuleGeometry args={[0.09, 0.32, 8, 16]} />
        <meshStandardMaterial color="#253D80" roughness={0.7} />
      </mesh>
      <mesh position={[0.16, 0.24, 0.38]} castShadow>
        <capsuleGeometry args={[0.09, 0.32, 8, 16]} />
        <meshStandardMaterial color="#253D80" roughness={0.7} />
      </mesh>

      {/* Sneakers */}
      <mesh position={[-0.16, 0.06, 0.44]} castShadow>
        <capsuleGeometry args={[0.08, 0.12, 8, 12]} />
        <meshStandardMaterial color="#FCF8F2" roughness={0.5} />
      </mesh>
      <mesh position={[0.16, 0.06, 0.44]} castShadow>
        <capsuleGeometry args={[0.08, 0.12, 8, 12]} />
        <meshStandardMaterial color="#FCF8F2" roughness={0.5} />
      </mesh>

      {/* Torso (Warm Studio Orange Hoodie) */}
      <group ref={torsoRef} position={[0, 0.88, 0]}>
        <mesh geometry={torsoGeo} castShadow receiveShadow>
          <meshStandardMaterial color="#FF8800" roughness={0.62} />
        </mesh>

        {/* Hoodie collar / neckband */}
        <mesh position={[0, 0.34, 0.02]} rotation={[Math.PI / 2, 0, 0]} castShadow>
          <torusGeometry args={[0.16, 0.055, 12, 24]} />
          <meshStandardMaterial color="#E06E00" roughness={0.65} />
        </mesh>

        {/* Left & Right Arms */}
        <group ref={leftArmRef} position={[-0.31, 0.16, 0.04]}>
          <mesh position={[0.02, -0.16, 0.14]} rotation={[0.45, 0, 0.14]} castShadow>
            <capsuleGeometry args={[0.085, 0.3, 8, 16]} />
            <meshStandardMaterial color="#FF8800" roughness={0.62} />
          </mesh>
          <mesh position={[0.06, -0.3, 0.32]} castShadow>
            <sphereGeometry args={[0.072, 16, 16]} />
            <meshStandardMaterial color="#D99B72" roughness={0.55} />
          </mesh>
        </group>

        <group ref={rightArmRef} position={[0.31, 0.16, 0.04]}>
          <mesh position={[-0.02, -0.16, 0.14]} rotation={[0.45, 0, -0.14]} castShadow>
            <capsuleGeometry args={[0.085, 0.3, 8, 16]} />
            <meshStandardMaterial color="#FF8800" roughness={0.62} />
          </mesh>
          <mesh position={[-0.06, -0.3, 0.32]} castShadow>
            <sphereGeometry args={[0.072, 16, 16]} />
            <meshStandardMaterial color="#D99B72" roughness={0.55} />
          </mesh>
        </group>

        {/* Head */}
        <group ref={headRef} position={[0, 0.62, 0.02]}>
          <mesh geometry={headGeo} castShadow>
            <meshStandardMaterial color="#D99B72" roughness={0.52} />
          </mesh>

          {/* Stylized dark hair */}
          <mesh position={[0, 0.17, -0.02]} castShadow>
            <sphereGeometry args={[0.25, 24, 18, 0, Math.PI * 2, 0, Math.PI * 0.6]} />
            <meshStandardMaterial color="#27271F" roughness={0.75} />
          </mesh>
          <mesh position={[0.04, 0.24, 0.12]} rotation={[0.3, 0.2, 0]} castShadow>
            <capsuleGeometry args={[0.08, 0.14, 8, 12]} />
            <meshStandardMaterial color="#27271F" roughness={0.75} />
          </mesh>

          {/* Eyes */}
          <mesh position={[-0.09, 0.02, 0.22]}>
            <sphereGeometry args={[0.028, 12, 12]} />
            <meshStandardMaterial color="#27271F" roughness={0.2} />
          </mesh>
          <mesh position={[0.09, 0.02, 0.22]}>
            <sphereGeometry args={[0.028, 12, 12]} />
            <meshStandardMaterial color="#27271F" roughness={0.2} />
          </mesh>

          {/* Glasses frames */}
          <mesh position={[-0.09, 0.02, 0.225]}>
            <torusGeometry args={[0.055, 0.009, 10, 24]} />
            <meshStandardMaterial color="#27271F" roughness={0.3} metalness={0.4} />
          </mesh>
          <mesh position={[0.09, 0.02, 0.225]}>
            <torusGeometry args={[0.055, 0.009, 10, 24]} />
            <meshStandardMaterial color="#27271F" roughness={0.3} metalness={0.4} />
          </mesh>
          <mesh position={[0, 0.02, 0.225]}>
            <boxGeometry args={[0.07, 0.012, 0.012]} />
            <meshStandardMaterial color="#27271F" roughness={0.3} metalness={0.4} />
          </mesh>

          {/* Studio Headphones */}
          <mesh position={[0, 0.04, 0]} rotation={[0, Math.PI / 2, 0]}>
            <torusGeometry args={[0.255, 0.022, 10, 28, Math.PI]} />
            <meshStandardMaterial color="#253D80" roughness={0.4} />
          </mesh>
          <mesh position={[-0.25, 0.01, 0]} rotation={[0, 0, Math.PI / 2]} castShadow>
            <cylinderGeometry args={[0.075, 0.075, 0.05, 18]} />
            <meshStandardMaterial color="#F9D65C" roughness={0.4} />
          </mesh>
          <mesh position={[0.25, 0.01, 0]} rotation={[0, 0, Math.PI / 2]} castShadow>
            <cylinderGeometry args={[0.075, 0.075, 0.05, 18]} />
            <meshStandardMaterial color="#F9D65C" roughness={0.4} />
          </mesh>
        </group>
      </group>
    </group>
  );
}
