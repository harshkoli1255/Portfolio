import React, { useEffect, useRef } from 'react';
import { SparkleStar } from './PixelElements';
import DeveloperCharacter from './DeveloperCharacter';

/**
 * WorldLandscape - Immersive Layered Game Universe Landscape
 * Inspired by Yugaantar.org's multi-tier parallax hero.
 * Layers:
 * 0: Sky Gradient + Starlight Constellation
 * 1: Luminous Celestial Moon
 * 2: Distant Cyber Mountain Ridges
 * 3: Floating Sky Islands with Cascading Data-Waterfalls
 * 4: Central Cyber Citadel / Tower Spire
 * 5: Cloud Veils & Drifting Mist
 * 6: Digital Lake with Moon Reflection & Sakura Petals
 * 7: Foreground Grassy Cliff + Sakura Tree + Developer Character
 */
export default function WorldLandscape({ onExploreClick }) {
  const containerRef = useRef(null);
  const moonRef = useRef(null);
  const islandsRef = useRef(null);
  const cloudsRef = useRef(null);
  const cliffRef = useRef(null);

  // Mouse Parallax effect
  useEffect(() => {
    const handleMouseMove = (e) => {
      if (!containerRef.current) return;
      const { innerWidth, innerHeight } = window;
      const xNorm = (e.clientX / innerWidth - 0.5) * 2;
      const yNorm = (e.clientY / innerHeight - 0.5) * 2;

      if (moonRef.current) {
        moonRef.current.style.transform = `translate(${xNorm * -8}px, ${yNorm * -4}px)`;
      }
      if (islandsRef.current) {
        islandsRef.current.style.transform = `translate(${xNorm * -16}px, ${yNorm * -8}px)`;
      }
      if (cloudsRef.current) {
        cloudsRef.current.style.transform = `translate(${xNorm * 22}px, ${yNorm * 6}px)`;
      }
      if (cliffRef.current) {
        cliffRef.current.style.transform = `translate(${xNorm * 10}px, ${yNorm * 4}px)`;
      }
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div 
      ref={containerRef}
      className="absolute inset-0 overflow-hidden pointer-events-none select-none z-0"
      style={{
        background: 'linear-gradient(180deg, #0b1f4b 0%, #123b7c 24%, #184e8f 46%, #226b9f 68%, #4f96b5 86%, #80b8cb 100%)'
      }}
    >
      {/* LAYER 0: Starfield with Twinkling Pixel Stars */}
      <div className="absolute inset-0">
        <div className="absolute top-[8%] left-[12%] animate-sparkle" style={{ animationDelay: '0.2s' }}>
          <SparkleStar size={18} color="#f7facd" />
        </div>
        <div className="absolute top-[14%] left-[28%] animate-sparkle" style={{ animationDelay: '1.4s' }}>
          <SparkleStar size={12} color="#a8e27c" />
        </div>
        <div className="absolute top-[6%] left-[45%] animate-sparkle" style={{ animationDelay: '2.1s' }}>
          <SparkleStar size={20} color="#f7facd" />
        </div>
        <div className="absolute top-[18%] left-[62%] animate-sparkle" style={{ animationDelay: '0.8s' }}>
          <SparkleStar size={14} color="#6ad5e7" />
        </div>
        <div className="absolute top-[10%] left-[82%] animate-sparkle" style={{ animationDelay: '1.9s' }}>
          <SparkleStar size={22} color="#f7facd" />
        </div>
        <div className="absolute top-[22%] left-[92%] animate-sparkle" style={{ animationDelay: '2.7s' }}>
          <SparkleStar size={10} color="#f7facd" />
        </div>
      </div>

      {/* LAYER 1: Luminous Moon & Celestial Aura */}
      <div 
        ref={moonRef}
        className="absolute top-[10%] left-[22%] sm:left-[30%] lg:left-[36%] w-[280px] sm:w-[380px] lg:w-[460px] h-[280px] sm:h-[380px] lg:h-[460px] transition-transform duration-700 ease-out"
      >
        {/* Ambient Moon Glow */}
        <div 
          className="absolute inset-0 rounded-full"
          style={{
            background: 'radial-gradient(circle, rgba(247, 250, 205, 0.45) 0%, rgba(247, 250, 205, 0.18) 45%, rgba(247, 250, 205, 0) 72%)'
          }}
        />
        {/* Crisp Moon Disk */}
        <div className="absolute inset-[24%] rounded-full bg-[#f7facd] shadow-[0_0_80px_rgba(247,250,205,0.8)] opacity-95 flex items-center justify-center">
          {/* Subtle pixel crater texture */}
          <div className="w-16 h-16 rounded-full bg-[#e8ed9d]/40 absolute top-8 left-12 blur-[1px]"></div>
          <div className="w-10 h-10 rounded-full bg-[#e8ed9d]/30 absolute bottom-14 right-14 blur-[1px]"></div>
        </div>
      </div>

      {/* LAYER 2: Distant Cyber Mountains */}
      <svg 
        className="absolute bottom-[22%] sm:bottom-[18%] left-0 w-full h-[220px] sm:h-[300px] text-[#0d2a58] opacity-70"
        viewBox="0 0 1440 320" 
        preserveAspectRatio="none"
      >
        <polygon points="0,320 0,160 140,80 280,180 440,60 620,200 800,90 980,190 1160,70 1320,180 1440,110 1440,320" fill="currentColor" />
        <polygon points="0,320 0,210 180,140 360,240 520,130 720,260 900,160 1100,240 1280,150 1440,210 1440,320" fill="#091f42" opacity="0.6" />
      </svg>

      {/* LAYER 3: Floating Sky Islands with Data Waterfalls */}
      <div 
        ref={islandsRef}
        className="absolute inset-0 transition-transform duration-500 ease-out"
      >
        {/* Floating Island Left */}
        <div className="absolute top-[28%] sm:top-[22%] left-[4%] sm:left-[8%] w-[140px] sm:w-[200px]">
          <svg viewBox="0 0 160 140" shapeRendering="crispEdges">
            {/* Island Grass Top */}
            <path d="M10 40h140v12H10z" fill="#2d6a4f" />
            <path d="M14 42h132v8H14z" fill="#52b788" />
            <path d="M20 40h40v4H20zm70 0h30v4H90z" fill="#a8e27c" />
            {/* Rocky inverted cone base */}
            <path d="M14 52h132v14H14z" fill="#1b4332" />
            <path d="M26 66h108v16H26z" fill="#10251d" />
            <path d="M42 82h76v16H42z" fill="#081410" />
            <path d="M60 98h40v14H60z" fill="#040b08" />
            <path d="M74 112h12v12H74z" fill="#020504" />
            {/* Cyber Data Waterfall pouring down */}
            <rect x="76" y="52" width="6" height="88" fill="#6ad5e7" opacity="0.85" />
            <rect x="78" y="56" width="2" height="80" fill="#f7facd" opacity="0.9" />
          </svg>
        </div>

        {/* Floating Island Right */}
        <div className="absolute top-[24%] sm:top-[18%] right-[5%] sm:right-[10%] w-[160px] sm:w-[220px]">
          <svg viewBox="0 0 180 150" shapeRendering="crispEdges">
            {/* Island Surface */}
            <path d="M10 36h160v14H10z" fill="#2d6a4f" />
            <path d="M16 38h148v8H16z" fill="#52b788" />
            <path d="M30 36h60v4H30zm80 0h36v4H110z" fill="#a8e27c" />
            {/* Crystal spire on top */}
            <polygon points="120,8 112,36 128,36" fill="#6ad5e7" />
            <polygon points="120,8 116,36 124,36" fill="#ffffff" opacity="0.7" />
            {/* Rock Base */}
            <path d="M16 50h148v16H16z" fill="#1b4332" />
            <path d="M32 66h116v18H32z" fill="#10251d" />
            <path d="M50 84h80v16H50z" fill="#081410" />
            <path d="M70 100h40v14H70z" fill="#040b08" />
            {/* Digital Waterfall */}
            <rect x="58" y="50" width="8" height="95" fill="#6ad5e7" opacity="0.8" />
            <rect x="61" y="54" width="2" height="85" fill="#a8e27c" opacity="0.9" />
          </svg>
        </div>
      </div>

      {/* LAYER 4: Central Technology Spire / Cyber Citadel */}
      <div className="absolute bottom-[28%] sm:bottom-[24%] left-[36%] sm:left-[42%] w-[140px] sm:w-[180px] lg:w-[220px]">
        <svg viewBox="0 0 200 240" shapeRendering="crispEdges">
          {/* Main Spire Base */}
          <rect x="60" y="140" width="80" height="100" fill="#091b38" />
          <rect x="68" y="148" width="64" height="92" fill="#0d2650" />
          {/* Tier 2 Spire */}
          <rect x="74" y="90" width="52" height="50" fill="#0f2e62" />
          <rect x="80" y="96" width="40" height="44" fill="#143c7e" />
          {/* Top Tower Spire */}
          <polygon points="100,10 88,90 112,90" fill="#174896" />
          <polygon points="100,10 94,90 106,90" fill="#6ad5e7" />
          {/* Glowing Beacon on summit */}
          <rect x="98" y="6" width="4" height="8" fill="#f7facd" />
          <circle cx="100" cy="8" r="16" fill="#a8e27c" opacity="0.3" />
          {/* Windows / Server Node Lights */}
          <rect x="86" y="106" width="6" height="4" fill="#a8e27c" />
          <rect x="108" y="106" width="6" height="4" fill="#6ad5e7" />
          <rect x="86" y="118" width="6" height="4" fill="#6ad5e7" />
          <rect x="108" y="118" width="6" height="4" fill="#a8e27c" />
          <rect x="76" y="160" width="8" height="6" fill="#a8e27c" />
          <rect x="96" y="160" width="8" height="6" fill="#f7facd" />
          <rect x="116" y="160" width="8" height="6" fill="#6ad5e7" />
          <rect x="76" y="180" width="8" height="6" fill="#6ad5e7" />
          <rect x="96" y="180" width="8" height="6" fill="#a8e27c" />
          <rect x="116" y="180" width="8" height="6" fill="#f7facd" />
        </svg>
      </div>

      {/* LAYER 5: Drifting Cloud Veils */}
      <div 
        ref={cloudsRef}
        className="absolute top-[28%] sm:top-[32%] -left-[10%] w-[120%] flex gap-16 pointer-events-none opacity-40 transition-transform duration-300"
      >
        <div className="w-[500px] h-[60px] rounded-full bg-gradient-to-r from-transparent via-[#f7facd]/30 to-transparent blur-md"></div>
        <div className="w-[700px] h-[80px] rounded-full bg-gradient-to-r from-transparent via-[#6ad5e7]/25 to-transparent blur-lg"></div>
      </div>

      {/* LAYER 6: Digital Lake (Nocturne Water) with Reflections & Sakura Petals */}
      <div 
        className="absolute bottom-0 left-0 w-full h-[28%] sm:h-[26%] lg:h-[24%]"
        style={{
          background: 'linear-gradient(180deg, #3780a4 0%, #25618f 12%, #194676 35%, #102f59 65%, #081a38 100%)'
        }}
      >
        {/* Moon Reflection on Lake */}
        <div 
          className="absolute top-0 left-[26%] sm:left-[32%] lg:left-[38%] w-[160px] sm:w-[220px] h-full opacity-40"
          style={{
            background: 'radial-gradient(ellipse 50% 100% at 50% 0%, rgba(247, 250, 205, 0.7) 0%, rgba(247, 250, 205, 0.15) 60%, transparent 100%)'
          }}
        />

        {/* Horizontal Water Ripple Lines */}
        <div className="absolute top-[12%] left-[10%] w-[30%] h-[2px] bg-[#6ad5e7]/50 rounded-full"></div>
        <div className="absolute top-[26%] left-[35%] w-[45%] h-[2px] bg-[#f7facd]/60 rounded-full"></div>
        <div className="absolute top-[42%] left-[20%] w-[60%] h-[3px] bg-[#6ad5e7]/40 rounded-full"></div>
        <div className="absolute top-[60%] left-[8%] w-[80%] h-[3px] bg-[#a8e27c]/30 rounded-full"></div>
        <div className="absolute top-[78%] left-[25%] w-[50%] h-[2px] bg-[#6ad5e7]/50 rounded-full"></div>

        {/* Floating Sakura Blossom Petals on Water */}
        <div className="absolute top-[18%] left-[42%] w-2 h-1 bg-[#f7dce8] rounded-full shadow-[0_0_4px_#f7dce8]"></div>
        <div className="absolute top-[32%] left-[54%] w-3 h-1.5 bg-[#f7dce8] rounded-full shadow-[0_0_4px_#f7dce8]"></div>
        <div className="absolute top-[48%] left-[62%] w-2.5 h-1 bg-[#dca9c4] rounded-full"></div>
        <div className="absolute top-[65%] left-[38%] w-3.5 h-1.5 bg-[#f7dce8] rounded-full"></div>
        <div className="absolute top-[80%] left-[70%] w-3 h-1 bg-[#f7dce8] rounded-full"></div>
      </div>

      {/* LAYER 7: Foreground Cliff with Sakura Tree & Developer Character */}
      <div 
        ref={cliffRef}
        className="absolute bottom-0 left-0 w-full sm:w-[650px] lg:w-[820px] h-[340px] sm:h-[400px] pointer-events-none transition-transform duration-300"
      >
        {/* Rocky Cliff Base (Layered Polygon) */}
        <svg 
          viewBox="0 0 600 350" 
          className="absolute bottom-0 left-0 w-full h-full drop-shadow-2xl"
          shapeRendering="crispEdges"
        >
          {/* Main Dark Rock Mass */}
          <polygon points="0,350 0,140 70,110 160,110 240,140 310,130 380,180 430,220 460,350" fill="#040c1d" />
          <polygon points="0,350 0,150 65,125 150,125 220,150 290,145 350,195 400,240 430,350" fill="#091b3b" />
          
          {/* Green Grass Turf Overhang */}
          <polygon points="0,145 0,136 75,106 165,106 245,136 315,126 385,176 430,220 420,226 380,184 310,136 235,146 155,116 70,116" fill="#1e4e37" />
          <polygon points="0,136 0,130 70,102 160,102 240,132 310,122 380,172 424,216 418,222 376,178 306,128 232,138 152,108 66,108" fill="#388158" />
          <polygon points="0,130 0,126 65,98 155,98 235,128 305,118 375,168 418,212 414,216 372,172 302,122 228,132 148,102 62,102" fill="#52b788" />
          <polygon points="20,110 50,96 110,96 150,96 200,116 230,124 220,128 140,102 100,102 45,102" fill="#a8e27c" />

          {/* Wildflowers blooming on the cliff ledge */}
          <rect x="52" y="92" width="4" height="4" fill="#f7facd" />
          <rect x="76" y="88" width="4" height="4" fill="#6ad5e7" />
          <rect x="94" y="90" width="3" height="3" fill="#f7dce8" />
          <rect x="124" y="86" width="4" height="4" fill="#f7facd" />
          <rect x="180" y="104" width="4" height="4" fill="#a8e27c" />
          <rect x="220" y="116" width="3" height="3" fill="#6ad5e7" />
          <rect x="260" y="112" width="4" height="4" fill="#f7dce8" />

          {/* Sakura Tree Trunk on Far Left */}
          <path d="M-20 280 Q 20 180, 20 80 Q 15 30, -10 0" stroke="#2c1e13" strokeWidth="28" fill="none" />
          <path d="M18 90 Q 50 60, 90 50" stroke="#3d2b1b" strokeWidth="14" fill="none" />
          <path d="M22 130 Q 60 110, 110 115" stroke="#2c1e13" strokeWidth="10" fill="none" />
          
          {/* Sakura Blossom Canopy Clusters */}
          <circle cx="10" cy="30" r="45" fill="#f7dce8" opacity="0.9" />
          <circle cx="50" cy="40" r="38" fill="#f9b4d0" opacity="0.85" />
          <circle cx="85" cy="50" r="28" fill="#f7dce8" opacity="0.9" />
          <circle cx="35" cy="15" r="32" fill="#ffffff" opacity="0.75" />
          <circle cx="105" cy="110" r="22" fill="#f9b4d0" opacity="0.85" />
        </svg>

        {/* Developer Character Seated on the Edge */}
        <div className="absolute bottom-[90px] sm:bottom-[115px] left-[150px] sm:left-[210px] lg:left-[260px] z-10">
          <DeveloperCharacter />
        </div>
      </div>
    </div>
  );
}
