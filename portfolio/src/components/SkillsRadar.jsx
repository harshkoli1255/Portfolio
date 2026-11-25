import React, { useState } from 'react';
import { Cpu, Code, Database, Bot, Sparkles, Layers, Terminal, Shield, Zap, Box, Cloud, Wrench, Globe, Flame, Network } from 'lucide-react';
import { sound } from '../utils/audio';
import { PixelDiamond } from './game/PixelElements';

export default function SkillsRadar({ skills = [] }) {
  const [activeCluster, setActiveCluster] = useState('ALL');

  // Define curated ecosystem clusters
  const clusters = [
    { id: 'ALL', label: 'ALL CLUSTERS' },
    { id: 'LANGUAGES', label: 'CORE LANGUAGES' },
    { id: 'FRONTEND', label: 'GRAPHICS & FRONTEND' },
    { id: 'BACKEND', label: 'DISTRIBUTED SYSTEMS' },
    { id: 'DATABASES', label: 'DATA ENGINES' },
    { id: 'AI', label: 'AI & TELEMETRY' }
  ];

  // Helper to categorize skills dynamically
  const getClusterForSkill = (skill) => {
    const name = (skill.name || '').toLowerCase();
    const cat = (skill.category || '').toLowerCase();

    if (cat.includes('lang') || ['rust', 'typescript', 'go', 'python', 'c++', 'javascript', 'sql'].some(k => name.includes(k))) return 'LANGUAGES';
    if (cat.includes('front') || ['react', 'webgl', 'webgpu', 'tailwind', 'daisyui', 'gsap', 'html', 'css'].some(k => name.includes(k))) return 'FRONTEND';
    if (cat.includes('back') || cat.includes('sys') || ['node', 'express', 'distributed', 'grpc', 'docker'].some(k => name.includes(k))) return 'BACKEND';
    if (cat.includes('data') || ['sqlite', 'redis', 'postgres', 'time-series', 'vector'].some(k => name.includes(k))) return 'DATABASES';
    if (cat.includes('ai') || ['agent', 'telemetry', 'opentelemetry', 'jaeger', 'prometheus'].some(k => name.includes(k))) return 'AI';
    return 'BACKEND';
  };

  const filteredSkills = activeCluster === 'ALL'
    ? skills
    : skills.filter(s => getClusterForSkill(s) === activeCluster);

  return (
    <section id="skills" className="py-28 px-4 sm:px-8 relative bg-[#0b1f4b] border-t-2 border-[#2b4c8a]">
      {/* Background Pixel Dither Texture */}
      <div className="absolute inset-0 pixel-dither opacity-20 pointer-events-none"></div>

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-6 border-b-2 border-[#2b4c8a] pb-8">
          <div>
            <div className="inline-flex items-center gap-2 font-hud text-xs text-[#6ad5e7] tracking-widest uppercase mb-2">
              <PixelDiamond size={8} color="#6ad5e7" />
              <span>TECHNOLOGY ECOSYSTEM // SECTOR 04</span>
              <PixelDiamond size={8} color="#6ad5e7" />
            </div>
            <h2 className="text-3xl sm:text-5xl lg:text-6xl font-display text-[#f3f1e2] tracking-tight">
              ARCHITECTURE RADAR
            </h2>
            <p className="mt-2 text-sm sm:text-base font-sans text-[#a7b6d6] max-w-xl">
              Equipped runtime engines, low-latency protocols, graphics pipelines, and telemetry standards in active rotation.
            </p>
          </div>

          {/* Cluster Switcher */}
          <div className="flex flex-wrap gap-2">
            {clusters.map(cluster => {
              const isActive = activeCluster === cluster.id;
              return (
                <button
                  key={cluster.id}
                  type="button"
                  onClick={() => {
                    sound.playBlip(750);
                    setActiveCluster(cluster.id);
                  }}
                  className={`px-3.5 py-1.5 font-hud text-xs uppercase border-2 transition-all cursor-pointer flex items-center gap-1.5 ${
                    isActive
                      ? 'bg-[#6ad5e7] text-[#061431] font-bold border-[#6ad5e7] shadow-[2px_2px_0_0_#061431]'
                      : 'bg-[#112a60] text-[#f3f1e2] border-[#2b4c8a] hover:border-[#6ad5e7] hover:bg-[#173571]'
                  }`}
                >
                  <PixelDiamond size={6} color={isActive ? '#061431' : '#6ad5e7'} />
                  <span>{cluster.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Technology Ecosystem Constellation Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredSkills.map((skill, idx) => {
            const cluster = getClusterForSkill(skill);

            return (
              <div
                key={skill.id || idx}
                className="game-card p-6 flex flex-col justify-between group hover:border-[#6ad5e7] transition-all hover:-translate-y-1"
              >
                <div>
                  <div className="flex items-center justify-between border-b-2 border-[#2b4c8a] pb-2 mb-4 font-hud text-xs">
                    <span className="text-[#a7b6d6] font-mono">NODE #{String(idx + 1).padStart(2, '0')}</span>
                    <span className="text-[#6ad5e7] font-bold">[{cluster}]</span>
                  </div>

                  <h3 className="text-xl font-bold font-sans text-[#f3f1e2] group-hover:text-[#a8e27c] transition-colors mb-2">
                    {skill.name}
                  </h3>
                  
                  <p className="text-xs font-sans text-[#a7b6d6] leading-relaxed mb-4">
                    {skill.category || 'Battle-tested software technology mobilized in production systems.'}
                  </p>
                </div>

                <div className="pt-3 border-t border-[#2b4c8a] flex items-center justify-between font-hud text-xs text-[#a7b6d6]">
                  <span className="flex items-center gap-1 text-[#a8e27c]">
                    <Sparkles size={12} /> VERIFIED PROFICIENCY
                  </span>
                  <span className="text-[#f7facd]">IN PRODUCTION</span>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
