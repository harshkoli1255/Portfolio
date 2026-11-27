import React from 'react';
import { ArrowDown, Download, Mail, ChevronDown, ExternalLink } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './Icons';
import { sound } from '../utils/audio';

export default function Hero({ profile, projectCount = 6, prCount = 3, scrollProgress = 0 }) {
  const name = profile?.name || 'Harsh Koli';
  const title = profile?.title || 'Systems Architect & Open-Source Contributor';
  const tagline = profile?.tagline || 'Crafting robust distributed systems, upstream open-source code, and interactive voxel web experiences.';
  const location = profile?.location || 'San Francisco & Mumbai';

  return (
    <section
      id="hero"
      className="relative min-h-[95vh] sm:min-h-screen flex flex-col justify-between pt-20 sm:pt-24 pb-12 sm:pb-16 px-4 sm:px-6 lg:px-12 max-w-7xl mx-auto overflow-hidden pointer-events-none"
    >
      {/* ================= YUGAANTAR TWILIGHT VOXEL HERO BACKGROUND ================= */}
      <div className="absolute inset-0 -z-10 overflow-hidden pointer-events-none select-none">
        <img
          src="/assets/world/hero/yugaantar_hero_bg.jpg"
          alt="Yugaantar Inspired Voxel Realm"
          className="w-full h-full object-cover object-center filter brightness-90 contrast-105"
        />
        {/* Soft vignette and bottom atmospheric fade */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#0A192F]/60 via-transparent to-[#13151F]" />
        <div className="absolute inset-0 bg-radial-[circle_at_center] from-transparent via-transparent to-black/60" />
      </div>

      {/* ================= TOP STATUS HUD ================= */}
      <div className="flex items-center justify-between pointer-events-auto w-full pt-2">
        {/* Presented Badge */}
        <div className="mc-panel px-3.5 py-1.5 flex items-center gap-2">
          <span className="w-2 h-2 bg-emerald-400 border border-black animate-ping" />
          <span className="font-jersey text-sm sm:text-base text-zinc-100 tracking-wider">
            SCALER & SYSTEMS ARCHITECT PRESENTS
          </span>
        </div>

        {/* Minimal Coordinates tag */}
        <div className="hidden sm:flex mc-panel px-3.5 py-1.5 items-center gap-2.5 text-xs font-mono text-zinc-300">
          <span className="text-[#00F0FF] font-pixel">✦ OVERWORLD BIOME</span>
          <span>•</span>
          <span>SEED: 1255-HARSH-KOLI</span>
        </div>
      </div>

      {/* ================= CENTER VIEWPORT WINDOW (3D HERO STAGE) ================= */}
      {/* Provides spacious aperture so the moon, character, and floating islands breathe */}
      <div className="flex-1 min-h-[160px] sm:min-h-[220px] pointer-events-none select-none" />

      {/* ================= YUGAANTAR EDITORIAL TITLE & CTA BAR ================= */}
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
          <span className="text-[#38BDF8]">✦</span>
          <span>{title}</span>
          <span className="text-[#38BDF8]">✦</span>
        </div>

        {/* 3. Narrative Tagline */}
        <p className="text-xs sm:text-sm text-zinc-200 leading-relaxed font-sans max-w-xl mx-auto drop-shadow-md">
          {tagline}
        </p>

        {/* 4. Action CTA Buttons (Yugaantar Style) */}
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
        <div className="text-[11px] font-mono text-zinc-300 pt-1 flex items-center justify-center gap-2 drop-shadow-sm">
          <span>📍 {location}</span>
          <span>•</span>
          <span className="text-emerald-400 font-pixel">35+ Repos</span>
          <span>•</span>
          <span className="text-[#00F0FF] font-pixel">CNCF Contributor</span>
        </div>

      </div>
    </section>
  );
}
