import React, { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { TOWN_COLORS } from '../TownMaterials';
import SpatialPortfolioDisplay from './SpatialPortfolioDisplay';

const CHAPTER_LABELS = {
  1: '01 / 06 — DEVELOPER COTTAGE',
  2: '02 / 06 — SOFTWARE STUDIO',
  3: '03 / 06 — ENGINEERING WORKSHOP',
  4: '04 / 06 — COLLABORATION HQ',
  5: '05 / 06 — HALL OF MILESTONES',
  6: '06 / 06 — TOWN POST OFFICE',
};

function getJourneyStage(pct, loading) {
  if (pct >= 100) return loading ? 'Preparing portfolio data...' : 'Ready';
  if (pct >= 85) return 'Aligning and settling...';
  if (pct >= 60) return 'Approaching the physical display...';
  if (pct >= 30) return 'Entering the building...';
  return 'Traveling toward the building...';
}

/**
 * Draws the crisp real-time scroll progress standby UI onto a CanvasTexture
 * so the physical display shows genuine approach progress (0% -> 99%)
 * without React state churn or Drei Html mount/unmount races.
 */
function drawStandbyCanvas(ctx, canvas, { chapterIndex, title, accentColor, bgColor, percent, loading }) {
  const w = canvas.width;
  const h = canvas.height;
  const accent = accentColor || '#4164AD';
  const stage = getJourneyStage(percent, loading);
  const headerLabel = CHAPTER_LABELS[chapterIndex] || title.toUpperCase();

  // Background
  ctx.fillStyle = bgColor || '#FBF8EE';
  ctx.fillRect(0, 0, w, h);

  // Top chrome bar
  ctx.fillStyle = '#F6F1E2';
  ctx.fillRect(0, 0, w, 54);
  ctx.fillStyle = 'rgba(36, 62, 50, 0.12)';
  ctx.fillRect(0, 53, w, 2);

  // Window dots
  ['#D45A45', '#FBE1A0', '#9CCB81'].forEach((c, i) => {
    ctx.beginPath();
    ctx.arc(32 + i * 22, 27, 7, 0, Math.PI * 2);
    ctx.fillStyle = c;
    ctx.fill();
  });

  // Top-left chapter badge
  ctx.fillStyle = accent;
  ctx.beginPath();
  ctx.roundRect(56, 86, 360, 40, 20);
  ctx.fill();

  ctx.fillStyle = '#FFFFFF';
  ctx.font = 'bold 16px sans-serif';
  ctx.textAlign = 'left';
  ctx.fillText(headerLabel, 78, 112);

  // Top-right percentage readout
  ctx.fillStyle = accent;
  ctx.font = 'bold 42px monospace';
  ctx.textAlign = 'right';
  ctx.fillText(`${percent}%`, w - 56, 118);

  // Center stage heading
  ctx.fillStyle = '#243E32';
  ctx.font = 'bold 40px sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(stage, w / 2, 255);

  // Progress bar track
  const barX = 140;
  const barY = 298;
  const barW = w - 280;
  const barH = 22;

  ctx.fillStyle = 'rgba(36, 62, 50, 0.12)';
  ctx.beginPath();
  ctx.roundRect(barX, barY, barW, barH, 11);
  ctx.fill();

  // Progress bar fill
  const fillW = Math.max(barH, (barW * Math.max(0, Math.min(100, percent))) / 100);
  if (percent > 0) {
    ctx.fillStyle = accent;
    ctx.beginPath();
    ctx.roundRect(barX, barY, fillW, barH, 11);
    ctx.fill();
  }

  // Bottom instruction + scroll arrow
  ctx.fillStyle = '#466155';
  ctx.font = 'bold 20px sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('Keep scrolling to explore', w / 2, 468);

  ctx.fillStyle = accent;
  ctx.font = 'bold 28px sans-serif';
  ctx.fillText('↓', w / 2, 506);
}

export default function LargePhysicalScreen({
  position = [0, 1.44, -1.78],
  frameW = 3.16,
  frameH = 1.88,
  screenW = 2.98,
  screenH = 1.70,
  title = 'Interactive Display',
  accentColor = '#4164AD',
  bgColor = '#FBF8EE',
  frameColor = TOWN_COLORS.ink,
  withStand = false,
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
  const lastPctRef = useRef(-1);

  const { canvas, ctx, texture } = useMemo(() => {
    if (typeof document === 'undefined') return { canvas: null, ctx: null, texture: null };
    const c = document.createElement('canvas');
    c.width = 1024;
    c.height = 584;
    const context = c.getContext('2d');
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    return { canvas: c, ctx: context, texture: tex };
  }, []);

  useEffect(() => {
    if (ctx && canvas && texture) {
      drawStandbyCanvas(ctx, canvas, {
        chapterIndex,
        title,
        accentColor,
        bgColor,
        percent: 0,
        loading,
      });
      texture.needsUpdate = true;
      lastPctRef.current = 0;
    }
  }, [ctx, canvas, texture, chapterIndex, title, accentColor, bgColor, loading]);

  useFrame(() => {
    if (!ctx || !canvas || !texture || !chapterIndex) return;
    const isArrived = arrivedChapter === chapterIndex;
    let nextPct = 0;
    if (isArrived) {
      nextPct = 100;
    } else {
      const f = smoothFloatRef?.current ?? 0;
      const dist = Math.abs(chapterIndex - f);
      const raw = Math.max(0, Math.min(1, 1 - dist));
      nextPct = Math.min(99, Math.round(raw * 99));
    }

    if (nextPct !== lastPctRef.current) {
      lastPctRef.current = nextPct;
      drawStandbyCanvas(ctx, canvas, {
        chapterIndex,
        title,
        accentColor,
        bgColor,
        percent: nextPct,
        loading,
      });
      texture.needsUpdate = true;
    }
  });

  useEffect(() => {
    return () => {
      texture?.dispose();
    };
  }, [texture]);

  return (
    <SpatialPortfolioDisplay
      position={position}
      frameW={frameW}
      frameH={frameH}
      screenW={screenW}
      screenH={screenH}
      frameColor={frameColor}
      withStand={withStand}
      texture={texture}
      chapterIndex={chapterIndex}
      activeChapter={activeChapter}
      arrivedChapter={arrivedChapter}
      smoothFloatRef={smoothFloatRef}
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
  );
}
