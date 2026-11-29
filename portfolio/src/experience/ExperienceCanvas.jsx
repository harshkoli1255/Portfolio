import React, { Component, useEffect, useMemo, useRef, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import CameraRig from './CameraRig';
import { CHAPTERS } from './ChapterRegistry';
import TownTerrain from '../world/terrain/TownTerrain';
import TownVegetation from '../world/vegetation/TownVegetation';
import {
  CollaborationBridge,
  SunsetSquare,
} from '../world/buildings/TownLandmarks';
import {
  CollaborationHQBuilding,
  DeveloperCottageBuilding,
  EngineeringWorkshopBuilding,
  PostOfficeBuilding,
  SoftwareStudioBuilding,
  HallOfMilestonesBuilding,
} from '../world/buildings/DedicatedBuildings';
import ProjectBuilding from '../world/buildings/ProjectBuilding';
import TownAtmosphere from '../world/props/TownAtmosphere';
import TownFallback from '../components/studio/TownFallback';
import { projectStructure } from '../utils/projectWorld';

class WebGLErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) {
      return <TownFallback />;
    }
    return this.props.children;
  }
}

function isWebGLAvailable() {
  try {
    const canvas = document.createElement('canvas');
    return !!(
      window.WebGLRenderingContext &&
      (canvas.getContext('webgl') || canvas.getContext('webgl2'))
    );
  } catch {
    return false;
  }
}

