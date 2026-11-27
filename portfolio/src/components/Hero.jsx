import React, { useState, useEffect } from 'react';
import { Download, ChevronDown } from 'lucide-react';
import { sound } from '../utils/audio';

const TWINKLE_STARS = [
  { top: '14%', left: '18%', delay: '0s', size: 'text-xs' },
  { top: '22%', left: '72%', delay: '0.7s', size: 'text-sm' },
  { top: '12%', left: '84%', delay: '1.3s', size: 'text-xs' },
  { top: '30%', left: '28%', delay: '1.9s', size: 'text-[10px]' },
  { top: '18%', left: '46%', delay: '0.4s', size: 'text-xs' },
  { top: '26%', left: '88%', delay: '1.1s', size: 'text-[10px]' },
];

export default function Hero({ profile, projectCount = 6, prCount = 3 }) {
  const name = profile?.name || 'Harsh Koli';
  const title = profile?.title || 'Systems Architect & Open-Source Contributor';
  const tagline =
    profile?.tagline ||
    'Crafting robust distributed systems, upstream open-source code, and interactive voxel web experiences.';
  const location = profile?.location || 'San Francisco & Mumbai';

  const [mouseOffset, setMouseOffset] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const handleMouseMove = (e) => {
      const nx = (e.clientX / window.innerWidth - 0.5) * 2;
      const ny = (e.clientY / window.innerHeight - 0.5) * 2;
      setMouseOffset({ x: nx, y: ny });
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <section
      id="hero"
      className="relative w-full min-h-[95vh] sm:min-h-screen flex flex-col justify-between pt-20 sm:pt-24 pb-12 sm:pb-16 overflow-hidden pointer-events-none"
    >
      {/* ================= FULL-BLEED TWILIGHT VOXEL HERO BACKDROP ================= */}
      <div className="absolute inset-0 -z-10 overflow-hidden pointer-events-none select-none bg-[#0A192F]">
        <img
          src="/assets/world/hero/yugaantar_hero_bg.jpg"
          alt="Twilight voxel floating islands landscape"
          style={{
            transform: `translate3d(${mouseOffset.x * -10}px, ${mouseOffset.y * -6}px, 0) scale(1.06)`,
          }}
          className="w-full h-full object-cover object-center filter brightness-90 contrast-105 transition-transform duration-300 ease-out"
        />

        {/* Twinkling Pixel Stars */}
        {TWINKLE_STARS.map((star, idx) => (
          <span
            key={idx}
            style={{ top: star.top, left: star.left, animationDelay: star.delay }}
            aria-hidden="true"
            className={`absolute ${star.size} text-[#FEF08A] animate-pulse opacity-85 drop-shadow-[0_0_6px_rgba(254,240,138,0.8)]`}
          >
            ✦
          </span>
        ))}

        {/* Soft vignette and bottom atmospheric fade into About */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#0A192F]/65 via-transparent to-[#0D1424]" />
        <div className="absolute inset-0 bg-radial-[circle_at_center] from-transparent via-transparent to-black/55" />
      </div>

      {/* ================= INNER MAX-WIDTH CONTENT CONTAINER ================= */}
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 flex-1 flex flex-col justify-between">
        {/* TOP STATUS HUD (hidden on <sm so mobile top HUD never crowds the sky) */}
        <div className="hidden sm:flex items-center justify-between pointer-events-auto w-full pt-2">
          <div className="mc-panel px-3.5 py-1.5 flex items-center gap-2">
            <span className="w-2 h-2 bg-emerald-400 border border-black animate-ping" />
            <span className="font-jersey text-sm sm:text-base text-zinc-100 tracking-wider">
              HARSH KOLI // SYSTEMS & OPEN SOURCE
            </span>
          </div>

          <div className="hidden sm:flex mc-panel px-3.5 py-1.5 items-center gap-2.5 text-xs font-mono text-zinc-300">
            <span className="text-[#00F0FF] font-pixel">✦ OVERWORLD BIOME</span>
            <span>•</span>
            <span>SEED: 1255-HARSH-KOLI</span>
          </div>
        </div>

        {/* CENTER APERTURE SO MOON & FLOATING ISLANDS BREATHE */}
        <div className="flex-1 min-h-[140px] sm:min-h-[200px] pointer-events-none select-none" />

        {/* EDITORIAL TITLE & CTA BAR */}
        <div className="pointer-events-auto w-full flex flex-col items-center text-center space-y-4 my-auto py-4">
          {/* 1. Giant 3D Stepped Pixel Logo */}
          <div className="relative inline-block animate-in fade-in zoom-in-95 duration-700">
            <h1 className="yugaantar-title text-5xl sm:text-7xl md:text-8xl lg:text-9xl tracking-tight leading-none">
              {name}
            </h1>

            {/* Golden Splash Text */}
            <div className="hidden sm:block absolute -top-5 -right-16 pointer-events-none">
              <span className="mc-splash text-xs sm:text-sm whitespace-nowrap">
                ★ 100% Verified CNCF Code! ★
              </span>
            </div>
          </div>

          {/* 2. Subtitle with Diamond Dividers */}
          <div className="flex items-center justify-center gap-2 text-xs sm:text-sm md:text-base font-jersey text-[#E2E8F0] tracking-widest uppercase">
            <span className="text-[#38BDF8]" aria-hidden="true">✦</span>
            <span>{title}</span>
            <span className="text-[#38BDF8]" aria-hidden="true">✦</span>
          </div>

          {/* 3. Narrative Tagline */}
          <p className="text-xs sm:text-sm text-zinc-100 leading-relaxed font-sans max-w-xl mx-auto drop-shadow-[0_2px_6px_rgba(0,0,0,0.85)]">
            {tagline}
          </p>

          {/* 4. Action CTA Buttons */}
          <div className="pt-2 flex flex-wrap items-center justify-center gap-3 sm:gap-4">
            <a
              href="#projects"
              onClick={() => sound.playClick()}
              className="yugaantar-btn-primary"
            >
              <span>EXPLORE CRAFTED WORK ({projectCount})</span>
              <span aria-hidden="true">→</span>
            </a>

            <a
              href="#opensource"
              onClick={() => sound.playClick()}
              className="yugaantar-btn-secondary"
            >
              <span>CNCF PULL REQUESTS ({prCount})</span>
              <span aria-hidden="true">↗</span>
            </a>

            {profile?.resume_url && (
              <a
                href={profile.resume_url}
                target="_blank"
                rel="noreferrer"
                onClick={() => sound.playClick()}
                download="Harsh_Koli_CV.pdf"
                className="mc-button mc-button-emerald text-xs py-2.5 px-3.5"
              >
                <Download size={14} aria-hidden="true" />
                <span className="font-pixel">CV.pdf</span>
              </a>
            )}
          </div>

          {/* 5. Underline Navigation Cue */}
          <div className="pt-2">
            <a
              href="#about"
              onClick={() => sound.playClick()}
              className="font-jersey text-sm sm:text-base text-[#38BDF8] hover:text-white underline decoration-dotted underline-offset-4 tracking-wider transition-colors inline-flex items-center gap-1.5"
            >
              <span>INSPECT ARCHITECTURE & LORE</span>
              <ChevronDown size={14} className="animate-bounce" aria-hidden="true" />
            </a>
          </div>

          {/* 6. Footer Coordinates & Location */}
          <div className="text-[11px] font-mono text-zinc-200 pt-1 flex items-center justify-center gap-2 drop-shadow-[0_1px_4px_rgba(0,0,0,0.9)]">
            <span>📍 {location}</span>
            <span>•</span>
            <span className="text-emerald-300 font-pixel">35+ Repos</span>
            <span>•</span>
            <span className="text-[#38BDF8] font-pixel">CNCF Contributor</span>
          </div>
        </div>
      </div>
    </section>
  );
}
