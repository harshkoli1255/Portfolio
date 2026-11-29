import React, { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Html } from '@react-three/drei';
import { createGableRoofGeometry, createRoundedWallGeometry, TOWN_COLORS } from '../TownMaterials';

export default function ProjectBuilding({
  structure,
  isHovered = false,
  exteriorInteractive = true,
  onHoverChange,
  onSelectProject,
  windowGlowRef,
  reducedMotion = false,
}) {
  const { project, archetype, height, width, depth, position, rotationY } = structure;
  const groupRef = useRef();
  const winMatRef = useRef();
  const wallMatRef = useRef();

  const wallGeo = useMemo(
    () => createRoundedWallGeometry(width, height, depth, 0.12),
    [width, height, depth]
  );
  const roofGeo = useMemo(
    () => createGableRoofGeometry(width + 0.26, 0.68, depth + 0.24),
    [width, depth]
  );

  useEffect(() => {
    return () => {
      wallGeo.dispose();
      roofGeo.dispose();
    };
  }, [wallGeo, roofGeo]);

  useFrame((_, delta) => {
    if (!reducedMotion && groupRef.current) {
      const targetScale = isHovered ? 1.05 : 1;
      const s = groupRef.current.scale.x;
      const next = s + (targetScale - s) * Math.min(1, delta * 10);
      groupRef.current.scale.setScalar(next);
    }
    if (winMatRef.current) {
      winMatRef.current.emissiveIntensity =
        (isHovered ? 0.95 : 0.25) + (windowGlowRef?.current ?? 0.2) * 0.9;
    }
    if (wallMatRef.current) {
      wallMatRef.current.emissiveIntensity = isHovered ? 0.12 : 0;
    }
  });

  return (
    <group
      ref={groupRef}
      position={position}
      rotation={[0, rotationY, 0]}
      onPointerOver={(e) => {
        if (!exteriorInteractive) return;
        e.stopPropagation();
        onHoverChange?.(true);
        document.body.style.cursor = 'pointer';
      }}
      onPointerOut={(e) => {
        if (!exteriorInteractive) return;
        e.stopPropagation();
        onHoverChange?.(false);
        document.body.style.cursor = 'auto';
      }}
      onClick={(e) => {
        if (!exteriorInteractive) return;
        e.stopPropagation();
        onSelectProject?.(project);
      }}
    >
      {/* Main building walls */}
      <mesh geometry={wallGeo} castShadow receiveShadow>
        <meshStandardMaterial
          ref={wallMatRef}
          color={archetype.color}
          emissive={archetype.accent}
          emissiveIntensity={0}
          roughness={0.84}
        />
      </mesh>

      {/* Architectural roof */}
      <mesh geometry={roofGeo} position={[0, height - 0.02, 0]} castShadow>
        <meshStandardMaterial color={archetype.roofColor} roughness={0.78} />
      </mesh>

      {/* Archetype-specific architectural details */}
      {archetype.kind === 'lab' && (
        <group position={[0, height + 0.42, 0]}>
          <mesh castShadow>
            <sphereGeometry args={[0.34, 16, 12, 0, Math.PI * 2, 0, Math.PI / 2]} />
            <meshStandardMaterial color="#CFE8FA" roughness={0.25} metalness={0.1} />
          </mesh>
          <mesh position={[0.26, 0.28, 0]} castShadow>
            <cylinderGeometry args={[0.025, 0.025, 0.48, 6]} />
            <meshStandardMaterial color={TOWN_COLORS.terracotta} roughness={0.6} />
          </mesh>
        </group>
      )}

      {archetype.kind === 'tower' && (
        <group position={[0, height + 0.48, 0]}>
          <mesh castShadow>
            <cylinderGeometry args={[0.26, 0.3, 0.55, 12]} />
            <meshStandardMaterial color={TOWN_COLORS.forest} roughness={0.75} />
          </mesh>
          <mesh position={[0, 0.32, 0]}>
            <sphereGeometry args={[0.07, 8, 8]} />
            <meshStandardMaterial color="#9CCB81" emissive="#9CCB81" emissiveIntensity={0.8} />
          </mesh>
        </group>
      )}

      {archetype.kind === 'pavilion' && (
        <mesh position={[0, height * 0.48, depth / 2 + 0.16]} rotation={[0.35, 0, 0]} castShadow>
          <boxGeometry args={[width * 0.72, 0.07, 0.28]} />
          <meshStandardMaterial color={TOWN_COLORS.terracotta} roughness={0.75} />
        </mesh>
      )}

      {archetype.kind === 'workshop' && (
        <mesh position={[width * 0.36, height + 0.28, -depth * 0.2]} castShadow>
          <cylinderGeometry args={[0.12, 0.14, 0.45, 10]} />
          <meshStandardMaterial color={TOWN_COLORS.slate} roughness={0.7} />
        </mesh>
      )}

      {archetype.kind === 'vault' && (
        <mesh position={[width * 0.55, 0.36, 0]} castShadow>
          <cylinderGeometry args={[0.22, 0.22, 0.72, 12]} />
          <meshStandardMaterial color={TOWN_COLORS.roofBlue} roughness={0.65} />
        </mesh>
      )}

      {/* Front windows */}
      <mesh position={[0, height * 0.58, depth / 2 + 0.05]}>
        <boxGeometry args={[width * 0.54, height * 0.32, 0.06]} />
        <meshStandardMaterial
          ref={winMatRef}
          color={TOWN_COLORS.sunshine}
          emissive="#FFCF70"
          emissiveIntensity={0.3}
          roughness={0.3}
        />
      </mesh>

      {/* Front door */}
      <mesh position={[0, 0.26, depth / 2 + 0.05]} castShadow>
        <boxGeometry args={[0.32, 0.52, 0.06]} />
        <meshStandardMaterial color={archetype.accent} roughness={0.8} />
      </mesh>

      {/* Hover signboard — strictly gated to exterior overview & active hover */}
      {isHovered && exteriorInteractive && (
        <Html
          position={[0, height + 1.15, 0]}
          center
          distanceFactor={12}
          zIndexRange={[10, 0]}
          style={{ pointerEvents: 'none' }}
        >
          <div
            data-building-tooltip={project.slug || project.id}
            className="px-3 py-1.5 rounded-full bg-[#FBF8EE]/95 border border-[#243E32]/20 shadow-md whitespace-nowrap"
          >
            <p className="text-xs font-display font-bold text-[#243E32]">{project.title}</p>
            <p className="text-[10px] text-[#466155]">{archetype.type}</p>
          </div>
        </Html>
      )}
    </group>
  );
}
