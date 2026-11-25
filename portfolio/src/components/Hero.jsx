import React, { useEffect, useRef, useState } from 'react';
import { ArrowDown, Sparkles, Terminal, Code2, Download, ExternalLink } from 'lucide-react';
import { sound } from '../utils/audio';
import gsap from 'gsap';
import { PixelDiamond, PixelButton, SparkleStar, QuestChest } from './game/PixelElements';

export default function Hero({ profile, projectCount = 5, prCount = 3 }) {
  const heroRef = useRef(null);
  const bgRef = useRef(null);
  const characterRef = useRef(null);
  const titleRef = useRef(null);
  const [chestOpened, setChestOpened] = useState(false);

  // Layered Parallax with mouse movement on desktop
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const handleMouseMove = (e) => {
      const { innerWidth, innerHeight } = window;
      const xNorm = (e.clientX / innerWidth - 0.5) * 2;
      const yNorm = (e.clientY / innerHeight - 0.5) * 2;

      if (bgRef.current) {
        bgRef.current.style.transform = `scale(1.05) translate(${xNorm * -10}px, ${yNorm * -6}px)`;
      }
      if (characterRef.current) {
        characterRef.current.style.transform = `translate(${xNorm * 12}px, ${yNorm * 8}px)`;
      }
      if (titleRef.current) {
        titleRef.current.style.transform = `translate(${xNorm * -6}px, ${yNorm * -3}px)`;
      }
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const handleChestClick = () => {
    sound.playSuccess();
    setChestOpened(!chestOpened);
  };

  const name = profile?.name || 'Harsh Koli';
  const title = profile?.title || 'Senior Creative Engineer & Systems Architect';
  const tagline = profile?.tagline || 'Pioneering interactive virtual worlds, ultra-low latency backend architectures, and high-performance game web interfaces.';

  return (
    <section 
      ref={heroRef} 
      id="hero" 
      className="relative min-h-[96vh] sm:min-h-screen flex flex-col justify-between pt-24 pb-8 px-4 sm:px-8 overflow-hidden select-none"
    >
      {/* LAYER 0 & 1: High-Resolution Painted Voxel Landscape Background */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <img 
          ref={bgRef}
          src="/assets/world/hero/hero_landscape.webp" 
          alt="Developer's World Landscape" 
          className="w-full h-full object-cover object-center sm:object-bottom scale-105 transition-transform duration-700 ease-out brightness-95"
        />
        {/* Soft Vignette & Celestial Sky Atmosphere Overlay */}
        <div 
          className="absolute inset-0 pointer-events-none"
          style={{
            background: 'radial-gradient(ellipse 80% 60% at 50% 20%, rgba(11, 31, 75, 0.1) 0%, rgba(11, 31, 75, 0.65) 100%), linear-gradient(180deg, transparent 60%, #0b1f4b 100%)'
          }}
        />

        {/* Ambient Starlight Twinkle Nodes */}
        <div className="absolute top-[12%] left-[18%] animate-sparkle" style={{ animationDelay: '0.3s' }}>
          <SparkleStar size={16} color="#f7facd" />
        </div>
        <div className="absolute top-[8%] left-[48%] animate-sparkle" style={{ animationDelay: '1.2s' }}>
          <SparkleStar size={20} color="#f7facd" />
        </div>
        <div className="absolute top-[16%] right-[22%] animate-sparkle" style={{ animationDelay: '2.1s' }}>
          <SparkleStar size={18} color="#a8e27c" />
        </div>
      </div>

      {/* LAYER 2: Foreground Illustrated Developer Character (Prominent on Cliff Edge) */}
      <div 
        ref={characterRef}
        className="absolute bottom-4 sm:bottom-10 left-2 sm:left-12 lg:left-24 z-10 pointer-events-none transition-transform duration-500 ease-out w-[180px] sm:w-[360px] lg:w-[440px] opacity-40 sm:opacity-100 drop-shadow-[0_20px_35px_rgba(0,0,0,0.85)]"
      >
        <img 
          src="/assets/world/characters/developer_hero.webp" 
          alt="Developer Character"
          className="w-full h-auto object-contain filter contrast-105"
        />
      </div>

      {/* LAYER 3: Hero World Title & Integrated Sky Typography */}
      <div 
        ref={titleRef}
        className="relative z-20 max-w-7xl mx-auto w-full pt-6 sm:pt-16 pb-12 flex flex-col items-start sm:items-end text-left sm:text-right transition-transform duration-500 ease-out"
      >
        <div className="max-w-2xl flex flex-col items-start sm:items-end">
          
          {/* Subtle Sector Eyebrow */}
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#061431]/80 border border-[#2b4c8a] text-xs font-hud text-[#6ad5e7] tracking-widest uppercase mb-3 backdrop-blur-sm shadow-[2px_2px_0_0_#061431]">
            <PixelDiamond size={8} color="#a8e27c" />
            <span>NOCTURNE SECTOR // DEVELOPER'S REALM</span>
            <PixelDiamond size={8} color="#6ad5e7" />
          </div>

          {/* Large Expressive Name Typography (Integrated into sky, not inside a dashboard box!) */}
          <h1 
            className="text-4xl sm:text-6xl lg:text-7xl xl:text-8xl font-display text-[#f3f1e2] tracking-tight leading-[1.05] drop-shadow-[0_4px_24px_rgba(0,0,0,0.95)] mb-3"
            style={{ textShadow: '0 4px 30px rgba(6, 20, 49, 0.9), 0 0 40px rgba(106, 213, 231, 0.25)' }}
          >
            {name}
          </h1>

          {/* Professional Developer Title */}
          <div className="mb-4">
            <span className="font-hud text-lg sm:text-2xl text-[#a8e27c] tracking-wide uppercase drop-shadow-[0_2px_10px_rgba(0,0,0,0.8)]">
              {title}
            </span>
          </div>

          {/* Short Professional Introduction */}
          <p className="text-sm sm:text-base text-[#f3f1e2]/90 font-sans max-w-lg leading-relaxed mb-8 drop-shadow-[0_2px_8px_rgba(0,0,0,0.9)]">
            {tagline}
          </p>

          {/* Action Buttons & Secret Quest Chest */}
          <div className="flex flex-wrap items-center justify-start sm:justify-end gap-3 mb-6">
            <PixelButton 
              variant="primary" 
              size="lg"
              href="#projects"
              onClick={() => sound.playBlip(750)}
            >
              EXPLORE MISSIONS
            </PixelButton>

            <PixelButton 
              variant="secondary" 
              size="lg"
              href="#about"
              onClick={() => sound.playBlip(650)}
            >
              CHARACTER DOSSIER
            </PixelButton>

            {profile?.resume_url && (
              <PixelButton 
                variant="paper" 
                size="lg"
                icon={Download}
                href={profile.resume_url}
                download="CV.pdf"
                target="_blank"
                onClick={() => sound.playBlip(800)}
              >
                RESUME (PDF)
              </PixelButton>
            )}
          </div>

          {/* Interactive Quest Chest Secret Lore */}
          <div className="flex items-center gap-3 bg-[#061431]/85 border border-[#2b4c8a] p-2.5 px-4 shadow-[3px_3px_0_0_#061431] backdrop-blur-sm">
            <button 
              type="button" 
              onClick={handleChestClick}
              className="cursor-pointer hover:scale-105 active:scale-95 transition-transform"
              title="Open Secret Quest Chest"
            >
              <QuestChest size={32} isOpen={chestOpened} />
            </button>
            <div className="text-left font-hud text-xs">
              {chestOpened ? (
                <span className="text-[#a8e27c] font-bold">
                  [DISCOVERED]: 7+ YRS ENGINEERING // DISTRIBUTED SYSTEMS & WEBGPU ARCHITECT
                </span>
              ) : (
                <span className="text-[#f7facd]">
                  CLICK CHEST TO UNLOCK ADVENTURER'S CODEX
                </span>
              )}
            </div>
          </div>

        </div>
      </div>

      {/* LAYER 4: Bottom Scroll Indicator */}
      <div className="relative z-20 flex flex-col items-center justify-center pointer-events-auto">
        <a 
          href="#about" 
          onClick={() => sound.playBlip(500)}
          className="group flex flex-col items-center gap-1.5 text-xs font-hud text-[#f7facd] hover:text-[#a8e27c] transition-colors"
        >
          <div className="flex items-center gap-1">
            <PixelDiamond size={8} color="#f7facd" />
            <span className="tracking-widest uppercase">DESCEND INTO DEVELOPER WORLD</span>
            <PixelDiamond size={8} color="#f7facd" />
          </div>
          <div className="w-6 h-6 border-2 border-[#2b4c8a] bg-[#061431] flex items-center justify-center group-hover:border-[#a8e27c] animate-bounce shadow-[2px_2px_0_0_#061431]">
            <ArrowDown size={14} className="text-[#a8e27c]" />
          </div>
        </a>
      </div>
    </section>
  );
}
