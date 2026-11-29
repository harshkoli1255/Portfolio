import React, { useRef } from 'react';
import { Html } from '@react-three/drei';
import { useFrame } from '@react-three/fiber';
import BuildingShell from '../interiors/BuildingShell';
import { DeskLamp, InteractiveProp, PottedPlant } from '../interiors/RoomFurniture';
import { TOWN_COLORS } from '../TownMaterials';
import {
  AboutInterface,
  BlogReader,
  ContactInterface,
  ContributionExplorer,
  ProjectExplorer,
  SkillsExplorer,
} from '../../components/interfaces/StudioInterfaces';

export default function UnifiedDeveloperStudio({
  activeChapter = 0,
  smoothFloatRef,
  profile,
  publicContent,
  projects = [],
  skills = [],
  openSource = [],
  loading = false,
  activeSkillCategory = null,
  onSelectSkillCategory,
  onSelectProject,
  onMailSent,
  mailSent = false,
  reducedMotion = false,
}) {
  const envelopeRef = useRef();

  useFrame((state, delta) => {
    if (!envelopeRef.current) return;
    if (mailSent) {
      envelopeRef.current.position.y = 0.86 + Math.sin(state.clock.elapsedTime * 3) * 0.03;
      envelopeRef.current.position.z = reducedMotion
        ? 1.65
        : envelopeRef.current.position.z + (1.65 - envelopeRef.current.position.z) * Math.min(1, delta * 3);
    } else {
      envelopeRef.current.position.set(0.65, 0.78, 1.25);
    }
  });

  const exteriorExtras = (
    <group>
      <mesh position={[1.4, 3.1, -0.85]} castShadow>
        <boxGeometry args={[0.38, 0.9, 0.38]} />
        <meshStandardMaterial color="#B96550" roughness={0.9} />
      </mesh>
      <group position={[-2.4, 0, 2.75]}>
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

  const isDesktop = typeof window !== 'undefined' ? window.innerWidth >= 1024 : true;

  return (
    <BuildingShell
      position={[-9.0, 0, 5.2]}
      width={6.4}
      height={2.8}
      depth={4.8}
      roofColor={TOWN_COLORS.terracotta}
      doorColor={TOWN_COLORS.forest}
      chapterIndex={1}
      activeRange={[1, 6]}
      smoothFloatRef={smoothFloatRef}
      name="unified-developer-studio"
      exteriorExtras={exteriorExtras}
    >
      {/* Studio woven rug */}
      <mesh position={[0, 0.09, -0.25]} receiveShadow>
        <boxGeometry args={[3.8, 0.02, 2.4]} />
        <meshStandardMaterial color="#E6DEC8" roughness={0.95} />
      </mesh>

      {/* 1. ABOUT: Framed Wall Biography Board (Left-Back Wall) */}
      <group position={[-1.85, 1.48, -2.24]}>
        <mesh castShadow>
          <boxGeometry args={[1.45, 1.05, 0.06]} />
          <meshStandardMaterial color={TOWN_COLORS.wood} roughness={0.85} />
        </mesh>
        <mesh position={[0, 0, 0.035]}>
          <boxGeometry args={[1.32, 0.92, 0.01]} />
          <meshStandardMaterial color="#FBF8EE" roughness={0.9} />
        </mesh>
        {isDesktop && activeChapter === 1 && (
          <Html transform position={[0, 0, 0.05]} distanceFactor={1.65}>
            <AboutInterface
              profile={profile}
              publicContent={publicContent}
              projectCount={projects.length}
              ossCount={Array.isArray(openSource?.contributions) ? openSource.contributions.length : Array.isArray(openSource) ? openSource.length : 0}
            />
          </Html>
        )}
      </group>

      {/* Main Developer Desk */}
      <group position={[0.45, 0, -1.45]}>
        <mesh position={[0, 0.56, 0]} castShadow receiveShadow>
          <boxGeometry args={[2.8, 0.08, 0.85]} />
          <meshStandardMaterial color={TOWN_COLORS.woodLight} roughness={0.82} />
        </mesh>
        <mesh position={[-1.25, 0.28, 0]} castShadow>
          <boxGeometry args={[0.08, 0.56, 0.72]} />
          <meshStandardMaterial color={TOWN_COLORS.wood} roughness={0.85} />
        </mesh>
        <mesh position={[1.25, 0.28, 0]} castShadow>
          <boxGeometry args={[0.08, 0.56, 0.72]} />
          <meshStandardMaterial color={TOWN_COLORS.wood} roughness={0.85} />
        </mesh>

        {/* 2. WORK: Primary Widescreen Monitor (Project Explorer) */}
        <group position={[-0.45, 0.95, -0.1]}>
          <mesh position={[0, -0.28, 0]}>
            <cylinderGeometry args={[0.05, 0.08, 0.22, 10]} />
            <meshStandardMaterial color={TOWN_COLORS.ink} roughness={0.5} />
          </mesh>
          <mesh castShadow>
            <boxGeometry args={[1.45, 0.88, 0.05]} />
            <meshStandardMaterial color={TOWN_COLORS.ink} roughness={0.45} />
          </mesh>
          <mesh position={[0, 0, 0.03]}>
            <boxGeometry args={[1.35, 0.78, 0.01]} />
            <meshStandardMaterial color="#E6F2FB" emissive="#4164AD" emissiveIntensity={0.2} />
          </mesh>
          {isDesktop && activeChapter === 2 && (
            <Html transform position={[0, 0, 0.045]} distanceFactor={1.4}>
              <ProjectExplorer
                projects={projects}
                loading={loading}
                onSelectProject={onSelectProject}
              />
            </Html>
          )}
        </group>

        {/* 3. SKILLS: Secondary Monitor + Engineering Workbench Props */}
        <group position={[0.92, 0.92, 0.12]} rotation={[0, -0.35, 0]}>
          <mesh position={[0, -0.25, 0]}>
            <cylinderGeometry args={[0.04, 0.07, 0.2, 10]} />
            <meshStandardMaterial color={TOWN_COLORS.ink} roughness={0.5} />
          </mesh>
          <mesh castShadow>
            <boxGeometry args={[1.05, 0.72, 0.05]} />
            <meshStandardMaterial color={TOWN_COLORS.ink} roughness={0.45} />
          </mesh>
          <mesh position={[0, 0, 0.03]}>
            <boxGeometry args={[0.96, 0.64, 0.01]} />
            <meshStandardMaterial color="#DCEEF7" emissive="#244C3C" emissiveIntensity={0.18} />
          </mesh>
          {isDesktop && activeChapter === 3 && (
            <Html transform position={[0, 0, 0.045]} distanceFactor={1.38}>
              <SkillsExplorer
                skills={skills}
                activeCategory={activeSkillCategory}
                onSelectCategory={onSelectSkillCategory}
              />
            </Html>
          )}
        </group>

        {/* Clickable Skill Hardware Props */}
        <InteractiveProp
          position={[1.65, 0.72, 0.15]}
          onClick={() => onSelectSkillCategory?.('Backend & Systems')}
        >
          <mesh castShadow>
            <boxGeometry args={[0.26, 0.42, 0.28]} />
            <meshStandardMaterial color={TOWN_COLORS.forest} roughness={0.75} />
          </mesh>
        </InteractiveProp>

        <DeskLamp position={[-1.22, 0.6, -0.15]} />
      </group>

      {/* 4. OPEN SOURCE: Wall-Mounted Contribution Noticeboard (Right Wall) */}
      <group position={[3.04, 1.45, -0.2]} rotation={[0, -Math.PI / 2, 0]}>
        <mesh castShadow>
          <boxGeometry args={[1.55, 1.05, 0.06]} />
          <meshStandardMaterial color={TOWN_COLORS.woodLight} roughness={0.85} />
        </mesh>
        <mesh position={[0, 0, 0.035]}>
          <boxGeometry args={[1.42, 0.92, 0.01]} />
          <meshStandardMaterial color="#E6D2B5" roughness={0.92} />
        </mesh>
        {isDesktop && activeChapter === 4 && (
          <Html transform position={[0, 0, 0.05]} distanceFactor={1.55}>
            <ContributionExplorer openSource={openSource} />
          </Html>
        )}
      </group>

      {/* 5. BLOG: Interactive Studio Bookshelf (Left Wall) */}
      <group position={[-3.0, 1.25, -0.2]} rotation={[0, Math.PI / 2, 0]}>
        <mesh castShadow>
          <boxGeometry args={[1.55, 1.8, 0.34]} />
          <meshStandardMaterial color={TOWN_COLORS.wood} roughness={0.85} />
        </mesh>
        {isDesktop && activeChapter === 5 && (
          <Html transform position={[0, 0.15, 0.2]} distanceFactor={1.55}>
            <BlogReader publicContent={publicContent} />
          </Html>
        )}
      </group>

      {/* 6. CONTACT: Letter-Writing Desk (Front-Center) */}
      <group position={[0.0, 0, 1.25]} rotation={[0, Math.PI, 0]}>
        <mesh position={[0, 0.42, 0]} castShadow receiveShadow>
          <boxGeometry args={[1.5, 0.07, 0.85]} />
          <meshStandardMaterial color={TOWN_COLORS.woodLight} roughness={0.82} />
        </mesh>
        <mesh position={[-0.62, 0.21, 0]} castShadow>
          <boxGeometry args={[0.07, 0.42, 0.72]} />
          <meshStandardMaterial color={TOWN_COLORS.wood} roughness={0.85} />
        </mesh>
        <mesh position={[0.62, 0.21, 0]} castShadow>
          <boxGeometry args={[0.07, 0.42, 0.72]} />
          <meshStandardMaterial color={TOWN_COLORS.wood} roughness={0.85} />
        </mesh>
        <DeskLamp position={[-0.55, 0.46, -0.2]} />
        {isDesktop && activeChapter === 6 && (
          <Html transform position={[0, 0.62, 0]} rotation={[-0.35, 0, 0]} distanceFactor={1.35}>
            <ContactInterface profile={profile} onMailSent={onMailSent} />
          </Html>
        )}
      </group>

      {/* Animated Envelope */}
      <mesh ref={envelopeRef} position={[0.65, 0.78, 1.25]} castShadow>
        <boxGeometry args={[0.28, 0.03, 0.18]} />
        <meshStandardMaterial color="#FFFFFF" roughness={0.6} />
      </mesh>

      <PottedPlant position={[-2.5, 0, -1.8]} scale={1.1} />
      <PottedPlant position={[2.5, 0, 1.6]} scale={1.15} />
    </BuildingShell>
  );
}
