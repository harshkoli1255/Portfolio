import React from 'react';
import { User, Shield, Terminal, MapPin, Award, BookOpen, Compass, Code2, Sparkles, GraduationCap, Target } from 'lucide-react';
import { PixelDiamond, PixelButton } from './game/PixelElements';
import { sound } from '../utils/audio';

export default function AboutSection({ profile, projectCount = 5, prCount = 3, education = [] }) {
  const name = profile?.name || 'Harsh Koli';
  const title = profile?.title || 'Senior Creative Engineer & Systems Architect';
  const bio = profile?.bio || 'Passionate software craftsman bridging systems engineering and high-end interactive visual design. Focused on building zero-compromise digital experiences, distributed backends, and creative interfaces.';

  return (
    <section 
      id="about" 
      className="relative py-24 sm:py-32 px-4 sm:px-8 paper-theme overflow-hidden"
      style={{
        backgroundImage: 'url(/assets/world/environments/paper_texture.webp)',
        backgroundRepeat: 'repeat',
        backgroundSize: '800px auto'
      }}
    >
      {/* Organic Terrain Divider at Top Transitioning from Night Sky */}
      <div className="absolute top-0 left-0 right-0 h-12 overflow-hidden pointer-events-none -translate-y-[98%]">
        <svg viewBox="0 0 1440 60" preserveAspectRatio="none" className="w-full h-full fill-[#0b1f4b]">
          <polygon points="0,0 360,40 720,15 1080,50 1440,20 1440,0 0,0" />
        </svg>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto">
        
        {/* Editorial Section Header */}
        <div className="mb-14 text-center sm:text-left">
          <div className="inline-flex items-center gap-2 font-hud text-xs text-[#8b3a2b] uppercase tracking-widest mb-2 px-2.5 py-0.5 bg-[#ebe5d0] border border-[#cbbf9f]">
            <PixelDiamond size={8} color="#8b3a2b" />
            <span>FIELD GUIDE // CHARACTER DOSSIER</span>
            <PixelDiamond size={8} color="#8b3a2b" />
          </div>
          <h2 className="text-3xl sm:text-5xl lg:text-6xl font-display text-[#0f2753] tracking-tight mb-3">
            THE ARTISAN'S CODEX
          </h2>
          <p className="text-sm sm:text-base font-sans text-[#4a5d80] max-w-2xl leading-relaxed">
            An editorial introduction to architectural principles, academic pedigree, and active engineering pursuits.
          </p>
        </div>

        {/* Asymmetrical Editorial Composition */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          
          {/* Left Column (5 Cols): Large Illustrated Character Showcase & Genuine Verified Stats */}
          <div className="lg:col-span-5 flex flex-col items-center">
            
            {/* Illustrated Character Frame on Parchment Paper Card */}
            <div className="w-full paper-card p-6 border-2 border-[#cbbf9f] relative overflow-hidden group">
              {/* Paper Stamp Accent */}
              <div className="absolute top-3 right-3 px-2 py-0.5 bg-[#dfd6be] border border-[#cbbf9f] font-hud text-[11px] text-[#8b3a2b] uppercase tracking-wider">
                VERIFIED ARCHITECT
              </div>

              {/* Character Image */}
              <div className="relative w-full flex items-center justify-center py-4 bg-[#f4f0e1] border border-[#cbbf9f]">
                <img 
                  src="/assets/world/characters/developer_hero.webp" 
                  alt="Developer Character Portrait"
                  className="w-[260px] sm:w-[320px] h-auto object-contain filter drop-shadow-md"
                />
              </div>

              {/* Character Identity Caption */}
              <div className="mt-4 pt-3 border-t border-[#cbbf9f] flex items-center justify-between font-hud text-xs text-[#0f2753]">
                <span className="font-bold uppercase">{name}</span>
                <span className="text-[#4a5d80]">{profile?.location || 'Worldwide / Remote'}</span>
              </div>
            </div>

            {/* Genuine Verified Statistics Strip (No fictional HP/MP) */}
            <div className="w-full mt-4 grid grid-cols-3 gap-2 text-center font-hud">
              <div className="paper-card p-3">
                <span className="block text-2xl font-bold text-[#0f2753]">{projectCount}</span>
                <span className="text-[10px] text-[#4a5d80] uppercase tracking-wider">MISSIONS</span>
              </div>
              <div className="paper-card p-3">
                <span className="block text-2xl font-bold text-[#0f2753]">{prCount}</span>
                <span className="text-[10px] text-[#4a5d80] uppercase tracking-wider">MERGED PRS</span>
              </div>
              <div className="paper-card p-3">
                <span className="block text-2xl font-bold text-[#8b3a2b]">7+</span>
                <span className="text-[10px] text-[#4a5d80] uppercase tracking-wider">YEARS EXP</span>
              </div>
            </div>

          </div>

          {/* Right Column (7 Cols): Editorial Narrative, Technical Interests, Education, Goals */}
          <div className="lg:col-span-7 space-y-8">
            
            {/* Story / Biography */}
            <div className="paper-card p-6 sm:p-8">
              <h3 className="font-hud text-xs text-[#8b3a2b] uppercase tracking-wider mb-2 flex items-center gap-2">
                <PixelDiamond size={8} color="#8b3a2b" />
                <span>ORIGIN NARRATIVE & CRAFT</span>
              </h3>
              <p className="text-base sm:text-lg text-[#0f2753] font-sans leading-relaxed mb-4">
                {bio}
              </p>
              <p className="text-sm text-[#4a5d80] font-sans leading-relaxed">
                Specialized in the convergence of high-throughput distributed backends and zero-compromise interactive visual rendering. Dedicated to writing clean, maintainable systems that scale seamlessly without operational friction.
              </p>
            </div>

            {/* Technical Interests & Current Goals Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              
              {/* Technical Interests */}
              <div className="paper-card p-5">
                <div className="flex items-center gap-2 font-hud text-xs text-[#0f2753] font-bold uppercase mb-3">
                  <Code2 size={16} className="text-[#8b3a2b]" />
                  <span>TECHNICAL INTERESTS</span>
                </div>
                <ul className="space-y-1.5 text-xs text-[#4a5d80] font-sans">
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-[#8b3a2b] rotate-45"></span>
                    <span>Distributed Consensus & Memory-Mapped Storage</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-[#8b3a2b] rotate-45"></span>
                    <span>WebGPU Shaders & Procedural Geometry</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-[#8b3a2b] rotate-45"></span>
                    <span>Autonomous Multi-Agent AI Frameworks</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-[#8b3a2b] rotate-45"></span>
                    <span>Sub-Millisecond Query Optimization in Rust & Go</span>
                  </li>
                </ul>
              </div>

              {/* Active Pursuits & Goals */}
              <div className="paper-card p-5">
                <div className="flex items-center gap-2 font-hud text-xs text-[#0f2753] font-bold uppercase mb-3">
                  <Target size={16} className="text-[#8b3a2b]" />
                  <span>CURRENT ENGINEERING PURSUITS</span>
                </div>
                <ul className="space-y-1.5 text-xs text-[#4a5d80] font-sans">
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-[#8b3a2b] rotate-45"></span>
                    <span>Contributing upstream to OpenTelemetry & Cloud Native standards</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-[#8b3a2b] rotate-45"></span>
                    <span>Architecting production-ready AI decision engines</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-[#8b3a2b] rotate-45"></span>
                    <span>Mentoring engineers on robust software patterns</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-[#8b3a2b] rotate-45"></span>
                    <span>Available for strategic principal architect roles</span>
                  </li>
                </ul>
              </div>

            </div>

            {/* Verified Education Chronicle (Dynamic from Backend) */}
            {education.length > 0 && (
              <div className="paper-card p-5">
                <div className="flex items-center justify-between border-b border-[#cbbf9f] pb-2 mb-3">
                  <span className="font-hud text-xs text-[#0f2753] font-bold uppercase flex items-center gap-2">
                    <GraduationCap size={16} className="text-[#8b3a2b]" />
                    <span>ACADEMIC FOUNDATION</span>
                  </span>
                  <span className="font-hud text-xs text-[#8b3a2b]">VERIFIED SCROLLS</span>
                </div>
                <div className="space-y-3">
                  {education.map((edu, idx) => (
                    <div key={edu.id || idx} className="flex flex-col sm:flex-row sm:items-center justify-between text-xs">
                      <div>
                        <span className="font-bold text-[#0f2753] block">{edu.degree}</span>
                        <span className="text-[#4a5d80]">{edu.institution} {edu.field && `// ${edu.field}`}</span>
                      </div>
                      <span className="font-hud text-[#8b3a2b] text-[11px] whitespace-nowrap mt-1 sm:mt-0">
                        CLASS OF {edu.year} {edu.grade && `[${edu.grade}]`}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}

          </div>

        </div>

      </div>

      {/* Organic Bottom Terrain Transition into Mission Archive */}
      <div className="absolute bottom-0 left-0 right-0 h-12 overflow-hidden pointer-events-none translate-y-[98%] z-20">
        <svg viewBox="0 0 1440 60" preserveAspectRatio="none" className="w-full h-full fill-[#f4f0e1]">
          <polygon points="0,0 280,45 680,15 1100,50 1440,25 1440,0 0,0" />
        </svg>
      </div>
    </section>
  );
}