export default function ExperienceCanvas({
  activeChapter = 0,
  arrivedChapter = null,
  onArrivedChapterChange,
  onDisplayBoundsChange,
  chapterFloatRef,
  profile,
  publicContent,
  projects = [],
  skills = [],
  openSource = [],
  loading = false,
  activeSkillCategory = null,
  mailSent = false,
  onSelectProject,
  onSelectSkillCategory,
  onFilterChange,
  onMailSent,
  reducedMotion = false,
}) {
  const [contextLost, setContextLost] = useState(false);
  const [isHidden, setIsHidden] = useState(false);
  const [hoveredProjectId, setHoveredProjectId] = useState(null);
  const [webglSupported] = useState(() => isWebGLAvailable());
  const [isCompactViewport, setIsCompactViewport] = useState(
    () => typeof window !== 'undefined' && window.innerWidth < 768
  );

  useEffect(() => {
    const onResize = () => setIsCompactViewport(window.innerWidth < 768);
    window.addEventListener('resize', onResize, { passive: true });
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const exteriorInteractive = arrivedChapter === null && activeChapter === 0;

  useEffect(() => {
    if (!exteriorInteractive) {
      setHoveredProjectId(null);
      document.body.style.cursor = 'auto';
    }
  }, [exteriorInteractive]);

  const ambientRef = useRef();
  const hemiRef = useRef();
  const keyLightRef = useRef();
  const lampIntensityRef = useRef(0);
  const windowGlowRef = useRef(0.15);
  const smoothFloatRef = useRef(0);

  useEffect(() => {
    const onVisibility = () => setIsHidden(document.hidden);
    document.addEventListener('visibilitychange', onVisibility);
    return () => document.removeEventListener('visibilitychange', onVisibility);
  }, []);

  const townStructures = useMemo(
    () => (Array.isArray(projects) ? projects.slice(0, 8).map((p, idx) => projectStructure(p, idx)) : []),
    [projects]
  );

  if (!webglSupported || contextLost) {
    return <TownFallback />;
  }

  const ossCount = Array.isArray(openSource?.contributions)
    ? openSource.contributions.length
    : Array.isArray(openSource)
      ? openSource.length
      : 0;

  return (
    <WebGLErrorBoundary>
      <div
        aria-hidden={activeChapter === 0 ? 'true' : undefined}
        className="fixed inset-0 z-0"
      >
        <Canvas
          shadows="percentage"
          dpr={isCompactViewport ? [1, 1.35] : [1, 1.75]}
          frameloop={isHidden ? 'never' : reducedMotion ? 'demand' : 'always'}
          camera={{ position: CHAPTERS[0].cameraPos, fov: isCompactViewport ? 50 : 45, near: 0.15, far: 120 }}
          gl={{ antialias: true, alpha: false, powerPreference: 'high-performance' }}
          onPointerMissed={() => {
            setHoveredProjectId(null);
            document.body.style.cursor = 'auto';
          }}
          onCreated={({ gl }) => {
            gl.domElement.addEventListener(
              'webglcontextlost',
              (e) => {
                e.preventDefault();
                setContextLost(true);
              },
              false
            );
          }}
        >
          <color attach="background" args={[CHAPTERS[0].skyColor]} />
          <fog attach="fog" args={[CHAPTERS[0].fogColor, 26, 68]} />

          <ambientLight ref={ambientRef} intensity={CHAPTERS[0].ambientIntensity} color="#FFFBF2" />
          <hemisphereLight
            ref={hemiRef}
            args={[CHAPTERS[0].hemiSkyColor, CHAPTERS[0].hemiGroundColor, CHAPTERS[0].hemiIntensity]}
          />
          <directionalLight
            ref={keyLightRef}
            position={CHAPTERS[0].keyLightPos}
            intensity={CHAPTERS[0].keyLightIntensity}
            color={CHAPTERS[0].keyLightColor}
            castShadow
            shadow-mapSize={[1024, 1024]}
            shadow-camera-left={-22}
            shadow-camera-right={22}
            shadow-camera-top={22}
            shadow-camera-bottom={-22}
            shadow-camera-near={2}
            shadow-camera-far={65}
            shadow-bias={-0.0005}
          />

          <CameraRig
            chapterFloatRef={chapterFloatRef}
            smoothFloatRef={smoothFloatRef}
            onArrivedChapterChange={onArrivedChapterChange}
            onDisplayBoundsChange={onDisplayBoundsChange}
            reducedMotion={reducedMotion}
            ambientRef={ambientRef}
            hemiRef={hemiRef}
            keyLightRef={keyLightRef}
            lampIntensityRef={lampIntensityRef}
            windowGlowRef={windowGlowRef}
          />

          <TownTerrain reducedMotion={reducedMotion} />
          <TownVegetation reducedMotion={reducedMotion} />

          {/* 6 Dedicated Buildings with Position-Gated Diegetic Interfaces */}
          <DeveloperCottageBuilding
            activeChapter={activeChapter}
            arrivedChapter={arrivedChapter}
            smoothFloatRef={smoothFloatRef}
            profile={profile}
            publicContent={publicContent}
            projects={projects}
            openSource={openSource}
          />

          <SoftwareStudioBuilding
            activeChapter={activeChapter}
            arrivedChapter={arrivedChapter}
            smoothFloatRef={smoothFloatRef}
            projects={projects}
            loading={loading}
            onSelectProject={onSelectProject}
            onFilterChange={onFilterChange}
          />

          <group name="project-avenue">
            {townStructures.map((structure) => {
              const pKey = structure.project.id ?? structure.project.slug ?? structure.seed;
              return (
                <ProjectBuilding
                  key={pKey}
                  structure={structure}
                  isHovered={exteriorInteractive && hoveredProjectId === pKey}
                  exteriorInteractive={exteriorInteractive}
                  onHoverChange={(nextHovered) => {
                    setHoveredProjectId((prev) => {
                      if (nextHovered) return pKey;
                      return prev === pKey ? null : prev;
                    });
                  }}
                  onSelectProject={onSelectProject}
                  windowGlowRef={windowGlowRef}
                  reducedMotion={reducedMotion}
                />
              );
            })}
          </group>

          <EngineeringWorkshopBuilding
            activeChapter={activeChapter}
            arrivedChapter={arrivedChapter}
            smoothFloatRef={smoothFloatRef}
            skills={skills}
            projects={projects}
            openSource={openSource}
            activeCategory={activeSkillCategory}
            onSelectCategory={onSelectSkillCategory}
            onSelectProject={onSelectProject}
            reducedMotion={reducedMotion}
          />

          <CollaborationBridge reducedMotion={reducedMotion} />
          <CollaborationHQBuilding
            activeChapter={activeChapter}
            arrivedChapter={arrivedChapter}
            smoothFloatRef={smoothFloatRef}
            openSource={openSource}
            loading={loading}
          />

          <HallOfMilestonesBuilding
            activeChapter={activeChapter}
            arrivedChapter={arrivedChapter}
            smoothFloatRef={smoothFloatRef}
            publicContent={publicContent}
            profile={profile}
          />

          <SunsetSquare lampIntensityRef={lampIntensityRef} windowGlowRef={windowGlowRef} />
          <PostOfficeBuilding
            activeChapter={activeChapter}
            arrivedChapter={arrivedChapter}
            smoothFloatRef={smoothFloatRef}
            profile={profile}
            onMailSent={onMailSent}
            mailSent={mailSent}
            reducedMotion={reducedMotion}
          />

          <TownAtmosphere reducedMotion={reducedMotion} />
        </Canvas>
      </div>
    </WebGLErrorBoundary>
  );
}
