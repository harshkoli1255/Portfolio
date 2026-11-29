import React, { useEffect, useRef, useState } from 'react';
import { Html } from '@react-three/drei';
import { useThree } from '@react-three/fiber';
import { AnimatePresence, motion } from 'framer-motion';
import {
  User,
  Briefcase,
  Cpu,
  GitPullRequest,
  BookOpen,
  Trophy,
  Mail,
  ArrowDown,
} from 'lucide-react';
import { TOWN_COLORS } from '../TownMaterials';
import AboutSection from '../../components/sections/AboutSection';
import ProjectsSection from '../../components/sections/ProjectsSection';
import SkillsSection from '../../components/sections/SkillsSection';
import OpenSourceSection from '../../components/sections/OpenSourceSection';
import JourneySection from '../../components/sections/JourneySection';
import ContactSection from '../../components/sections/ContactSection';
import { EASE_OUT } from '../../experience/motionTokens';

const CHAPTER_META = {
  1: { index: '01 / 06', label: 'Developer Cottage', accent: '#D45A45', Icon: User, nextAnchor: 'work', nextLabel: 'Continue to Work' },
  2: { index: '02 / 06', label: 'Software Studio', accent: '#4164AD', Icon: Briefcase, nextAnchor: 'skills', nextLabel: 'Continue to Skills' },
  3: { index: '03 / 06', label: 'Engineering Workshop', accent: '#244C3C', Icon: Cpu, nextAnchor: 'open-source', nextLabel: 'Explore Open Source' },
  4: { index: '04 / 06', label: 'Collaboration HQ', accent: '#244C3C', Icon: GitPullRequest, nextAnchor: 'journey', nextLabel: 'Continue to Journey' },
  5: { index: '05 / 06', label: 'Hall of Milestones', accent: '#B45309', Icon: Trophy, nextAnchor: 'contact', nextLabel: 'Continue to Contact' },
  6: { index: '06 / 06', label: 'Town Post Office', accent: '#D45A45', Icon: Mail, nextAnchor: 'hero', nextLabel: 'Back to Town Overview' },
};

function getJourneyStage(pct, loading) {
  if (pct >= 100) return loading ? 'Preparing portfolio data...' : 'Ready';
  if (pct >= 85) return 'Aligning and settling...';
  if (pct >= 60) return 'Approaching the physical display...';
  if (pct >= 30) return 'Entering the building...';
  return 'Traveling toward the building...';
}

export function PhysicalFrame({
  frameW = 3.16,
  frameH = 1.88,
  frameColor = TOWN_COLORS.ink,
  withStand = false,
  isArrived = false,
}) {
  return (
    <group>
      {withStand && (
        <group position={[0, -frameH / 2 - 0.14, -0.02]}>
          <mesh castShadow>
            <boxGeometry args={[0.16, 0.34, 0.08]} />
            <meshStandardMaterial color={frameColor} roughness={0.5} />
          </mesh>
          <mesh position={[0, -0.18, 0.06]} castShadow receiveShadow>
            <boxGeometry args={[0.78, 0.05, 0.32]} />
            <meshStandardMaterial color={frameColor} roughness={0.5} />
          </mesh>
        </group>
      )}

      {/* Architectural Outer Frame / Bezel */}
      <mesh castShadow receiveShadow>
        <boxGeometry args={[frameW, frameH, 0.065]} />
        <meshStandardMaterial color={frameColor} roughness={0.55} />
      </mesh>

      {/* Bottom Status LED (amber on standby, green when active) */}
      <mesh position={[frameW / 2 - 0.18, -frameH / 2 + 0.045, 0.036]}>
        <circleGeometry args={[0.018, 12]} />
        <meshBasicMaterial color={isArrived ? '#9CCB81' : '#FBE1A0'} />
      </mesh>
    </group>
  );
}

export function DisplaySurface({ screenW = 2.98, screenH = 1.70, texture }) {
  return (
    <mesh position={[0, 0, 0.036]}>
      <planeGeometry args={[screenW, screenH]} />
      <meshBasicMaterial map={texture} toneMapped={false} />
    </mesh>
  );
}

