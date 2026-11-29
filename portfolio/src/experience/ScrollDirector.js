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
