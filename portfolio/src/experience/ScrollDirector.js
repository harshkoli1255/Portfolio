import { CHAPTERS } from './ChapterRegistry.js';

function hexToRgb(hex) {
  const clean = hex.replace('#', '');
  const num = parseInt(clean, 16);
  return [(num >> 16) & 255, (num >> 8) & 255, num & 255];
}

const CHAPTER_RGB = CHAPTERS.map((c) => hexToRgb(c.bgColor));

export function interpolateChapterCssColor(chapterFloat) {
  const clamped = Math.max(0, Math.min(CHAPTERS.length - 1, chapterFloat));
  const i = Math.floor(clamped);
  const j = Math.min(CHAPTERS.length - 1, i + 1);
  const t = clamped - i;
  const [r1, g1, b1] = CHAPTER_RGB[i];
  const [r2, g2, b2] = CHAPTER_RGB[j];
  const r = Math.round(r1 + (r2 - r1) * t);
  const g = Math.round(g1 + (g2 - g1) * t);
  const b = Math.round(b1 + (b2 - b1) * t);
  return `rgb(${r}, ${g}, ${b})`;
}

/**
 * Computes continuous chapter progress (0.0 -> CHAPTERS.length - 1)
 * from actual rendered <section data-chapter="..."> anchor positions.
 */
export function computeChapterFloat(scrollY, sectionAnchors) {
  if (!sectionAnchors || sectionAnchors.length === 0) return 0;
  if (scrollY <= sectionAnchors[0]) return 0;

  const lastIdx = sectionAnchors.length - 1;
  if (scrollY >= sectionAnchors[lastIdx]) return lastIdx;

  for (let i = 0; i < lastIdx; i++) {
    const start = sectionAnchors[i];
    const end = sectionAnchors[i + 1];
    if (scrollY >= start && scrollY <= end) {
      const span = Math.max(1, end - start);
      return i + (scrollY - start) / span;
    }
  }
  return 0;
}

export function measureSectionAnchors(mainEl) {
  if (!mainEl) return CHAPTERS.map((_, i) => i * 800);
  const sections = Array.from(mainEl.querySelectorAll('section[data-chapter]')).filter(
    (el) => el.getBoundingClientRect().height > 0
  );
  if (sections.length === 0) return CHAPTERS.map((_, i) => i * 800);

  return sections.map((el, idx) => {
    if (idx === 0) return 0;
    const rect = el.getBoundingClientRect();
    return Math.max(0, rect.top + window.scrollY);
  });
}

let activeScrollCancel = null;

/** Returns true while a scripted navbar/map/continue scroll is actively running. */
export function isProgrammaticScrollActive() {
  return activeScrollCancel !== null;
}

/**
 * Interruptible cinematic scroll for Explore Town scripted navigation.
 * Immediately yields control if the user scrolls, touches, or presses navigation keys.
 */
export function cinematicScrollTo(targetY, { durationMs = 2600, reducedMotion = false } = {}) {
  if (activeScrollCancel) {
    activeScrollCancel();
    activeScrollCancel = null;
  }

  const clampedTarget = Math.max(0, Math.round(targetY));
  if (reducedMotion || durationMs <= 0) {
    window.scrollTo({ top: clampedTarget, behavior: 'instant' });
    return () => {};
  }

  const startY = window.scrollY;
  const delta = clampedTarget - startY;
  if (Math.abs(delta) < 2) {
    window.scrollTo({ top: clampedTarget, behavior: 'instant' });
    return () => {};
  }

  let rafId = null;
  let cancelled = false;
  const startTime = performance.now();

  const cleanup = () => {
    if (cancelled) return;
    cancelled = true;
    if (rafId !== null) window.cancelAnimationFrame(rafId);
    window.removeEventListener('wheel', cleanup);
    window.removeEventListener('touchstart', cleanup);
    window.removeEventListener('pointerdown', cleanup);
    window.removeEventListener('keydown', onKeyInterrupt);
    if (activeScrollCancel === cleanup) activeScrollCancel = null;
  };

  const onKeyInterrupt = (e) => {
    if (['ArrowUp', 'ArrowDown', 'PageUp', 'PageDown', 'Space', 'Home', 'End'].includes(e.code)) {
      cleanup();
    }
  };

  window.addEventListener('wheel', cleanup, { passive: true });
  window.addEventListener('touchstart', cleanup, { passive: true });
  window.addEventListener('pointerdown', cleanup, { passive: true });
  window.addEventListener('keydown', onKeyInterrupt, { passive: true });
  activeScrollCancel = cleanup;

  const step = (now) => {
    if (cancelled) return;
    const t = Math.min(1, (now - startTime) / durationMs);
    // Smooth cubic in-out for cinematic departure, travel, and arrival settle
    const eased = t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
    window.scrollTo({ top: Math.round(startY + delta * eased), behavior: 'instant' });
    if (t < 1) {
      rafId = window.requestAnimationFrame(step);
    } else {
      cleanup();
    }
  };

  rafId = window.requestAnimationFrame(step);
  return cleanup;
}

export function scrollToAnchorCinematic(anchor, { currentChapter = 0, reducedMotion = false } = {}) {
  const targetIdx = CHAPTERS.findIndex((c) => c.anchor === anchor);
  const targetEl =
    anchor === 'hero'
      ? null
      : document.querySelector(`main section#${anchor}`) || document.getElementById(anchor);
  const targetY =
    anchor === 'hero' || !targetEl
      ? 0
      : Math.max(0, Math.round(targetEl.getBoundingClientRect().top + window.scrollY));

  const chapterDelta = targetIdx >= 0 ? Math.max(1, Math.abs(targetIdx - currentChapter)) : 1;
  // ~2.5s for adjacent building, scaling gently up to ~3.4s for longer town journeys
  const durationMs = Math.min(3400, 2200 + chapterDelta * 300);
  return cinematicScrollTo(targetY, { durationMs, reducedMotion });
}
