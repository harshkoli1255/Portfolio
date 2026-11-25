import React, { useState } from 'react';
import { ExternalLink, Sparkles, Star, GitFork, ArrowUpRight, Code, Eye, Compass } from 'lucide-react';
import { GithubIcon } from './Icons';
import { sound } from '../utils/audio';
import { PixelDiamond, PixelButton, QuestBadge } from './game/PixelElements';

export default function Projects({ projects, onSelectProject }) {
  const [selectedCategory, setSelectedCategory] = useState('ALL');

  // Extract unique categories from published projects
  const categories = ['ALL', ...new Set(projects.map(p => p.category).filter(Boolean))];

  const filteredProjects = selectedCategory === 'ALL'
    ? projects
    : projects.filter(p => p.category === selectedCategory);

  return (
    <section id="projects" className="py-24 px-4 sm:px-8 relative bg-[#0b1f4b] border-t-2 border-[#2b4c8a]">
      {/* Background Pixel Dither Texture */}
      <div className="absolute inset-0 pixel-dither opacity-20 pointer-events-none"></div>

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6 border-b-2 border-[#2b4c8a] pb-8">
          <div>
            <div className="inline-flex items-center gap-2 font-hud text-xs text-[#a8e27c] tracking-widest uppercase mb-2">
              <PixelDiamond size={8} color="#a8e27c" />
              <span>MISSION ARCHIVE // SECTOR 03</span>
              <PixelDiamond size={8} color="#a8e27c" />
            </div>
            <h2 className="text-3xl sm:text-5xl font-extrabold text-[#f3f1e2] tracking-tight font-sans">
              DEPLOYED MISSIONS
            </h2>
            <p className="mt-2 text-sm sm:text-base font-sans text-[#a7b6d6]">
              Architectural artifacts, autonomous agents, embedded databases, and interactive graphics engines.
            </p>
          </div>

          {/* Category Filter Pills (Tactile Arcade Buttons) */}
          <div className="flex flex-wrap gap-2">
            {categories.map(cat => {
              const isActive = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => {
                    sound.playBlip(720);
                    setSelectedCategory(cat);
                  }}
                  className={`px-3.5 py-1.5 font-hud text-xs uppercase border-2 transition-all cursor-pointer flex items-center gap-1.5 ${
                    isActive
                      ? 'bg-[#a8e27c] text-[#061431] font-bold border-[#a8e27c] shadow-[2px_2px_0_0_#061431]'
                      : 'bg-[#112a60] text-[#f3f1e2] border-[#2b4c8a] hover:border-[#6ad5e7] hover:bg-[#173571]'
                  }`}
                >
                  <PixelDiamond size={6} color={isActive ? '#061431' : '#a8e27c'} />
                  <span>{cat}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Mission Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {filteredProjects.map((project, idx) => {
            const metrics = project.metrics || {};
            const tags = Array.isArray(project.tags) ? project.tags : [];

            return (
              <div
                key={project.id}
                className="game-card game-card-hover flex flex-col group relative overflow-hidden"
              >
                {/* Mission Header Strip with Mission ID & Status */}
                <div className="bg-[#061431] border-b-2 border-[#2b4c8a] px-4 py-2 flex items-center justify-between font-hud text-xs">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 bg-[#a8e27c] rotate-45 inline-block"></span>
                    <span className="text-[#a7b6d6]">MSN-{String(idx + 1).padStart(2, '0')}</span>
                  </div>
                  
                  {project.featured ? (
                    <span className="text-[#f7facd] flex items-center gap-1">
                      <Sparkles size={11} className="text-[#f7facd]" />
                      LEGENDARY QUEST
                    </span>
                  ) : (
                    <span className="text-[#6ad5e7]">
                      {project.category || 'SYSTEM'}
                    </span>
                  )}
                </div>

                {/* Project Cover Artwork with subtle retro scanline overlay */}
                <div 
                  className="relative h-48 sm:h-52 bg-[#061431] overflow-hidden cursor-pointer"
                  onClick={() => {
                    sound.playBlip(800);
                    onSelectProject(project);
                  }}
                >
                  <img
                    src={project.cover_image || 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1200&q=80'}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-85 group-hover:opacity-100"
                    loading="lazy"
                  />
                  {/* Vignette Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#112a60] via-transparent to-transparent"></div>
                  
                  {/* Inspect Overlay Trigger */}
                  <div className="absolute inset-0 bg-[#061431]/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                    <span className="px-3 py-1.5 bg-[#a8e27c] text-[#061431] font-hud text-xs font-bold border border-[#061431] shadow-[2px_2px_0_0_#061431]">
                      INSPECT SCHEMATICS
                    </span>
                  </div>
                </div>

                {/* Content Body */}
                <div className="p-5 flex-1 flex flex-col justify-between bg-[#112a60]">
                  <div>
                    {/* Title */}
                    <h3 
                      onClick={() => onSelectProject(project)}
                      className="text-lg sm:text-xl font-bold font-sans text-[#f3f1e2] group-hover:text-[#a8e27c] transition-colors cursor-pointer mb-2 line-clamp-1"
                    >
                      {project.title}
                    </h3>

                    {/* Description */}
                    <p className="text-xs sm:text-sm text-[#a7b6d6] font-sans leading-relaxed mb-4 line-clamp-2">
                      {project.description}
                    </p>
                  </div>

                  <div>
                    {/* Technology Stack Pills */}
                    <div className="flex flex-wrap gap-1.5 mb-4">
                      {tags.slice(0, 4).map((tag, tIdx) => (
                        <span 
                          key={tIdx} 
                          className="px-2 py-0.5 text-[11px] font-mono bg-[#061431] text-[#6ad5e7] border border-[#2b4c8a]/60"
                        >
                          {tag}
                        </span>
                      ))}
                      {tags.length > 4 && (
                        <span className="px-1.5 py-0.5 text-[11px] font-mono text-[#a7b6d6]">
                          +{tags.length - 4}
                        </span>
                      )}
                    </div>

                    {/* Bottom Action Footer */}
                    <div className="pt-3 border-t border-[#2b4c8a] flex items-center justify-between">
                      {/* GitHub Stats or Info */}
                      <div className="flex items-center gap-3 font-hud text-xs text-[#a7b6d6]">
                        {metrics.stars !== undefined && metrics.stars > 0 && (
                          <span className="flex items-center gap-1 hover:text-[#f7facd]">
                            <Star size={12} className="text-[#f7facd]" />
                            {metrics.stars}
                          </span>
                        )}
                        {metrics.forks !== undefined && metrics.forks > 0 && (
                          <span className="flex items-center gap-1">
                            <GitFork size={12} />
                            {metrics.forks}
                          </span>
                        )}
                      </div>

                      {/* Direct Links */}
                      <div className="flex items-center gap-2">
                        {project.github_url && (
                          <a
                            href={project.github_url}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={(e) => {
                              e.stopPropagation();
                              sound.playBlip(600);
                            }}
                            className="p-1.5 bg-[#061431] text-[#f3f1e2] border border-[#2b4c8a] hover:border-[#a8e27c] hover:text-[#a8e27c] transition-all"
                            title="View GitHub Repository"
                          >
                            <GithubIcon size={14} />
                          </a>
                        )}

                        {project.live_url && (
                          <a
                            href={project.live_url}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={(e) => {
                              e.stopPropagation();
                              sound.playBlip(700);
                            }}
                            className="p-1.5 bg-[#061431] text-[#6ad5e7] border border-[#2b4c8a] hover:border-[#6ad5e7] hover:bg-[#173571] transition-all"
                            title="Launch Live Mission Demo"
                          >
                            <ExternalLink size={14} />
                          </a>
                        )}

                        <button
                          type="button"
                          onClick={() => {
                            sound.playBlip(750);
                            onSelectProject(project);
                          }}
                          className="px-2 py-1 font-hud text-xs bg-[#173571] text-[#f3f1e2] border border-[#2b4c8a] hover:bg-[#a8e27c] hover:text-[#061431] hover:border-[#a8e27c] transition-all cursor-pointer"
                        >
                          DETAILS
                        </button>
                      </div>
                    </div>

                  </div>
                </div>

              </div>
            );
          })}
        </div>

        {/* Empty State */}
        {filteredProjects.length === 0 && (
          <div className="game-card p-12 text-center my-8">
            <Compass size={36} className="text-[#a7b6d6] mx-auto mb-3" />
            <h3 className="font-hud text-lg text-[#f3f1e2] uppercase">NO MISSIONS FOUND IN THIS SECTOR</h3>
            <p className="text-xs font-sans text-[#a7b6d6] mt-1">Select another domain filter or check back as new systems deploy.</p>
          </div>
        )}

      </div>
    </section>
  );
}
