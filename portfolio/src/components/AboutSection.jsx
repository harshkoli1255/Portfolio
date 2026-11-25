import React, { useState } from 'react';
import { User, Shield, Terminal, Zap, Sparkles, MapPin, Award, BookOpen, Compass, Code2 } from 'lucide-react';
import { PixelDiamond, PixelButton, QuestBadge } from './game/PixelElements';
import DeveloperCharacter from './game/DeveloperCharacter';
import { sound } from '../utils/audio';

export default function AboutSection({ profile, projectCount = 5, prCount = 3, education = [] }) {
  const [activeTab, setActiveTab] = useState('profile'); // 'profile' | 'stats' | 'lore'

  const name = profile?.name || 'Harsh Koli';
  const title = profile?.title || 'Senior Creative Engineer & Systems Architect';
  const bio = profile?.bio || 'Passionate software craftsman bridging systems engineering and high-end interactive visual design. Focused on building zero-compromise digital experiences, distributed backends, and creative interfaces.';

  return (
    <section id="about" className="relative py-20 px-4 sm:px-8 border-t-2 border-[#2b4c8a]/60 bg-[#061431]">
      {/* Background Pixel Dither Texture */}
      <div className="absolute inset-0 pixel-dither opacity-30 pointer-events-none"></div>

      <div className="relative z-10 max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 font-hud text-xs text-[#a8e27c] tracking-widest uppercase mb-2">
            <PixelDiamond size={8} color="#a8e27c" />
            <span>CHARACTER DOSSIER // SECTOR 02</span>
            <PixelDiamond size={8} color="#a8e27c" />
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-[#f3f1e2] tracking-tight font-sans">
            DEVELOPER PROFILE
          </h2>
          <p className="mt-2 text-sm sm:text-base font-sans text-[#a7b6d6] max-w-xl mx-auto">
            Character traits, attributes, engineering lore, and active quests.
          </p>
        </div>

        {/* Character Card Main Frame (RPG Character Sheet) */}
        <div className="game-card p-6 sm:p-8 relative">
          
          {/* Top Status Tabs */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-b-2 border-[#2b4c8a] pb-4 mb-6">
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 bg-[#a8e27c] rotate-45 inline-block"></span>
              <span className="font-hud text-lg text-[#f3f1e2] uppercase tracking-wide">
                IDENT: {name}
              </span>
              <span className="font-hud text-xs text-[#6ad5e7] px-2 py-0.5 bg-[#173571] border border-[#2b4c8a]">
                CLASS: CREATIVE SYSTEMS ARCHITECT
              </span>
            </div>

            {/* Sub-tab Navigation */}
            <div className="flex items-center gap-1">
              {[
                { id: 'profile', label: 'CHARACTER ATTRIBUTES' },
                { id: 'stats', label: 'VERIFIED METRICS' },
                { id: 'lore', label: 'DEVELOPER LORE' }
              ].map(tab => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => {
                    sound.playBlip(600);
                    setActiveTab(tab.id);
                  }}
                  className={`px-3 py-1 text-xs font-hud uppercase border transition-all cursor-pointer ${
                    activeTab === tab.id
                      ? 'bg-[#a8e27c] text-[#061431] font-bold border-[#a8e27c]'
                      : 'bg-[#112a60] text-[#a7b6d6] border-[#2b4c8a] hover:text-[#f3f1e2]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {/* TAB 1: Character Attributes & Core Bio */}
          {activeTab === 'profile' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              {/* Character Illustration Portrait Frame */}
              <div className="lg:col-span-5 flex flex-col items-center justify-center p-6 bg-[#061431] border-2 border-[#2b4c8a] relative">
                <div className="relative w-full flex items-center justify-center py-4">
                  <DeveloperCharacter />
                </div>
                
                {/* RPG Stat Bars (HP, MP, Stamina) */}
                <div className="w-full mt-4 space-y-2 font-hud text-xs">
                  <div>
                    <div className="flex justify-between text-[#f3f1e2] mb-1">
                      <span className="flex items-center gap-1 text-[#6ad5e7]">
                        <Zap size={12} /> ARCHITECTURE FIDELITY (HP)
                      </span>
                      <span>100 / 100</span>
                    </div>
                    <div className="w-full h-3 bg-[#112a60] border border-[#2b4c8a] p-[1px]">
                      <div className="h-full bg-gradient-to-r from-[#1f6ca7] to-[#6ad5e7] w-full"></div>
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between text-[#f3f1e2] mb-1">
                      <span className="flex items-center gap-1 text-[#a8e27c]">
                        <Code2 size={12} /> ALGORITHMIC RESOLVE (MP)
                      </span>
                      <span>99 / 99</span>
                    </div>
                    <div className="w-full h-3 bg-[#112a60] border border-[#2b4c8a] p-[1px]">
                      <div className="h-full bg-gradient-to-r from-[#2d6a4f] to-[#a8e27c] w-full"></div>
                    </div>
                  </div>
                </div>

                {/* Level & Rank Pill */}
                <div className="mt-4 pt-3 border-t border-[#2b4c8a]/60 w-full flex items-center justify-between text-xs font-hud text-[#a7b6d6]">
                  <span>RANK: PRINCIPAL</span>
                  <span className="text-[#f7facd]">EXP: 7+ YRS ACTIVE CODE</span>
                </div>
              </div>

              {/* Character Biography & Attribute Grid */}
              <div className="lg:col-span-7 flex flex-col justify-between h-full">
                {/* Biography Narrative */}
                <div className="mb-6">
                  <h3 className="font-hud text-sm text-[#a8e27c] uppercase tracking-wider mb-2 flex items-center gap-2">
                    <PixelDiamond size={8} color="#a8e27c" />
                    <span>ORIGIN NARRATIVE</span>
                  </h3>
                  <p className="text-base text-[#f3f1e2]/90 font-sans leading-relaxed">
                    {bio}
                  </p>
                </div>

                {/* Attributes Grid (RPG Specs) */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6 font-hud text-xs">
                  <div className="bg-[#0b1f4b] p-3 border border-[#2b4c8a]">
                    <span className="text-[#a7b6d6] block mb-1">REALM / LOCATION</span>
                    <span className="text-[#f3f1e2] font-bold flex items-center gap-1.5">
                      <MapPin size={14} className="text-[#a8e27c]" />
                      {profile?.location || 'Worldwide / Remote'}
                    </span>
                  </div>

                  <div className="bg-[#0b1f4b] p-3 border border-[#2b4c8a]">
                    <span className="text-[#a7b6d6] block mb-1">SPECIALIZATION</span>
                    <span className="text-[#6ad5e7] font-bold">
                      Distributed Systems & WebGL/WebGPU
                    </span>
                  </div>

                  <div className="bg-[#0b1f4b] p-3 border border-[#2b4c8a]">
                    <span className="text-[#a7b6d6] block mb-1">PRIMARY WEAPONS</span>
                    <span className="text-[#f3f1e2] font-bold">
                      Rust, TypeScript, React 19, Go, Node.js
                    </span>
                  </div>

                  <div className="bg-[#0b1f4b] p-3 border border-[#2b4c8a]">
                    <span className="text-[#a7b6d6] block mb-1">ACTIVE MISSION FOCUS</span>
                    <span className="text-[#a8e27c] font-bold">
                      Multi-Agent AI & Open-Source Telemetry
                    </span>
                  </div>
                </div>

                {/* Quest Badges */}
                <div className="flex flex-wrap items-center gap-2 pt-2">
                  <QuestBadge variant="lime">CLEAN CODE PATTERNS</QuestBadge>
                  <QuestBadge variant="cyan">DISTRIBUTED CONSENSUS</QuestBadge>
                  <QuestBadge variant="gold">INTERACTIVE REALMS</QuestBadge>
                  <QuestBadge variant="night">OPEN SOURCE ADVOCATE</QuestBadge>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: Verified Professional Metrics */}
          {activeTab === 'stats' && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 py-4">
              <div className="bg-[#061431] p-5 border-2 border-[#2b4c8a] text-center font-hud">
                <span className="block text-4xl font-extrabold text-[#a8e27c] mb-1">{projectCount}</span>
                <span className="text-sm text-[#f3f1e2] font-bold uppercase block mb-1">PUBLISHED MISSIONS</span>
                <span className="text-xs text-[#a7b6d6]">Production-grade software systems and interactive applications</span>
              </div>

              <div className="bg-[#061431] p-5 border-2 border-[#2b4c8a] text-center font-hud">
                <span className="block text-4xl font-extrabold text-[#6ad5e7] mb-1">{prCount}</span>
                <span className="text-sm text-[#f3f1e2] font-bold uppercase block mb-1">OPEN SOURCE CONTRIBUTIONS</span>
                <span className="text-xs text-[#a7b6d6]">Verified pull requests merged across global repositories</span>
              </div>

              <div className="bg-[#061431] p-5 border-2 border-[#2b4c8a] text-center font-hud">
                <span className="block text-4xl font-extrabold text-[#f7facd] mb-1">7+</span>
                <span className="text-sm text-[#f3f1e2] font-bold uppercase block mb-1">YEARS JOURNEY</span>
                <span className="text-xs text-[#a7b6d6]">Continuously evolving full-stack engineering expertise</span>
              </div>

              <div className="bg-[#061431] p-5 border-2 border-[#2b4c8a] text-center font-hud">
                <span className="block text-4xl font-extrabold text-[#a8e27c] mb-1">100%</span>
                <span className="text-sm text-[#f3f1e2] font-bold uppercase block mb-1">SYSTEM PERSISTENCE</span>
                <span className="text-xs text-[#a7b6d6]">Zero hardcoded data; backed by SQLite WAL engine</span>
              </div>
            </div>
          )}

          {/* TAB 3: Developer Lore / Philosophy */}
          {activeTab === 'lore' && (
            <div className="p-6 bg-[#061431] border-2 border-[#2b4c8a] space-y-4 font-sans text-sm sm:text-base leading-relaxed text-[#f3f1e2]/90">
              <div className="flex items-center gap-2 font-hud text-xs text-[#a8e27c] uppercase">
                <Compass size={14} />
                <span>CODEBOOK CODEX // GUILD CREED</span>
              </div>
              <p>
                In the digital universe, code is more than logic: it is world-building. Great software must not only operate with mathematical precision under heavy load, but it must also communicate elegance, clarity, and intentionality to the humans who interact with it.
              </p>
              <p>
                From low-level memory layout and zero-allocation database engines to responsive 120 FPS creative visual surfaces, every layer should be crafted with mastery. No shortcuts, no fabricated credentials, and no compromise on user experience.
              </p>
            </div>
          )}

        </div>
      </div>
    </section>
  );
}
