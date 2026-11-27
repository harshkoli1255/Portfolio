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
      className="relative min-h-screen flex flex-col justify-between pt-28 pb-8 px-4 sm:px-6 lg:px-12 max-w-7xl mx-auto pointer-events-none"
    >
      {/* ================= TOP STATUS BAR & SPLASH TEXT ================= */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pointer-events-auto w-full">
        {/* Seed & Realm Coordinates Badge */}
        <div className="mc-panel px-3.5 py-1.5 flex items-center gap-2 self-start">
          <span className="w-2 h-2 bg-emerald-400 border border-black animate-ping" />
          <span className="font-pixel text-xs text-white">
            Overworld Biome // Seed: 1255-HARSH-KOLI
          </span>
        </div>

        {/* Iconic Minecraft Yellow Splash Text */}
        <div className="self-start sm:self-auto py-1 px-3">
          <span className="mc-splash text-xs sm:text-sm">
            ★ 100% Verified CNCF OpenTelemetry Code! ★
          </span>
        </div>
      </div>

      {/* ================= CENTER VIEWPORT WINDOW ================= */}
      {/* Gives unobstructed visibility to the 3D Voxel Developer & 3D Typography */}
      <div className="flex-1 flex flex-col items-center justify-center text-center my-auto py-12 pointer-events-none select-none">
        <div 
          className="transition-opacity duration-300"
          style={{ opacity: Math.max(0, 1 - scrollProgress * 2.5) }}
        >
          <div className="mc-panel px-4 py-1 inline-block border-2 border-black">
            <span className="font-pixel text-[11px] text-[#00F0FF] uppercase tracking-wider font-bold">
              ✦ 3D Voxel Engine // Scroll to Navigate Realms ✦
            </span>
          </div>
        </div>
      </div>

      {/* ================= BOTTOM ACTION & EDITORIAL BAR ================= */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-end pointer-events-auto w-full mt-auto">
        
        {/* Left (5 cols): Name & Headline */}
        <div className="md:col-span-5 space-y-2 text-center sm:text-left mc-panel p-5">
          <div className="flex items-center gap-2 justify-center sm:justify-start">
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white font-pixel leading-none">
              {name}
            </h1>
            <span className="text-[10px] font-pixel text-[#84CC16] bg-[#14290A] px-2 py-0.5 border border-[#84CC16]/40">
              Lv.35
            </span>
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

        {/* Center (3 cols): Scroll Cue */}
        <div className="hidden md:flex md:col-span-3 flex-col items-center justify-center text-center">
          <a
            href="#about"
            className="group flex flex-col items-center gap-2 text-zinc-400 hover:text-white transition-colors"
          >
            <span className="text-[11px] font-pixel text-zinc-300 tracking-wider">
              [ Scroll to Explore ]
            </span>
            <div className="w-8 h-8 mc-slot flex items-center justify-center group-hover:scale-110 transition-transform">
              <ChevronDown size={16} className="text-[#00F0FF] animate-bounce" />
            </div>
          </a>
        </div>

        {/* Right (4 cols): Action CTAs & Socials */}
        <div className="md:col-span-4 flex flex-col items-center sm:items-end gap-3">
          <div className="flex flex-wrap items-center justify-center sm:justify-end gap-2.5">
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

          {/* Social Links */}
          <div className="flex items-center gap-2 text-zinc-400">
            {profile?.github && (
              <a
                href={profile.github}
                target="_blank"
                rel="noreferrer"
                className="mc-button py-1.5 px-2 text-xs"
                title="GitHub"
              >
                <GithubIcon size={14} />
              </a>
            )}
            {profile?.linkedin && (
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer"
                className="mc-button py-1.5 px-2 text-xs"
                title="LinkedIn"
              >
                <LinkedinIcon size={14} />
              </a>
            )}
          </div>
        </div>

      </div>
    </section>
  );
}