export function StandbyDisplay({
  chapterIndex,
  pixelWidth,
  pixelHeight,
  smoothFloatRef,
  isArrived,
  loading,
}) {
  const meta = CHAPTER_META[chapterIndex] || CHAPTER_META[1];
  const DestIcon = meta.Icon;
  const [percent, setPercent] = useState(0);

  useEffect(() => {
    if (isArrived) {
      setPercent(100);
      return undefined;
    }

    let rafId = 0;
    const tick = () => {
      const f = smoothFloatRef?.current ?? 0;
      const dist = Math.abs(chapterIndex - f);
      const raw = Math.max(0, Math.min(1, 1 - dist));
      const next = Math.min(99, Math.round(raw * 99));
      setPercent((prev) => (prev === next ? prev : next));
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [chapterIndex, smoothFloatRef, isArrived]);

  const stage = getJourneyStage(percent, loading);

  return (
    <motion.div
      key="standby"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.22, ease: EASE_OUT }}
      style={{ width: `${pixelWidth}px`, height: `${pixelHeight}px` }}
      data-standby-display={chapterIndex}
      className="flex flex-col justify-between overflow-hidden rounded-[6px] bg-[#FBF8EE] text-[#243E32] p-12 select-none"
    >
      {/* Top Badge */}
      <div className="flex items-center justify-between">
        <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-[#F6F1E2] border border-[#243E32]/12">
          <span
            className="w-8 h-8 rounded-full flex items-center justify-center text-white"
            style={{ backgroundColor: meta.accent }}
          >
            <DestIcon className="w-4 h-4" aria-hidden="true" />
          </span>
          <span className="font-display font-bold text-base tracking-wide uppercase text-[#243E32]">
            {meta.index} — {meta.label}
          </span>
        </div>

        <span
          className="font-mono font-bold text-3xl tabular-nums"
          style={{ color: meta.accent }}
        >
          {percent}%
        </span>
      </div>

      {/* Center Journey Stage & Progress Bar */}
      <div className="max-w-2xl mx-auto w-full text-center space-y-6">
        <p className="font-display font-bold text-4xl text-[#243E32] tracking-tight">
          {stage}
        </p>

        <div
          role="progressbar"
          aria-valuenow={percent}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label={`${meta.label} scroll arrival progress`}
          className="w-full h-4 rounded-full bg-[#243E32]/10 overflow-hidden p-0.5"
        >
          <motion.div
            className="h-full rounded-full"
            style={{ backgroundColor: meta.accent }}
            animate={{ width: `${percent}%` }}
            transition={{ duration: 0.16, ease: 'easeOut' }}
          />
        </div>
      </div>

      {/* Bottom Scroll Prompt */}
      <div className="flex flex-col items-center gap-1.5 text-[#466155]">
        <span className="text-sm font-semibold tracking-wide">
          Keep scrolling to explore
        </span>
        <motion.div
          animate={{ y: [0, 5, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ArrowDown className="w-5 h-5" style={{ color: meta.accent }} aria-hidden="true" />
        </motion.div>
      </div>
    </motion.div>
  );
}

function SpatialContent({
  chapterIndex,
  pixelWidth,
  pixelHeight,
  profile,
  publicContent,
  projects = [],
  skills = [],
  openSource = [],
  loading = false,
  activeSkillCategory = null,
  onSelectSkillCategory,
  onSelectProject,
  onFilterChange,
  onMailSent,
}) {
  const scrollRef = useRef(null);
  const meta = CHAPTER_META[chapterIndex] || CHAPTER_META[1];

  const ossCount = Array.isArray(openSource?.contributions)
    ? openSource.contributions.length
    : Array.isArray(openSource)
      ? openSource.length
      : 0;

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = 0;
    }
  }, [chapterIndex]);

  const handleContinue = (e) => {
    e.preventDefault();
    const target =
      document.querySelector(`main section#${meta.nextAnchor}`) ||
      document.querySelector(`main #${meta.nextAnchor}`);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else if (meta.nextAnchor === 'hero') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <motion.div
      key={`content-${chapterIndex}`}
      initial={{ opacity: 0, scale: 0.985 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.28, ease: EASE_OUT }}
      style={{
        width: `${pixelWidth}px`,
        height: `${pixelHeight}px`,
      }}
      data-spatial-display={chapterIndex}
      className="flex flex-col overflow-hidden rounded-[6px] bg-[#FBF8EE] text-[#243E32] shadow-inner select-text"
    >
      {/* Display Top Chrome Bar */}
      <div className="px-6 py-2.5 bg-[#F6F1E2] border-b border-[#243E32]/12 flex items-center justify-between gap-4 shrink-0">
        <div className="flex items-center gap-2.5">
          <span className="w-2.5 h-2.5 rounded-full bg-[#D45A45]" aria-hidden="true" />
          <span className="w-2.5 h-2.5 rounded-full bg-[#FBE1A0]" aria-hidden="true" />
          <span className="w-2.5 h-2.5 rounded-full bg-[#9CCB81]" aria-hidden="true" />
          <span
            className="ml-2 w-2 h-2 rounded-full shrink-0"
            style={{ backgroundColor: meta.accent }}
            aria-hidden="true"
          />
          <span className="text-xs font-semibold uppercase tracking-wider text-[#466155]">
            {meta.index}
          </span>
          <span className="font-display font-bold text-sm text-[#243E32]">
            {meta.label}
          </span>
        </div>

        <span className="text-[11px] font-medium text-[#244C3C] bg-[#244C3C]/10 px-2.5 py-0.5 rounded-full">
          Ready · 100%
        </span>
      </div>

      {/* Scrollable Portfolio Section Body */}
      <div
        ref={scrollRef}
        className="flex-1 overflow-y-auto focused-section-body"
        style={{ overscrollBehaviorY: 'auto' }}
      >
        {chapterIndex === 1 && (
          <AboutSection
            profile={profile}
            publicContent={publicContent}
            projects={projects}
            openSource={openSource}
            projectCount={projects.length}
            ossCount={ossCount}
          />
        )}
        {chapterIndex === 2 && (
          <ProjectsSection
            projects={projects}
            loading={loading}
            onSelectProject={onSelectProject}
            onFilterChange={onFilterChange}
          />
        )}
        {chapterIndex === 3 && (
          <SkillsSection
            skills={skills}
            projects={projects}
            openSource={openSource}
            activeCategory={activeSkillCategory}
            onSelectCategory={onSelectSkillCategory}
            onSelectProject={onSelectProject}
          />
        )}
        {chapterIndex === 4 && (
          <OpenSourceSection openSource={openSource} loading={loading} />
        )}
        {chapterIndex === 5 && (
          <JourneySection publicContent={publicContent} />
        )}
        {chapterIndex === 6 && (
          <ContactSection profile={profile} onMailSent={onMailSent} />
        )}
      </div>

      {/* Bottom Continuation Bar */}
      <div className="px-6 py-2.5 bg-[#F6F1E2] border-t border-[#243E32]/12 flex items-center justify-between gap-4 text-xs shrink-0">
        <span className="text-[#466155] font-medium">
          Scroll inside display or continue to exit room
        </span>
        <button
          type="button"
          onClick={handleContinue}
          className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-[#FBF8EE] font-semibold transition-opacity hover:opacity-90 town-focus cursor-pointer"
          style={{ backgroundColor: meta.accent }}
        >
          <span>{meta.nextLabel}</span>
          <span aria-hidden="true">{chapterIndex === 6 ? '↑' : '→'}</span>
        </button>
      </div>
    </motion.div>
  );
}

export default function SpatialPortfolioDisplay({
  position = [0, 1.44, -1.78],
  frameW = 3.16,
  frameH = 1.88,
  screenW = 2.98,
  screenH = 1.70,
  frameColor = TOWN_COLORS.ink,
  withStand = false,
  texture = null,
  chapterIndex = null,
  activeChapter = 0,
  arrivedChapter = null,
  smoothFloatRef = null,
  profile,
  publicContent,
  projects = [],
  skills = [],
  openSource = [],
  loading = false,
  activeSkillCategory = null,
  onSelectSkillCategory,
  onSelectProject,
  onFilterChange,
  onMailSent,
}) {
  const { size } = useThree();
  const isDesktop = (size?.width || 1440) >= 1024;
  const isArrived =
    Boolean(chapterIndex) && arrivedChapter === chapterIndex && isDesktop;
  const isApproaching =
    Boolean(chapterIndex) &&
    isDesktop &&
    !isArrived &&
    activeChapter === chapterIndex;

  const pixelWidth = Math.round(screenW * 400);
  const pixelHeight = Math.round(screenH * 400);

  return (
    <group position={position}>
      <PhysicalFrame
        frameW={frameW}
        frameH={frameH}
        frameColor={frameColor}
        withStand={withStand}
        isArrived={isArrived}
      />

      <DisplaySurface screenW={screenW} screenH={screenH} texture={texture} />

      {isArrived && (
        <Html
          transform
          distanceFactor={1}
          position={[0, 0, 0.039]}
          zIndexRange={[15, 0]}
          pointerEvents="auto"
        >
          <SpatialContent
            chapterIndex={chapterIndex}
            pixelWidth={pixelWidth}
            pixelHeight={pixelHeight}
            profile={profile}
            publicContent={publicContent}
            projects={projects}
            skills={skills}
            openSource={openSource}
            loading={loading}
            activeSkillCategory={activeSkillCategory}
            onSelectSkillCategory={onSelectSkillCategory}
            onSelectProject={onSelectProject}
            onFilterChange={onFilterChange}
            onMailSent={onMailSent}
          />
        </Html>
      )}
    </group>
  );
}
