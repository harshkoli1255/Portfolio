import React, { useEffect, useRef, useState } from 'react';
import { ArrowDown, Sparkles, Terminal, Code2, Download, ExternalLink, Gamepad2 } from 'lucide-react';
import { sound } from '../utils/audio';
import gsap from 'gsap';
import WorldLandscape from './game/WorldLandscape';
import { PixelDiamond, PixelButton, QuestBadge, QuestChest, HUDCoordinates } from './game/PixelElements';

export default function Hero({ profile, projectCount = 5, prCount = 3 }) {
  const heroRef = useRef(null);
  const [chestOpened, setChestOpened] = useState(false);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion || !heroRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.hero-ui-reveal', {
        opacity: 0,
        y: 20,
        duration: 0.8,
        stagger: 0.1,
        ease: 'power2.out',
        delay: 0.2
      });
    }, heroRef);

    return () => ctx.revert();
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
      className="relative min-h-[96vh] sm:min-h-screen flex flex-col justify-between pt-24 pb-8 px-4 sm:px-8 overflow-hidden"
    >
      {/* Immersive Parallax World Landscape (Background & Midground & Foreground Cliff) */}
      <WorldLandscape />

      {/* Hero UI Overlay Container */}
      <div className="relative z-10 max-w-7xl mx-auto w-full pt-8 sm:pt-14 pb-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column Spacer for Landscape Character on desktop */}
          <div className="hidden lg:block lg:col-span-5 h-[380px] pointer-events-none">
            {/* The Developer character and cliff is rendered by WorldLandscape in this zone */}
          </div>

          {/* Right Column: Hero World HUD & Title */}
          <div className="lg:col-span-7 flex flex-col items-start lg:items-end text-left lg:text-right">
            
            {/* Realm & HUD Coordinates Badge */}
            <div className="hero-ui-reveal flex flex-wrap items-center gap-2 mb-4">
              <HUDCoordinates coords="SECTOR: 01 // REALM: NOCTURNE // ONLINE" />
              <QuestBadge variant="lime">
                {profile?.status || 'QUEST: AVAILABLE FOR HIRE'}
              </QuestBadge>
            </div>

            {/* Expressive Hero Name Title (Yugaantar style) */}
            <div className="hero-ui-reveal mb-3">
              <div className="inline-flex items-center gap-2 font-hud text-xs text-[#6ad5e7] tracking-widest uppercase mb-1">
                <PixelDiamond size={10} color="#6ad5e7" />
                <span>PRINCIPAL CREATIVE ARCHITECT</span>
                <PixelDiamond size={10} color="#6ad5e7" />
              </div>
              <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-[#f3f1e2] font-sans drop-shadow-[0_4px_16px_rgba(0,0,0,0.8)]">
                {name}
              </h1>
            </div>

            {/* Sub-Title / Class */}
            <div className="hero-ui-reveal mb-6">
              <h2 className="text-lg sm:text-2xl font-hud text-[#a8e27c] tracking-wide uppercase">
                {title}
              </h2>
            </div>

            {/* Story Lore / Description Box */}
            <div className="hero-ui-reveal max-w-xl bg-[#061431]/85 border-2 border-[#2b4c8a] p-4 sm:p-5 shadow-[4px_4px_0_0_#061431] backdrop-blur-sm mb-6">
              <p className="text-sm sm:text-base text-[#f3f1e2]/90 font-sans leading-relaxed">
                {tagline}
              </p>
              
              {/* Telemetry Stats inside Story Box */}
              <div className="mt-4 pt-3 border-t border-[#2b4c8a]/60 grid grid-cols-3 gap-2 text-center font-hud">
                <div className="bg-[#112a60]/80 p-2 border border-[#2b4c8a]/40">
                  <span className="block text-xl font-bold text-[#a8e27c]">{projectCount}+</span>
                  <span className="text-[10px] text-[#a7b6d6] uppercase">MISSIONS</span>
                </div>
                <div className="bg-[#112a60]/80 p-2 border border-[#2b4c8a]/40">
                  <span className="block text-xl font-bold text-[#6ad5e7]">{prCount}+</span>
                  <span className="text-[10px] text-[#a7b6d6] uppercase">OPEN SOURCE</span>
                </div>
                <div className="bg-[#112a60]/80 p-2 border border-[#2b4c8a]/40">
                  <span className="block text-xl font-bold text-[#f7facd]">100%</span>
                  <span className="text-[10px] text-[#a7b6d6] uppercase">UPTIME</span>
                </div>
              </div>
            </div>

            {/* Action Buttons Cluster */}
            <div className="hero-ui-reveal flex flex-wrap items-center gap-3 mb-6">
              <PixelButton 
                variant="primary" 
                size="md"
                href="#projects"
                onClick={() => sound.playBlip(750)}
              >
                MISSION ARCHIVE
              </PixelButton>

              <PixelButton 
                variant="secondary" 
                size="md"
                href="#about"
                onClick={() => sound.playBlip(650)}
              >
                EXPLORE CHARACTER
              </PixelButton>

              {profile?.resume_url && (
                <PixelButton 
                  variant="paper" 
                  size="md"
                  icon={Download}
                  href={profile.resume_url}
                  download="CV.pdf"
                  target="_blank"
                  onClick={() => sound.playBlip(800)}
                >
                  CV.PDF
                </PixelButton>
              )}
            </div>

            {/* Interactive Quest Chest Secret Reward */}
            <div className="hero-ui-reveal flex items-center gap-3 bg-[#112a60]/70 border border-[#2b4c8a] p-2 px-3">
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
                    [UNLOCKED]: 7+ YRS CODING XP // MULTI-AGENT ARCHITECTURE SPECIALIST
                  </span>
                ) : (
                  <span className="text-[#f7facd]">
                    CLICK CHEST TO UNLOCK ADVENTURE LORE
                  </span>
                )}
              </div>
            </div>

          </div>

        </div>
      </div>

      {/* Bottom Scroll Indicator (Prompting Descent into World) */}
      <div className="relative z-10 flex flex-col items-center justify-center pointer-events-auto">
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
          <div className="w-6 h-6 border-2 border-[#2b4c8a] bg-[#061431] flex items-center justify-center group-hover:border-[#a8e27c] animate-bounce">
            <ArrowDown size={14} className="text-[#a8e27c]" />
          </div>
        </a>
      </div>
    </section>
  );
}
