import React, { useState } from 'react';
import { Cpu, Code, Database, Bot, Sparkles, Layers, Terminal, Shield, Zap, Box, Cloud, Wrench, Globe, Flame } from 'lucide-react';
import { sound } from '../utils/audio';
import { PixelDiamond, PixelButton, QuestBadge } from './game/PixelElements';

export default function SkillsRadar({ skills = [] }) {
  const [activeCategory, setActiveCategory] = useState('ALL');

  // Standard categorized groupings
  const categories = ['ALL', ...new Set(skills.map(s => s.category).filter(Boolean))];

  const filteredSkills = activeCategory === 'ALL'
    ? skills
    : skills.filter(s => s.category === activeCategory);

  const getCategoryIcon = (cat = '') => {
    const c = cat.toLowerCase();
    if (c.includes('lang')) return Code;
    if (c.includes('front')) return Globe;
    if (c.includes('back') || c.includes('sys')) return Cpu;
    if (c.includes('data')) return Database;
    if (c.includes('ai') || c.includes('learn')) return Bot;
    if (c.includes('cloud') || c.includes('devops')) return Cloud;
    return Wrench;
  };

  return (
    <section id="skills" className="py-24 px-4 sm:px-8 relative bg-[#0b1f4b] border-t-2 border-[#2b4c8a]">
      {/* Background Pixel Dither Texture */}
      <div className="absolute inset-0 pixel-dither opacity-20 pointer-events-none"></div>

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6 border-b-2 border-[#2b4c8a] pb-8">
          <div>
            <div className="inline-flex items-center gap-2 font-hud text-xs text-[#a8e27c] tracking-widest uppercase mb-2">
              <PixelDiamond size={8} color="#a8e27c" />
              <span>TECHNOLOGY INVENTORY // SECTOR 05</span>
              <PixelDiamond size={8} color="#a8e27c" />
            </div>
            <h2 className="text-3xl sm:text-5xl font-extrabold text-[#f3f1e2] tracking-tight font-sans">
              EQUIPMENT INVENTORY
            </h2>
            <p className="mt-2 text-sm sm:text-base font-sans text-[#a7b6d6]">
              Battle-tested tools, runtime engines, distributed protocols, and frameworks in active rotation.
            </p>
          </div>

          {/* Category Filter Pills (Inventory Tabs) */}
          <div className="flex flex-wrap gap-2">
            {categories.map(cat => {
              const isActive = activeCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => {
                    sound.playBlip(750);
                    setActiveCategory(cat);
                  }}
                  className={`px-3.5 py-1.5 font-hud text-xs uppercase border-2 transition-all cursor-pointer flex items-center gap-1.5 ${
                    isActive
                      ? 'bg-[#a8e27c] text-[#061431] font-bold border-[#a8e27c] shadow-[2px_2px_0_0_#061431]'
                      : 'bg-[#112a60] text-[#f3f1e2] border-[#2b4c8a] hover:border-[#a8e27c] hover:bg-[#173571]'
                  }`}
                >
                  <PixelDiamond size={6} color={isActive ? '#061431' : '#a8e27c'} />
                  <span>{cat}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Inventory Bag Grid Container */}
        <div className="game-card p-6 sm:p-8 bg-[#061431]">
          {/* Inventory Pouch Header */}
          <div className="flex items-center justify-between border-b-2 border-[#2b4c8a] pb-3 mb-6 font-hud text-xs text-[#a7b6d6]">
            <div className="flex items-center gap-2 text-[#f3f1e2]">
              <Box size={14} className="text-[#a8e27c]" />
              <span>BAG CAPACITY: {filteredSkills.length} / 64 SLOTS</span>
            </div>
            <div className="flex items-center gap-3">
              <span className="flex items-center gap-1 text-[#f7facd]">
                <Sparkles size={12} /> VERIFIED PROFICIENCY
              </span>
              <span className="text-[#6ad5e7] hidden sm:inline">WEIGHT: 0.0 KG</span>
            </div>
          </div>

          {/* Inventory Slots Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {filteredSkills.map((skill, idx) => {
              const CatIcon = getCategoryIcon(skill.category);
              return (
                <div
                  key={skill.id || idx}
                  className="bg-[#112a60] border-2 border-[#2b4c8a] p-4 transition-all duration-150 hover:border-[#a8e27c] hover:-translate-y-1 hover:shadow-[3px_3px_0_0_#061431] flex flex-col justify-between group cursor-default"
                >
                  {/* Slot Top Header */}
                  <div className="flex items-center justify-between mb-3">
                    <div className="w-8 h-8 bg-[#061431] border border-[#2b4c8a] flex items-center justify-center text-[#6ad5e7] group-hover:text-[#a8e27c] transition-colors">
                      <CatIcon size={16} />
                    </div>
                    <span className="text-[10px] font-mono text-[#a7b6d6] px-1.5 py-0.5 bg-[#061431] border border-[#2b4c8a]">
                      SLOT {String(idx + 1).padStart(2, '0')}
                    </span>
                  </div>

                  {/* Item / Skill Name */}
                  <div>
                    <h3 className="font-hud text-base font-bold text-[#f3f1e2] tracking-wide group-hover:text-[#a8e27c] transition-colors mb-1">
                      {skill.name}
                    </h3>
                    <span className="text-[11px] font-hud text-[#6ad5e7] uppercase block mb-3">
                      {skill.category || 'TECHNOLOGY'}
                    </span>
                  </div>

                  {/* Level / Mastery Indicator */}
                  <div className="pt-2 border-t border-[#2b4c8a]/60 flex items-center justify-between text-[11px] font-hud text-[#a7b6d6]">
                    <span>STATUS: ACTIVE</span>
                    <span className="text-[#a8e27c] flex items-center gap-1">
                      <Flame size={12} className="text-[#a8e27c]" />
                      MASTERED
                    </span>
                  </div>
                </div>
              );
            })}
          </div>

        </div>

      </div>
    </section>
  );
}
