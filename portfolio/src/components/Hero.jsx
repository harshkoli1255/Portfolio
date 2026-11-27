import React from 'react';
import { ArrowDown, Download, Mail, ChevronDown } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './Icons';

export default function Hero({ profile, projectCount = 6, prCount = 3, scrollProgress = 0 }) {
  const name = profile?.name || 'Harsh Koli';
  const title = profile?.title || 'Systems Architect & Open-Source Contributor';
  const tagline = profile?.tagline || 'Crafting robust distributed systems, upstream open-source code, and interactive voxel web experiences.';
  const location = profile?.location || 'San Francisco & Mumbai';

  return (
    <section
      id="hero"
      className="relative min-h-[92vh] sm:min-h-screen flex flex-col justify-between pt-24 sm:pt-28 pb-10 sm:pb-16 px-4 sm:px-6 lg:px-12 max-w-7xl mx-auto pointer-events-none"
    >
      {/* ================= TOP STATUS BAR ================= */}
      <div className="flex items-center justify-between pointer-events-auto w-full">
        {/* Seed Badge */}
        <div className="mc-panel px-3 py-1 flex items-center gap-2">
          <span className="w-2 h-2 bg-emerald-400 border border-black animate-ping" />
          <span className="font-pixel text-[11px] sm:text-xs text-white">
            Overworld Biome // Seed: 1255-HARSH-KOLI
          </span>
        </div>

        {/* Minimal Coordinates tag */}
        <div className="hidden sm:flex mc-panel px-3 py-1 items-center gap-2 text-[11px] font-mono text-zinc-300">
          <span className="text-[#00F0FF] font-pixel">✦ Survival Mode</span>
          <span>•</span>
          <span>XYZ: 1255 / 64 / -5000</span>
        </div>
      </div>

      {/* ================= CENTER VIEWPORT WINDOW ================= */}
      {/* 100% CLEAR WINDOW so 3D Voxel Avatar and 3D Typography are completely unobstructed */}
      <div className="flex-1 min-h-[220px] sm:min-h-[300px] pointer-events-none select-none" />

      {/* ================= BOTTOM ACTION & EDITORIAL BAR ================= */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-end pointer-events-auto w-full mt-auto">
        
        {/* Left (6 cols): Name with Minecraft Splash Text & Headline */}
        <div className="md:col-span-6 space-y-2.5 text-center sm:text-left mc-panel p-5">
          <div className="flex flex-col sm:flex-row items-center sm:items-baseline gap-2 justify-center sm:justify-start">
            <div className="flex items-center gap-2">
              <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white font-pixel leading-none">
                {name}
              </h1>
              <span className="text-[10px] font-pixel text-[#84CC16] bg-[#14290A] px-2 py-0.5 border border-[#84CC16]/40">
                Lv.35
              </span>
            </div>

            {/* Authentic Minecraft Yellow Splash Text cleanly positioned with zero collisions */}
            <div className="mt-1 sm:mt-0 sm:ml-3 inline-block">
              <span className="mc-splash text-[11px] sm:text-xs whitespace-nowrap">
                ★ 100% Verified CNCF Code! ★
              </span>
            </div>
          </div>

          <p className="text-xs sm:text-sm font-pixel font-bold text-[#00F0FF]">
            {title}
          </p>
          <p className="text-xs text-zinc-300 leading-relaxed font-sans max-w-md mx-auto sm:mx-0">
            {tagline}
          </p>

          <div className="text-[11px] font-mono text-zinc-400 pt-1 flex items-center justify-center sm:justify-start gap-2">
            <span>📍 {location}</span>
            <span>•</span>
            <span className="text-emerald-400 font-pixel">35+ Repos</span>
            <span>•</span>
            <span className="text-[#00F0FF] font-pixel">CNCF Contributor</span>
          </div>
        </div>

        {/* Center (2 cols): Scroll Cue */}
        <div className="hidden lg:flex lg:col-span-2 flex-col items-center justify-center text-center">
          <a
            href="#about"
            className="group flex flex-col items-center gap-1.5 text-zinc-400 hover:text-white transition-colors"
          >
            <span className="text-[10px] font-pixel text-zinc-300 tracking-wider">
              [ Scroll ]
            </span>
            <div className="w-7 h-7 mc-slot flex items-center justify-center group-hover:scale-110 transition-transform">
              <ChevronDown size={14} className="text-[#00F0FF] animate-bounce" />
            </div>
          </a>
        </div>

        {/* Right (4 cols): Action Buttons */}
        <div className="md:col-span-6 lg:col-span-4 flex flex-col items-center sm:items-end gap-2.5">
          <div className="flex flex-wrap items-center justify-center sm:justify-end gap-2">
            <a
              href="#projects"
              className="mc-button mc-button-primary text-xs"
            >
              <span>🛠️ Crafted Work ({projectCount})</span>
              <ArrowDown size={13} />
            </a>

            <a
              href="#opensource"
              className="mc-button text-xs"
            >
              <span>💎 CNCF PRs ({prCount})</span>
            </a>

            {profile?.resume_url && (
              <a
                href={profile.resume_url}
                target="_blank"
                rel="noreferrer"
                download="Harsh_Koli_CV.pdf"
                className="mc-button mc-button-emerald text-xs"
              >
                <Download size={13} />
                <span>CV.pdf</span>
              </a>
            )}

            <a
              href="#contact"
              className="mc-button text-xs"
            >
              <Mail size={13} />
              <span>Contact</span>
            </a>
          </div>
        </div>

      </div>
    </section>
  );
}
