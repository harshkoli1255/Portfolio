import React, { useEffect, useMemo } from 'react';
import * as THREE from 'three';
import { TOWN_COLORS } from '../TownMaterials';
import SpatialPortfolioDisplay from './SpatialPortfolioDisplay';

/**
 * Generates a crisp procedural CanvasTexture preview for the 3D physical screen
 * so the monitor/board looks alive and readable during room approach before
 * the full-resolution interactive HTML surface hands off upon arrival.
 */
function createScreenPreviewTexture({ title, subtitle, accentColor, bgColor, variant }) {
  if (typeof document === 'undefined') return null;

  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 584;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;

  // Background
  ctx.fillStyle = bgColor || '#FBF8EE';
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Top browser / app bar
  ctx.fillStyle = '#F6F1E2';
  ctx.fillRect(0, 0, canvas.width, 54);
  ctx.fillStyle = 'rgba(36, 62, 50, 0.12)';
  ctx.fillRect(0, 53, canvas.width, 2);

  // Window dots
  const dots = ['#D45A45', '#FBE1A0', '#9CCB81'];
  dots.forEach((c, i) => {
    ctx.beginPath();
    ctx.arc(32 + i * 22, 27, 7, 0, Math.PI * 2);
    ctx.fillStyle = c;
    ctx.fill();
  });

  // Title in header
  ctx.fillStyle = '#243E32';
  ctx.font = 'bold 20px sans-serif';
  ctx.fillText(title, 112, 34);

  // Section Eyebrow + Heading
  ctx.fillStyle = accentColor || '#D45A45';
  ctx.font = 'bold 16px sans-serif';
  ctx.fillText(subtitle.toUpperCase(), 56, 112);

  ctx.fillStyle = '#243E32';
  ctx.font = 'bold 40px sans-serif';
  ctx.fillText(title, 56, 158);

  // Stylized layout preview blocks matching each building's interface
  const cardBg = 'rgba(246, 241, 226, 0.9)';
  const borderCol = 'rgba(36, 62, 50, 0.14)';

  if (variant === 'widescreen' || variant === 'control-panel') {
    for (let i = 0; i < 3; i += 1) {
      const x = 56 + i * 312;
      const y = 200;
      ctx.fillStyle = cardBg;
      ctx.strokeStyle = borderCol;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect(x, y, 288, 290, 18);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = accentColor || '#4164AD';
      ctx.beginPath();
      ctx.roundRect(x + 20, y + 20, 248, 120, 12);
      ctx.fill();

      ctx.fillStyle = '#243E32';
      ctx.fillRect(x + 20, y + 164, 180, 16);
      ctx.fillStyle = 'rgba(36, 62, 50, 0.35)';
      ctx.fillRect(x + 20, y + 194, 220, 12);
      ctx.fillRect(x + 20, y + 216, 160, 12);
    }
  } else {
    for (let i = 0; i < 3; i += 1) {
      const y = 200 + i * 104;
      ctx.fillStyle = cardBg;
      ctx.strokeStyle = borderCol;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect(56, y, 912, 84, 14);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = accentColor || '#244C3C';
      ctx.fillRect(80, y + 24, 140, 14);
      ctx.fillStyle = 'rgba(36, 62, 50, 0.35)';
      ctx.fillRect(80, y + 48, 520, 12);
    }
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

export default function LargePhysicalScreen({
  position = [0, 1.44, -1.78],
  frameW = 3.16,
  frameH = 1.88,
  screenW = 2.98,
  screenH = 1.70,
  variant = 'widescreen',
  title = 'Interactive Display',
  subtitle = 'Tiny Tech Town',
  accentColor = '#4164AD',
  bgColor = '#FBF8EE',
  frameColor = TOWN_COLORS.ink,
  withStand = false,
  chapterIndex = null,
  arrivedChapter = null,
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
  const texture = useMemo(
    () =>
      createScreenPreviewTexture({
        title,
        subtitle,
        accentColor,
        bgColor,
        variant,
      }),
    [title, subtitle, accentColor, bgColor, variant]
  );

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
      arrivedChapter={arrivedChapter}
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
