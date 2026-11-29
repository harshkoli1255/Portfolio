import React, { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { createGableRoofGeometry, createRoundedWallGeometry, TOWN_COLORS } from '../TownMaterials';

export function StreetLamp({ position = [0, 0, 0], lampIntensityRef }) {
  const bulbMatRef = useRef();

  useFrame(() => {
    const val = lampIntensityRef?.current ?? 0;
    if (bulbMatRef.current) {
      bulbMatRef.current.emissiveIntensity = 0.25 + val * 2.4;
    }
  });

  return (
    <group position={position}>
      <mesh position={[0, 0.58, 0]} castShadow>
        <cylinderGeometry args={[0.04, 0.06, 1.15, 8]} />
        <meshStandardMaterial color={TOWN_COLORS.forest} roughness={0.7} metalness={0.2} />
      </mesh>
      <mesh position={[0, 1.2, 0]}>
        <sphereGeometry args={[0.13, 12, 12]} />
        <meshStandardMaterial
          ref={bulbMatRef}
          color={TOWN_COLORS.sunshine}
          emissive="#FFBE6B"
          emissiveIntensity={0.25}
          roughness={0.35}
        />
      </mesh>
    </group>
  );
}

export function DeveloperCottage({ windowGlowRef }) {
  const wallGeo = useMemo(() => createRoundedWallGeometry(2.9, 1.6, 2.4, 0.16), []);
  const roofGeo = useMemo(() => createGableRoofGeometry(3.35, 1.18, 2.75), []);
  const winMatRef = useRef();
  const screenMatRef = useRef();

  useFrame(() => {
    const glow = windowGlowRef?.current ?? 0.25;
    if (winMatRef.current) {
      winMatRef.current.emissiveIntensity = 0.3 + glow * 1.1;
    }
    if (screenMatRef.current) {
      screenMatRef.current.emissiveIntensity = 0.5 + glow * 0.8;
    }
  });

  return (
    <group position={[-9.0, 0, 5.2]} rotation={[0, 0.35, 0]} name="builders-home">
      {/* Main cottage walls */}
      <mesh geometry={wallGeo} castShadow receiveShadow>
        <meshStandardMaterial color={TOWN_COLORS.creamWall} roughness={0.86} />
      </mesh>
      {/* Terracotta gabled roof */}
      <mesh geometry={roofGeo} position={[0, 1.56, 0]} castShadow>
        <meshStandardMaterial color={TOWN_COLORS.terracotta} roughness={0.82} />
      </mesh>
      {/* Chimney */}
      <mesh position={[0.85, 2.3, -0.45]} castShadow>
        <boxGeometry args={[0.34, 0.78, 0.34]} />
        <meshStandardMaterial color="#B96550" roughness={0.9} />
      </mesh>
      {/* Front door with brass handle */}
      <mesh position={[-0.65, 0.48, 1.23]} castShadow>
        <boxGeometry args={[0.52, 0.94, 0.08]} />
        <meshStandardMaterial color={TOWN_COLORS.forest} roughness={0.8} />
      </mesh>
      <mesh position={[-0.48, 0.48, 1.28]}>
        <sphereGeometry args={[0.035, 8, 8]} />
        <meshStandardMaterial color={TOWN_COLORS.sunshine} roughness={0.4} metalness={0.4} />
      </mesh>

      {/* Wide architectural bay window with visible miniature workstation */}
      <group position={[0.55, 0.82, 1.22]}>
        {/* Window frame */}
        <mesh>
          <boxGeometry args={[1.18, 0.78, 0.08]} />
          <meshStandardMaterial color={TOWN_COLORS.wood} roughness={0.85} />
        </mesh>
        {/* Warm glowing interior backdrop */}
        <mesh position={[0, 0, 0.02]}>
          <boxGeometry args={[1.06, 0.66, 0.05]} />
          <meshStandardMaterial
            ref={winMatRef}
            color={TOWN_COLORS.sunshine}
            emissive="#FFCF70"
            emissiveIntensity={0.4}
            roughness={0.35}
          />
        </mesh>
        {/* Miniature desk & glowing monitor silhouette */}
        <mesh position={[0, -0.22, 0.1]} castShadow>
          <boxGeometry args={[0.96, 0.07, 0.24]} />
          <meshStandardMaterial color={TOWN_COLORS.woodLight} roughness={0.82} />
        </mesh>
        <mesh position={[-0.12, -0.02, 0.09]} castShadow>
          <boxGeometry args={[0.36, 0.24, 0.04]} />
          <meshStandardMaterial
            ref={screenMatRef}
            color="#4164AD"
            emissive="#7EC4EC"
            emissiveIntensity={0.6}
            roughness={0.3}
          />
        </mesh>
        {/* Potted plant on windowsill */}
        <mesh position={[0.34, -0.1, 0.1]} castShadow>
          <cylinderGeometry args={[0.06, 0.05, 0.12, 8]} />
          <meshStandardMaterial color={TOWN_COLORS.terracotta} roughness={0.85} />
        </mesh>
        <mesh position={[0.34, 0.02, 0.1]} castShadow>
          <dodecahedronGeometry args={[0.09, 0]} />
          <meshStandardMaterial color={TOWN_COLORS.forest} roughness={0.85} />
        </mesh>
      </group>

      {/* Outdoor wooden bench */}
      <group position={[-1.9, 0, 0.6]}>
        <mesh position={[0, 0.22, 0]} castShadow>
          <boxGeometry args={[0.35, 0.08, 0.85]} />
          <meshStandardMaterial color={TOWN_COLORS.woodLight} roughness={0.85} />
        </mesh>
        <mesh position={[-0.14, 0.38, 0]} castShadow>
          <boxGeometry args={[0.06, 0.24, 0.85]} />
          <meshStandardMaterial color={TOWN_COLORS.wood} roughness={0.85} />
        </mesh>
      </group>

      {/* Wooden picket fence along front garden */}
      {[-1.3, -0.95, 0.2, 0.55, 0.9, 1.25].map((fx, idx) => (
        <mesh key={idx} position={[fx, 0.22, 1.72]} castShadow>
          <boxGeometry args={[0.08, 0.44, 0.05]} />
          <meshStandardMaterial color={TOWN_COLORS.creamWall} roughness={0.88} />
        </mesh>
      ))}
      <mesh position={[0.72, 0.26, 1.72]} castShadow>
        <boxGeometry args={[1.2, 0.06, 0.04]} />
        <meshStandardMaterial color={TOWN_COLORS.creamWall} roughness={0.88} />
      </mesh>

      {/* Mailbox */}
      <group position={[-1.6, 0, 1.6]}>
        <mesh position={[0, 0.28, 0]} castShadow>
          <cylinderGeometry args={[0.04, 0.04, 0.56, 8]} />
          <meshStandardMaterial color={TOWN_COLORS.wood} roughness={0.9} />
        </mesh>
        <mesh position={[0, 0.58, 0]} castShadow>
          <boxGeometry args={[0.26, 0.18, 0.34]} />
          <meshStandardMaterial color={TOWN_COLORS.roofBlue} roughness={0.75} />
        </mesh>
      </group>
    </group>
  );
}

export function EngineeringWorkshop({ reducedMotion = false, windowGlowRef }) {
  const wallGeo = useMemo(() => createRoundedWallGeometry(3.3, 1.75, 2.5, 0.14), []);
  const roofGeo = useMemo(() => createGableRoofGeometry(3.65, 1.08, 2.8), []);
  const gearRef = useRef();
  const winMatRef = useRef();

  useFrame((_, delta) => {
    if (!reducedMotion && gearRef.current) {
      gearRef.current.rotation.z += delta * 0.7;
    }
    if (winMatRef.current) {
      winMatRef.current.emissiveIntensity = 0.25 + (windowGlowRef?.current ?? 0.2) * 1.0;
    }
  });

  return (
    <group position={[10.0, 0, 2.0]} rotation={[0, -0.45, 0]} name="engineering-workshop">
      <mesh geometry={wallGeo} castShadow receiveShadow>
        <meshStandardMaterial color="#F2E7D3" roughness={0.86} />
      </mesh>
      <mesh geometry={roofGeo} position={[0, 1.7, 0]} castShadow>
        <meshStandardMaterial color={TOWN_COLORS.roofBlue} roughness={0.8} />
      </mesh>
      {/* Rotating rooftop gear */}
      <mesh ref={gearRef} position={[0, 2.48, 1.42]} castShadow>
        <torusGeometry args={[0.34, 0.085, 8, 12]} />
        <meshStandardMaterial color={TOWN_COLORS.sunshine} roughness={0.45} metalness={0.25} />
      </mesh>

      {/* Wide workshop bay window */}
      <mesh position={[0, 0.9, 1.28]}>
        <boxGeometry args={[1.85, 0.8, 0.08]} />
        <meshStandardMaterial
          ref={winMatRef}
          color={TOWN_COLORS.sunshine}
          emissive="#FFD57E"
          emissiveIntensity={0.35}
          roughness={0.3}
        />
      </mesh>

      {/* Outdoor engineering workbench + dual monitors */}
      <group position={[-2.1, 0, 0.65]}>
        <mesh position={[0, 0.36, 0]} castShadow>
          <boxGeometry args={[1.05, 0.72, 0.65]} />
          <meshStandardMaterial color={TOWN_COLORS.woodLight} roughness={0.82} />
        </mesh>
        <mesh position={[-0.22, 0.88, -0.1]} castShadow>
          <boxGeometry args={[0.38, 0.26, 0.05]} />
          <meshStandardMaterial color={TOWN_COLORS.roofBlue} emissive="#6BBBE8" emissiveIntensity={0.35} />
        </mesh>
        <mesh position={[0.22, 0.86, -0.05]} rotation={[0, -0.2, 0]} castShadow>
          <boxGeometry args={[0.32, 0.22, 0.05]} />
          <meshStandardMaterial color={TOWN_COLORS.forest} emissive="#9CCB81" emissiveIntensity={0.3} />
        </mesh>
      </group>

      {/* Server rack & database cylinders beside workshop */}
      <group position={[2.05, 0, 0.45]}>
        <mesh position={[0, 0.55, 0]} castShadow>
          <boxGeometry args={[0.55, 1.1, 0.55]} />
          <meshStandardMaterial color={TOWN_COLORS.forest} roughness={0.75} />
        </mesh>
        {[0.3, 0.55, 0.8].map((ly, idx) => (
          <mesh key={idx} position={[0.16, ly, 0.29]}>
            <sphereGeometry args={[0.04, 8, 8]} />
            <meshStandardMaterial color="#9CCB81" emissive="#9CCB81" emissiveIntensity={0.9} />
          </mesh>
        ))}
        {/* Database cylinder stack */}
        <mesh position={[0.62, 0.32, 0.1]} castShadow>
          <cylinderGeometry args={[0.22, 0.22, 0.64, 14]} />
          <meshStandardMaterial color={TOWN_COLORS.roofBlue} roughness={0.6} />
        </mesh>
      </group>
    </group>
  );
}

export function CollaborationBridge({ reducedMotion = false }) {
  const arcRef = useRef();
  const pavWallGeo = useMemo(() => createRoundedWallGeometry(1.7, 1.25, 1.5, 0.12), []);
  const pavRoofGeo = useMemo(() => createGableRoofGeometry(1.95, 0.65, 1.75), []);

  useFrame((state) => {
    if (reducedMotion || !arcRef.current) return;
    arcRef.current.position.y = 1.48 + Math.sin(state.clock.elapsedTime * 1.8) * 0.06;
  });

  return (
    <group position={[0.5, 0, -10.8]} name="collaboration-bridge">
      {/* Bridge deck */}
      <mesh position={[0, 0.44, 0]} castShadow receiveShadow>
        <boxGeometry args={[2.05, 0.22, 3.8]} />
        <meshStandardMaterial color={TOWN_COLORS.woodLight} roughness={0.85} />
      </mesh>
      {/* Side railings */}
      <mesh position={[-0.95, 0.76, 0]} castShadow>
        <boxGeometry args={[0.1, 0.44, 3.7]} />
        <meshStandardMaterial color={TOWN_COLORS.wood} roughness={0.88} />
      </mesh>
      <mesh position={[0.95, 0.76, 0]} castShadow>
        <boxGeometry args={[0.1, 0.44, 3.7]} />
        <meshStandardMaterial color={TOWN_COLORS.wood} roughness={0.88} />
      </mesh>
      {/* Stone pillars */}
      {[
        [-0.95, 1.7], [0.95, 1.7], [-0.95, -1.7], [0.95, -1.7],
      ].map(([px, pz], idx) => (
        <mesh key={idx} position={[px, 0.58, pz]} castShadow>
          <boxGeometry args={[0.26, 1.16, 0.26]} />
          <meshStandardMaterial color={TOWN_COLORS.warmStone} roughness={0.9} />
        </mesh>
      ))}

      {/* Collaboration pavilions flanking the bridge */}
      <group position={[-2.6, 0, -2.0]} rotation={[0, 0.25, 0]}>
        <mesh geometry={pavWallGeo} castShadow receiveShadow>
          <meshStandardMaterial color={TOWN_COLORS.creamWall} roughness={0.86} />
        </mesh>
        <mesh geometry={pavRoofGeo} position={[0, 1.22, 0]} castShadow>
          <meshStandardMaterial color={TOWN_COLORS.roofBlue} roughness={0.8} />
        </mesh>
      </group>
      <group position={[2.6, 0, 2.0]} rotation={[0, -0.25, 0]}>
        <mesh geometry={pavWallGeo} castShadow receiveShadow>
          <meshStandardMaterial color={TOWN_COLORS.creamWall} roughness={0.86} />
        </mesh>
        <mesh geometry={pavRoofGeo} position={[0, 1.22, 0]} castShadow>
          <meshStandardMaterial color={TOWN_COLORS.forest} roughness={0.8} />
        </mesh>
      </group>

      {/* Open-source connection arc */}
      <mesh ref={arcRef} position={[0, 1.48, 0]} rotation={[0, Math.PI / 2, 0]}>
        <torusGeometry args={[1.55, 0.05, 10, 32, Math.PI]} />
        <meshStandardMaterial
          color={TOWN_COLORS.terracotta}
          emissive={TOWN_COLORS.terracotta}
          emissiveIntensity={0.3}
          roughness={0.45}
        />
      </mesh>
    </group>
  );
}

export function TownLibrary({ windowGlowRef }) {
  const wallGeo = useMemo(() => createRoundedWallGeometry(3.2, 2.0, 2.4, 0.15), []);
  const roofGeo = useMemo(() => createGableRoofGeometry(3.55, 1.2, 2.7), []);
  const winMatRef = useRef();

  useFrame(() => {
    if (winMatRef.current) {
      winMatRef.current.emissiveIntensity = 0.3 + (windowGlowRef?.current ?? 0.25) * 1.15;
    }
  });

  return (
    <group position={[-8.5, 0, -12.5]} rotation={[0, 0.28, 0]} name="town-library">
      <mesh geometry={wallGeo} castShadow receiveShadow>
        <meshStandardMaterial color="#F6E9CE" roughness={0.85} />
      </mesh>
      <mesh geometry={roofGeo} position={[0, 1.96, 0]} castShadow>
        <meshStandardMaterial color={TOWN_COLORS.forest} roughness={0.82} />
      </mesh>
      {/* Arched wooden entrance */}
      <mesh position={[0, 0.56, 1.24]} castShadow>
        <boxGeometry args={[0.62, 1.1, 0.08]} />
        <meshStandardMaterial color={TOWN_COLORS.wood} roughness={0.85} />
      </mesh>
      {/* Tall library windows with colorful book shelves visible */}
      {[-0.85, 0.85].map((wx, idx) => (
        <group key={idx} position={[wx, 1.05, 1.23]}>
          <mesh>
            <boxGeometry args={[0.64, 1.05, 0.07]} />
            <meshStandardMaterial
              ref={idx === 0 ? winMatRef : undefined}
              color={TOWN_COLORS.sunshine}
              emissive="#FFCF70"
              emissiveIntensity={0.45}
              roughness={0.3}
            />
          </mesh>
          {/* Book shelf rows inside window */}
          <mesh position={[-0.12, -0.15, 0.04]}>
            <boxGeometry args={[0.14, 0.28, 0.03]} />
            <meshStandardMaterial color={TOWN_COLORS.terracotta} roughness={0.7} />
          </mesh>
          <mesh position={[0.08, -0.15, 0.04]}>
            <boxGeometry args={[0.14, 0.28, 0.03]} />
            <meshStandardMaterial color={TOWN_COLORS.roofBlue} roughness={0.7} />
          </mesh>
        </group>
      ))}
      {/* Outdoor reading bench & book stack */}
      <group position={[2.0, 0, 0.7]}>
        <mesh position={[0, 0.22, 0]} castShadow>
          <boxGeometry args={[0.92, 0.22, 0.42]} />
          <meshStandardMaterial color={TOWN_COLORS.wood} roughness={0.88} />
        </mesh>
        <mesh position={[-0.2, 0.39, 0]} castShadow>
          <boxGeometry args={[0.24, 0.08, 0.18]} />
          <meshStandardMaterial color={TOWN_COLORS.terracotta} roughness={0.8} />
        </mesh>
        <mesh position={[-0.18, 0.47, 0]} rotation={[0, 0.2, 0]} castShadow>
          <boxGeometry args={[0.22, 0.08, 0.17]} />
          <meshStandardMaterial color={TOWN_COLORS.roofBlue} roughness={0.8} />
        </mesh>
      </group>
    </group>
  );
}

export function SunsetSquare({ lampIntensityRef, windowGlowRef }) {
  const sideWallGeo = useMemo(() => createRoundedWallGeometry(1.9, 1.35, 1.6, 0.12), []);
  const sideRoofGeo = useMemo(() => createGableRoofGeometry(2.15, 0.75, 1.85), []);
  const sideWinRef = useRef();

  useFrame(() => {
    if (sideWinRef.current) {
      sideWinRef.current.emissiveIntensity = 0.25 + (windowGlowRef?.current ?? 0.3) * 1.25;
    }
  });

  return (
    <group position={[0, 0, -16.5]} name="sunset-square">
      {/* Circular cobblestone plaza */}
      <mesh position={[0, 0.04, 0]} receiveShadow>
        <cylinderGeometry args={[3.8, 3.95, 0.08, 36]} />
        <meshStandardMaterial color={TOWN_COLORS.warmStone} roughness={0.92} />
      </mesh>
      {/* Central fountain */}
      <mesh position={[0, 0.28, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[1.05, 1.25, 0.46, 24]} />
        <meshStandardMaterial color={TOWN_COLORS.roadEdge} roughness={0.88} />
      </mesh>
      <mesh position={[0, 0.49, 0]}>
        <cylinderGeometry args={[0.88, 0.88, 0.08, 24]} />
        <meshStandardMaterial color={TOWN_COLORS.water} roughness={0.2} />
      </mesh>
      <mesh position={[0, 0.98, 0]} castShadow>
        <cylinderGeometry args={[0.18, 0.28, 0.98, 16]} />
        <meshStandardMaterial color={TOWN_COLORS.terracotta} roughness={0.8} />
      </mesh>

      {/* Four Sunset Square streetlamps */}
      {[
        [-2.5, 1.7], [2.5, 1.7], [-2.5, -1.7], [2.5, -1.7],
      ].map(([lx, lz], idx) => (
        <StreetLamp key={idx} position={[lx, 0.05, lz]} lampIntensityRef={lampIntensityRef} />
      ))}

      {/* Decorative plaza benches */}
      {[
        [0, 2.35, 0], [0, -2.35, Math.PI],
      ].map(([bx, bz, rot], idx) => (
        <mesh key={idx} position={[bx, 0.22, bz]} rotation={[0, rot, 0]} castShadow>
          <boxGeometry args={[1.0, 0.22, 0.36]} />
          <meshStandardMaterial color={TOWN_COLORS.woodLight} roughness={0.85} />
        </mesh>
      ))}

      {/* Flanking cozy town cottages at Sunset Square */}
      <group position={[-4.6, 0, -1.2]} rotation={[0, 0.45, 0]}>
        <mesh geometry={sideWallGeo} castShadow receiveShadow>
          <meshStandardMaterial color={TOWN_COLORS.creamWall} roughness={0.86} />
        </mesh>
        <mesh geometry={sideRoofGeo} position={[0, 1.32, 0]} castShadow>
          <meshStandardMaterial color={TOWN_COLORS.roofBlue} roughness={0.8} />
        </mesh>
        <mesh position={[0, 0.72, 0.83]}>
          <boxGeometry args={[0.68, 0.48, 0.06]} />
          <meshStandardMaterial
            ref={sideWinRef}
            color={TOWN_COLORS.sunshine}
            emissive="#FFBF65"
            emissiveIntensity={0.4}
            roughness={0.3}
          />
        </mesh>
      </group>

      <group position={[4.6, 0, -1.2]} rotation={[0, -0.45, 0]}>
        <mesh geometry={sideWallGeo} castShadow receiveShadow>
          <meshStandardMaterial color="#F6E9CE" roughness={0.86} />
        </mesh>
        <mesh geometry={sideRoofGeo} position={[0, 1.32, 0]} castShadow>
          <meshStandardMaterial color={TOWN_COLORS.terracotta} roughness={0.8} />
        </mesh>
        <mesh position={[0, 0.72, 0.83]}>
          <boxGeometry args={[0.68, 0.48, 0.06]} />
          <meshStandardMaterial
            color={TOWN_COLORS.sunshine}
            emissive="#FFBF65"
            emissiveIntensity={0.6}
            roughness={0.3}
          />
        </mesh>
      </group>
    </group>
  );
}
