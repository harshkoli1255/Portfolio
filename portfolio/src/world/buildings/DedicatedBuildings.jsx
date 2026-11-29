import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import BuildingShell from '../interiors/BuildingShell';
import LargePhysicalScreen from '../interiors/LargePhysicalScreen';
import { DeskLamp, InteractiveProp, PottedPlant } from '../interiors/RoomFurniture';
import { TOWN_COLORS } from '../TownMaterials';
import { DISPLAY_SPECS } from '../../experience/CameraFramingController';

export function DeveloperCottageBuilding({
  smoothFloatRef,
  activeChapter,
  arrivedChapter,
  profile,
  publicContent,
  projects = [],
  openSource = [],
}) {
  const spec = DISPLAY_SPECS[1];

  const exteriorExtras = (
    <group>
      <mesh position={[1.2, 3.0, -0.75]} castShadow>
        <boxGeometry args={[0.38, 0.9, 0.38]} />
        <meshStandardMaterial color="#B96550" roughness={0.9} />
      </mesh>
      <group position={[-2.2, 0, 2.5]}>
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

  return (
    <BuildingShell
      position={[-9.0, 0, 5.2]}
      roofColor={TOWN_COLORS.terracotta}
      doorColor={TOWN_COLORS.forest}
      chapterIndex={1}
      smoothFloatRef={smoothFloatRef}
      name="developer-cottage"
      exteriorExtras={exteriorExtras}
    >
      <mesh position={[0, 0.09, -0.2]} receiveShadow>
        <boxGeometry args={[3.2, 0.02, 2.2]} />
        <meshStandardMaterial color="#E6DEC8" roughness={0.95} />
      </mesh>

      {/* Large Framed Biography Wall Display */}
      <LargePhysicalScreen
        position={spec.localPos}
        frameW={spec.frameW}
        frameH={spec.frameH}
        screenW={spec.screenW}
        screenH={spec.screenH}
        variant="biography"
        title="About Harsh Koli"
        subtitle="Builder's Home"
        accentColor="#D45A45"
        bgColor="#FBF8EE"
        frameColor={TOWN_COLORS.wood}
        chapterIndex={1}
        activeChapter={activeChapter}
        arrivedChapter={arrivedChapter}
        smoothFloatRef={smoothFloatRef}
        profile={profile}
        publicContent={publicContent}
        projects={projects}
        openSource={openSource}
      />

      {/* Cozy side workstation, bookshelf & warm rug tucked clear of the display */}
      <group position={[-2.05, 0, -1.2]}>
        <mesh position={[0, 0.45, 0]} castShadow>
          <boxGeometry args={[0.75, 0.07, 0.55]} />
          <meshStandardMaterial color={TOWN_COLORS.woodLight} roughness={0.82} />
        </mesh>
        <mesh position={[0.14, 0.5, 0]} castShadow>
          <boxGeometry args={[0.26, 0.02, 0.18]} />
          <meshStandardMaterial color={TOWN_COLORS.ink} roughness={0.5} />
        </mesh>
        <DeskLamp position={[-0.18, 0.49, 0]} />
      </group>
      <group position={[2.05, 0, -1.55]}>
        <mesh position={[0, 0.6, 0]} castShadow>
          <boxGeometry args={[0.75, 1.2, 0.34]} />
          <meshStandardMaterial color={TOWN_COLORS.wood} roughness={0.85} />
        </mesh>
        {[-0.2, 0, 0.2].map((bx, i) => (
          <mesh key={i} position={[bx, 0.85, 0.04]} castShadow>
            <boxGeometry args={[0.12, 0.24, 0.2]} />
            <meshStandardMaterial color={[TOWN_COLORS.terracotta, TOWN_COLORS.roofBlue, TOWN_COLORS.sunshine][i]} roughness={0.75} />
          </mesh>
        ))}
      </group>
      <PottedPlant position={[2.1, 0, -0.75]} scale={1.05} />
    </BuildingShell>
  );
}

export function SoftwareStudioBuilding({
  smoothFloatRef,
  activeChapter,
  arrivedChapter,
  projects = [],
  loading = false,
  onSelectProject,
  onFilterChange,
}) {
  const spec = DISPLAY_SPECS[2];

  return (
    <BuildingShell
      position={[1.8, 0, -4.4]}
      wallColor="#FBF8EE"
      interiorColor="#F2F7FC"
      floorColor="#E4DFD3"
      roofColor={TOWN_COLORS.roofBlue}
      doorColor={TOWN_COLORS.terracotta}
      chapterIndex={2}
      smoothFloatRef={smoothFloatRef}
      name="software-studio"
    >
      {/* Studio Acoustic Woven Rug */}
      <mesh position={[0, 0.09, -0.25]} receiveShadow>
        <boxGeometry args={[3.4, 0.02, 2.3]} />
        <meshStandardMaterial color="#DCE6EF" roughness={0.95} />
      </mesh>

      {/* Wide Studio Workstation Desk beneath the Large Widescreen Monitor */}
      <group position={[0, 0, -1.72]}>
        <mesh position={[0, 0.34, 0]} castShadow receiveShadow>
          <boxGeometry args={[3.5, 0.07, 0.76]} />
          <meshStandardMaterial color={TOWN_COLORS.woodLight} roughness={0.82} />
        </mesh>
        <mesh position={[-1.6, 0.17, 0]} castShadow>
          <boxGeometry args={[0.08, 0.34, 0.62]} />
          <meshStandardMaterial color={TOWN_COLORS.wood} roughness={0.85} />
        </mesh>
        <mesh position={[1.6, 0.17, 0]} castShadow>
          <boxGeometry args={[0.08, 0.34, 0.62]} />
          <meshStandardMaterial color={TOWN_COLORS.wood} roughness={0.85} />
        </mesh>
        {/* Keyboard & Mouse */}
        <mesh position={[-0.08, 0.39, 0.18]} castShadow>
          <boxGeometry args={[0.52, 0.02, 0.18]} />
          <meshStandardMaterial color="#FBF8EE" roughness={0.7} />
        </mesh>
        <mesh position={[0.32, 0.39, 0.18]} castShadow>
          <boxGeometry args={[0.09, 0.025, 0.13]} />
          <meshStandardMaterial color="#FBF8EE" roughness={0.7} />
        </mesh>
        <DeskLamp position={[-1.45, 0.38, 0.05]} />
      </group>

      {/* Large Widescreen Project Explorer Monitor */}
      <LargePhysicalScreen
        position={spec.localPos}
        frameW={spec.frameW}
        frameH={spec.frameH}
        screenW={spec.screenW}
        screenH={spec.screenH}
        variant="widescreen"
        title="Project Explorer"
        subtitle="Software Studio"
        accentColor="#4164AD"
        bgColor="#FBF8EE"
        frameColor={TOWN_COLORS.ink}
        withStand
        chapterIndex={2}
        activeChapter={activeChapter}
        arrivedChapter={arrivedChapter}
        smoothFloatRef={smoothFloatRef}
        projects={projects}
        loading={loading}
        onSelectProject={onSelectProject}
        onFilterChange={onFilterChange}
      />

      {/* Left Server / Compute Rack & Exhibition Pedestal */}
      <group position={[-2.18, 0, -1.52]}>
        <mesh position={[0, 0.62, 0]} castShadow>
          <boxGeometry args={[0.52, 1.24, 0.46]} />
          <meshStandardMaterial color="#243E32" roughness={0.72} />
        </mesh>
        {[0.35, 0.65, 0.95].map((ly, idx) => (
          <mesh key={idx} position={[0.16, ly, 0.24]}>
            <boxGeometry args={[0.08, 0.03, 0.01]} />
            <meshStandardMaterial
              color={idx === 1 ? '#38BDF8' : '#9CCB81'}
              emissive={idx === 1 ? '#38BDF8' : '#9CCB81'}
              emissiveIntensity={0.8}
            />
          </mesh>
        ))}
      </group>

      {/* Left Wall Shelving & Framed Project Artwork */}
      <group position={[-2.52, 1.38, -0.35]} rotation={[0, Math.PI / 2, 0]}>
        <mesh castShadow>
          <boxGeometry args={[1.15, 0.78, 0.05]} />
          <meshStandardMaterial color={TOWN_COLORS.woodLight} roughness={0.84} />
        </mesh>
        <mesh position={[0, 0, 0.032]}>
          <boxGeometry args={[0.98, 0.62, 0.01]} />
          <meshStandardMaterial color="#DCE8F4" roughness={0.6} />
        </mesh>
      </group>

      {/* Right Wall Shelving & Framed Project Artwork */}
      <group position={[2.52, 1.38, -0.35]} rotation={[0, -Math.PI / 2, 0]}>
        <mesh castShadow>
          <boxGeometry args={[1.15, 0.78, 0.05]} />
          <meshStandardMaterial color={TOWN_COLORS.woodLight} roughness={0.84} />
        </mesh>
        <mesh position={[0, 0, 0.032]}>
          <boxGeometry args={[0.98, 0.62, 0.01]} />
          <meshStandardMaterial color="#FBE1A0" roughness={0.6} />
        </mesh>
      </group>

      {/* Right Technical Bookshelf */}
      <group position={[2.15, 0, -1.52]}>
        <mesh position={[0, 0.56, 0]} castShadow>
          <boxGeometry args={[0.62, 1.12, 0.34]} />
          <meshStandardMaterial color={TOWN_COLORS.wood} roughness={0.85} />
        </mesh>
        {[-0.16, 0, 0.16].map((bx, i) => (
          <mesh key={i} position={[bx, 0.86, 0.04]} castShadow>
            <boxGeometry args={[0.1, 0.22, 0.18]} />
            <meshStandardMaterial
              color={[TOWN_COLORS.roofBlue, TOWN_COLORS.terracotta, TOWN_COLORS.forest][i]}
              roughness={0.75}
            />
          </mesh>
        ))}
      </group>

      {/* Indoor Studio Plants */}
      <PottedPlant position={[-2.15, 0, 0.85]} scale={1.1} />
      <PottedPlant position={[2.15, 0, 0.85]} scale={1.1} />
    </BuildingShell>
  );
}

export function EngineeringWorkshopBuilding({
  smoothFloatRef,
  activeChapter,
  arrivedChapter,
  skills = [],
  projects = [],
  openSource = [],
  activeCategory = null,
  onSelectCategory,
  onSelectProject,
  reducedMotion = false,
}) {
  const spec = DISPLAY_SPECS[3];
  const gearRef = useRef();

  useFrame((_, delta) => {
    if (!reducedMotion && gearRef.current) {
      gearRef.current.rotation.z += delta * 0.7;
    }
  });

  const exteriorExtras = (
    <mesh ref={gearRef} position={[0, 3.15, 2.25]} castShadow>
      <torusGeometry args={[0.34, 0.085, 8, 12]} />
      <meshStandardMaterial color={TOWN_COLORS.sunshine} roughness={0.45} metalness={0.25} />
    </mesh>
  );

  return (
    <BuildingShell
      position={[10.0, 0, 2.0]}
      wallColor="#F2E7D3"
      interiorColor="#F7F2E6"
      floorColor="#CBB08E"
      roofColor={TOWN_COLORS.forest}
      doorColor={TOWN_COLORS.terracotta}
      chapterIndex={3}
      smoothFloatRef={smoothFloatRef}
      name="engineering-workshop"
      exteriorExtras={exteriorExtras}
    >
      {/* Engineering Workbench */}
      <group position={[0, 0, -1.72]}>
        <mesh position={[0, 0.34, 0]} castShadow receiveShadow>
          <boxGeometry args={[3.3, 0.07, 0.72]} />
          <meshStandardMaterial color={TOWN_COLORS.woodLight} roughness={0.82} />
        </mesh>
      </group>

      {/* Large Technical Control Panel */}
      <LargePhysicalScreen
        position={spec.localPos}
        frameW={spec.frameW}
        frameH={spec.frameH}
        screenW={spec.screenW}
        screenH={spec.screenH}
        variant="control-panel"
        title="Technical Directory"
        subtitle="Engineering Workshop"
        accentColor="#244C3C"
        bgColor="#FBF8EE"
        frameColor={TOWN_COLORS.ink}
        withStand
        chapterIndex={3}
        activeChapter={activeChapter}
        arrivedChapter={arrivedChapter}
        smoothFloatRef={smoothFloatRef}
        skills={skills}
        projects={projects}
        openSource={openSource}
        activeSkillCategory={activeCategory}
        onSelectSkillCategory={onSelectCategory}
        onSelectProject={onSelectProject}
      />

      {/* Server Rack & Database Cylinder */}
      <InteractiveProp position={[-2.15, 0, -1.45]} onClick={() => onSelectCategory?.('Backend & Systems')}>
        <mesh position={[0, 0.65, 0]} castShadow>
          <boxGeometry args={[0.55, 1.3, 0.5]} />
          <meshStandardMaterial color={TOWN_COLORS.forest} roughness={0.75} />
        </mesh>
      </InteractiveProp>
      <InteractiveProp position={[2.15, 0, -1.45]} onClick={() => onSelectCategory?.('AI & Architecture')}>
        <mesh position={[0, 0.38, 0]} castShadow>
          <cylinderGeometry args={[0.26, 0.26, 0.76, 14]} />
          <meshStandardMaterial color={TOWN_COLORS.roofBlue} roughness={0.6} />
        </mesh>
      </InteractiveProp>
    </BuildingShell>
  );
}

export function CollaborationHQBuilding({
  smoothFloatRef,
  activeChapter,
  arrivedChapter,
  openSource = [],
  loading = false,
}) {
  const spec = DISPLAY_SPECS[4];

  return (
    <BuildingShell
      position={[0.5, 0, -13.2]}
      wallColor={TOWN_COLORS.creamWall}
      interiorColor="#F2F7EC"
      floorColor="#D8C8AE"
      roofColor={TOWN_COLORS.forest}
      doorColor={TOWN_COLORS.terracotta}
      chapterIndex={4}
      smoothFloatRef={smoothFloatRef}
      name="collaboration-hq"
    >
      {/* Large Wall-Mounted Contribution Board */}
      <LargePhysicalScreen
        position={spec.localPos}
        frameW={spec.frameW}
        frameH={spec.frameH}
        screenW={spec.screenW}
        screenH={spec.screenH}
        variant="noticeboard"
        title="Open Source Contributions"
        subtitle="Collaboration HQ"
        accentColor="#244C3C"
        bgColor="#FBF8EE"
        frameColor={TOWN_COLORS.woodLight}
        chapterIndex={4}
        activeChapter={activeChapter}
        arrivedChapter={arrivedChapter}
        smoothFloatRef={smoothFloatRef}
        openSource={openSource}
        loading={loading}
      />

      {/* Flanking Exhibition Project Pedestals */}
      <group position={[-2.15, 0, -1.45]}>
        <mesh position={[0, 0.45, 0]} castShadow>
          <boxGeometry args={[0.48, 0.9, 0.48]} />
          <meshStandardMaterial color="#E6F2FB" roughness={0.7} />
        </mesh>
        <mesh position={[0, 1.02, 0]} castShadow>
          <boxGeometry args={[0.3, 0.22, 0.3]} />
          <meshStandardMaterial color={TOWN_COLORS.roofBlue} roughness={0.5} />
        </mesh>
      </group>
      <PottedPlant position={[2.15, 0, -1.35]} />
    </BuildingShell>
  );
}

export function HallOfMilestonesBuilding({
  smoothFloatRef,
  activeChapter,
  arrivedChapter,
  publicContent,
  profile,
}) {
  const spec = DISPLAY_SPECS[5];

  const exteriorExtras = (
    <group>
      {/* Architectural Columns flanking the Hall of Milestones entrance */}
      {[-1.35, 1.35].map((cx, i) => (
        <mesh key={i} position={[cx, 1.18, 2.26]} castShadow receiveShadow>
          <cylinderGeometry args={[0.11, 0.13, 2.36, 12]} />
          <meshStandardMaterial color="#FBF8EE" roughness={0.75} />
        </mesh>
      ))}
      {/* Decorative Roof Exhibition Flags */}
      {[-1.1, 1.1].map((fx, i) => (
        <group key={i} position={[fx, 2.95, 0]}>
          <mesh castShadow>
            <cylinderGeometry args={[0.025, 0.025, 0.72, 6]} />
            <meshStandardMaterial color={TOWN_COLORS.wood} roughness={0.8} />
          </mesh>
          <mesh position={[0.16, 0.24, 0]} castShadow>
            <boxGeometry args={[0.3, 0.18, 0.02]} />
            <meshStandardMaterial color={i === 0 ? '#B45309' : TOWN_COLORS.terracotta} roughness={0.65} />
          </mesh>
        </group>
      ))}
    </group>
  );

  return (
    <BuildingShell
      position={[-8.5, 0, -12.5]}
      wallColor="#FAF0D2"
      interiorColor="#FAF5E6"
      floorColor="#D3B184"
      roofColor="#C87A2B"
      doorColor={TOWN_COLORS.wood}
      chapterIndex={5}
      smoothFloatRef={smoothFloatRef}
      name="hall-of-milestones"
      exteriorExtras={exteriorExtras}
    >
      {/* Museum Exhibition Runner Rug */}
      <mesh position={[0, 0.09, -0.25]} receiveShadow>
        <boxGeometry args={[3.2, 0.02, 2.2]} />
        <meshStandardMaterial color="#EEDBB8" roughness={0.95} />
      </mesh>

      {/* Exhibition Display Bench & Pedestal */}
      <group position={[0, 0, -1.72]}>
        <mesh position={[0, 0.34, 0]} castShadow receiveShadow>
          <boxGeometry args={[3.3, 0.07, 0.72]} />
          <meshStandardMaterial color={TOWN_COLORS.wood} roughness={0.85} />
        </mesh>
      </group>

      {/* Large Interactive Hall of Milestones Display */}
      <LargePhysicalScreen
        position={spec.localPos}
        frameW={spec.frameW}
        frameH={spec.frameH}
        screenW={spec.screenW}
        screenH={spec.screenH}
        variant="reading"
        title="Hall of Milestones"
        subtitle="My Journey"
        accentColor="#B45309"
        bgColor="#FBF8EE"
        frameColor={TOWN_COLORS.wood}
        withStand
        chapterIndex={5}
        activeChapter={activeChapter}
        arrivedChapter={arrivedChapter}
        smoothFloatRef={smoothFloatRef}
        publicContent={publicContent}
        profile={profile}
      />

      {/* Left Framed Certificate Plaque & Pedestal */}
      <group position={[-2.15, 0, -1.35]}>
        <mesh position={[0, 0.45, 0]} castShadow>
          <boxGeometry args={[0.46, 0.9, 0.46]} />
          <meshStandardMaterial color="#EFE3C8" roughness={0.75} />
        </mesh>
        <mesh position={[0, 1.05, 0]} castShadow>
          <boxGeometry args={[0.36, 0.28, 0.05]} />
          <meshStandardMaterial color="#B45309" roughness={0.5} />
        </mesh>
      </group>

      {/* Right Exhibition Stand */}
      <group position={[2.15, 0, -1.35]}>
        <mesh position={[0, 0.45, 0]} castShadow>
          <boxGeometry args={[0.46, 0.9, 0.46]} />
          <meshStandardMaterial color="#EFE3C8" roughness={0.75} />
        </mesh>
        <mesh position={[0, 1.04, 0]} castShadow>
          <cylinderGeometry args={[0.14, 0.18, 0.26, 12]} />
          <meshStandardMaterial color="#D45A45" roughness={0.55} />
        </mesh>
      </group>

      <PottedPlant position={[-2.15, 0, 0.85]} />
      <PottedPlant position={[2.15, 0, 0.85]} />
    </BuildingShell>
  );
}

export const TownLibraryBuilding = HallOfMilestonesBuilding;

export function PostOfficeBuilding({
  smoothFloatRef,
  activeChapter,
  arrivedChapter,
  profile,
  onMailSent,
  mailSent = false,
  reducedMotion = false,
}) {
  const spec = DISPLAY_SPECS[6];
  const envelopeRef = useRef();

  useFrame((state, delta) => {
    if (!envelopeRef.current) return;
    if (mailSent) {
      const targetZ = -1.7;
      const z = envelopeRef.current.position.z;
      envelopeRef.current.position.z = reducedMotion
        ? targetZ
        : z + (targetZ - z) * Math.min(1, delta * 3.5);
      envelopeRef.current.position.y = 0.55 + Math.sin(state.clock.elapsedTime * 3) * 0.025;
    } else {
      envelopeRef.current.position.set(1.35, 0.42, -1.55);
    }
  });

  return (
    <BuildingShell
      position={[0.0, 0, -21.4]}
      wallColor={TOWN_COLORS.creamWall}
      interiorColor="#FDF2E9"
      floorColor="#D3B184"
      roofColor={TOWN_COLORS.terracotta}
      doorColor={TOWN_COLORS.roofBlue}
      chapterIndex={6}
      smoothFloatRef={smoothFloatRef}
      name="post-office"
    >
      {/* Post Office Writing Counter */}
      <group position={[0, 0, -1.72]}>
        <mesh position={[0, 0.34, 0]} castShadow receiveShadow>
          <boxGeometry args={[3.4, 0.07, 0.72]} />
          <meshStandardMaterial color={TOWN_COLORS.woodLight} roughness={0.82} />
        </mesh>
        <DeskLamp position={[-1.45, 0.38, 0.05]} />
      </group>

      {/* Large Digital Letter-Writing Surface */}
      <LargePhysicalScreen
        position={spec.localPos}
        frameW={spec.frameW}
        frameH={spec.frameH}
        screenW={spec.screenW}
        screenH={spec.screenH}
        variant="letter"
        title="Let's build something together"
        subtitle="Town Post Office"
        accentColor="#D45A45"
        bgColor="#FBF8EE"
        frameColor={TOWN_COLORS.wood}
        withStand
        chapterIndex={6}
        activeChapter={activeChapter}
        arrivedChapter={arrivedChapter}
        smoothFloatRef={smoothFloatRef}
        profile={profile}
        onMailSent={onMailSent}
      />

      {/* Animated Envelope */}
      <mesh ref={envelopeRef} position={[1.35, 0.42, -1.55]} castShadow>
        <boxGeometry args={[0.32, 0.04, 0.2]} />
        <meshStandardMaterial color="#FFFFFF" roughness={0.6} />
      </mesh>
    </BuildingShell>
  );
}
