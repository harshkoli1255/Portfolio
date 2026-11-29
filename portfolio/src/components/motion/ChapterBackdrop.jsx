import React from 'react';
import { CHAPTERS } from '../../experience/ChapterRegistry';

const CHAPTER_GLOWS = [
  { primary: '#FF7A2F', secondary: '#4F7BFF', tertiary: '#34D399' },
  { primary: '#FB7185', secondary: '#FBBF24', tertiary: '#FF7A2F' },
  { primary: '#38BDF8', secondary: '#A855F7', tertiary: '#FF7A2F' },
  { primary: '#34D399', secondary: '#38BDF8', tertiary: '#FBBF24' },
  { primary: '#91C943', secondary: '#38BDF8', tertiary: '#A855F7' },
  { primary: '#FBBF24', secondary: '#FF7A2F', tertiary: '#FB7185' },
  { primary: '#FF7A2F', secondary: '#FB7185', tertiary: '#FBBF24' },
];

/**
 * Twilight Atelier background environment: dot-matrix architectural grid,
 * diagonal studio light wash, colorful chapter glows, and high-contrast scrim.
 */
export default function ChapterBackdrop({ activeChapter = 0 }) {
  const glow = CHAPTER_GLOWS[activeChapter] || CHAPTER_GLOWS[0];
  const ch = CHAPTERS[activeChapter] || CHAPTERS[0];

  return (
    <div aria-hidden="true" className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
      {/* Architectural Dot-Matrix Grid */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: 'radial-gradient(rgba(248, 250, 252, 0.1) 1px, transparent 1px)',
          backgroundSize: '28px 28px',
        }}
      />

      {/* Colorful Multi-Tone Studio Light Pools */}
      <div
        className="absolute -right-24 top-[6%] w-[660px] h-[660px] rounded-full blur-[130px] transition-colors duration-700"
        style={{ backgroundColor: glow.primary, opacity: 0.22 }}
      />
      <div
        className="absolute right-[15%] bottom-[-12%] w-[540px] h-[540px] rounded-full blur-[135px] transition-colors duration-700"
        style={{ backgroundColor: glow.secondary, opacity: 0.18 }}
      />
      <div
        className="absolute -left-24 top-[20%] w-[460px] h-[460px] rounded-full blur-[135px] transition-colors duration-700"
        style={{ backgroundColor: glow.tertiary, opacity: 0.13 }}
      />

      {/* Subtle Active Chapter Tag */}
      <div className="hidden lg:block absolute left-8 bottom-10 font-mono text-xs tracking-widest text-[#CBD5E1]/40 select-none">
        {ch.codeLabel}
      </div>

      {/* Left Readability Scrim so foreground text stays crisp */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(90deg, rgba(18,16,26,0.72) 0%, rgba(18,16,26,0.34) 54%, rgba(18,16,26,0.08) 100%)',
        }}
      />
    </div>
  );
}
