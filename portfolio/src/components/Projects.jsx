import React, { useState } from 'react';
import { ExternalLink, Sparkles, Star, GitFork, ArrowUpRight, Code, Eye, Compass, Layers } from 'lucide-react';
import { GithubIcon } from './Icons';
import { sound } from '../utils/audio';
import { PixelDiamond, PixelButton } from './game/PixelElements';

export default function Projects({ projects, onSelectProject }) {
  const [selectedCategory, setSelectedCategory] = useState('ALL');

  // Map category to our rendered isometric voxel artwork fallbacks
  const getCategoryFallbackImage = (category = '') => {
    const c = category.toLowerCase();
    if (c.includes('ai') || c.includes('agent')) return '/assets/world/projects/project_ai_nexus.webp';
    if (c.includes('creative') || c.includes('shader') || c.includes('gpu')) return '/assets/world/projects/project_creative_shaders.webp';
    if (c.includes('fintech') || c.includes('settle')) return '/assets/world/projects/project_fintech_gateway.webp';
    return '/assets/world/projects/project_timeseries_db.webp';
  };

  const categories = ['ALL', ...new Set(projects.map(p => p.category).filter(Boolean))];

  const filteredProjects = selectedCategory === 'ALL'
    ? projects
    : projects.filter(p => p.category === selectedCategory);

  const featuredProjects = projects.filter(p => p.featured);

  return (
    <section id="projects" className="py-28 px-4 sm:px-8 relative bg-[#091834] overflow-hidden">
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
            <h2 className="text-3xl sm:text-5xl lg:text-6xl font-display text-[#f3f1e2] tracking-tight">
              DEPLOYED MISSIONS
            </h2>
            <p className="mt-2 text-sm sm:text-base font-sans text-[#a7b6d6] max-w-xl">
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

        {/* FEATURED MISSION SPOTLIGHT BANNER (If featured projects exist) */}
        {featuredProjects.length > 0 && selectedCategory === 'ALL' && (
          <div className="mb-14">
            <div className="inline-flex items-center gap-2 font-hud text-xs text-[#f7facd] uppercase tracking-wider mb-4">
              <Sparkles size={14} className="text-[#f7facd]" />
              <span>PRIMARY MISSION SPOTLIGHT</span>
            </div>
            
            <div className="grid grid-cols-1 lg:grid-cols-12 game-card border-2 border-[#a8e27c] shadow-[0_0_0_2px_#061431,6px_6px_0_0_#061431] overflow-hidden">
              {/* Left Column: Big Artwork Showcase */}
              <div 
                className="lg:col-span-7 relative h-72 sm:h-96 bg-[#061431] overflow-hidden cursor-pointer group"
                onClick={() => onSelectProject(featuredProjects[0])}
              >
                <img 
                  src={featuredProjects[0].cover_image || getCategoryFallbackImage(featuredProjects[0].category)}
                  alt={featuredProjects[0].title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 brightness-95"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#091834] via-transparent to-transparent"></div>
                <div className="absolute top-4 left-4 px-3 py-1 bg-[#a8e27c] text-[#061431] font-hud text-xs font-bold border border-[#061431] shadow-[2px_2px_0_0_#061431]">
                  PRIMARY MISSION FOCUS
                </div>
              </div>

              {/* Right Column: Mission Briefing */}
              <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between bg-[#0b1f4b]">
                <div>
                  <span className="font-hud text-xs text-[#6ad5e7] tracking-wider uppercase block mb-1">
                    {featuredProjects[0].category}
                  </span>
                  <h3 
                    onClick={() => onSelectProject(featuredProjects[0])}
                    className="text-2xl sm:text-3xl font-display text-[#f3f1e2] hover:text-[#a8e27c] transition-colors cursor-pointer mb-3"
                  >
                    {featuredProjects[0].title}
                  </h3>
                  <p className="text-sm text-[#a7b6d6] font-sans leading-relaxed mb-6">
                    {featuredProjects[0].description}
                  </p>
                  
                  {/* Tech Stack Pills */}
                  <div className="flex flex-wrap gap-1.5 mb-6">
                    {(featuredProjects[0].tags || []).map((t, idx) => (
                      <span key={idx} className="px-2.5 py-1 text-xs font-mono bg-[#061431] text-[#a8e27c] border border-[#2b4c8a]">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Actions */}
                <div className="pt-4 border-t border-[#2b4c8a] flex items-center justify-between">
                  <div className="flex items-center gap-3 font-hud text-xs text-[#f7facd]">
                    {featuredProjects[0].metrics?.stars !== undefined && (
                      <span className="flex items-center gap-1">
                        <Star size={13} className="text-[#f7facd]" />
                        {featuredProjects[0].metrics.stars} STARS
                      </span>
                    )}
                  </div>

                  <div className="flex items-center gap-2">
                    {featuredProjects[0].live_url && (
                      <PixelButton
                        variant="primary"
                        size="sm"
                        icon={ExternalLink}
                        href={featuredProjects[0].live_url}
                        target="_blank"
                      >
                        LIVE DEMO
                      </PixelButton>
                    )}
                    <PixelButton
                      variant="secondary"
                      size="sm"
                      onClick={() => onSelectProject(featuredProjects[0])}
                    >
                      SCHEMATICS
                    </PixelButton>
                  </div>
                </div>

              </div>
            </div>
          </div>
        )}

        {/* Mission Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {filteredProjects.map((project, idx) => {
            const metrics = project.metrics || {};
            const tags = Array.isArray(project.tags) ? project.tags : [];
            const coverImg = project.cover_image || getCategoryFallbackImage(project.category);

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
                      FEATURED
                    </span>
                  ) : (
                    <span className="text-[#6ad5e7]">
                      {project.category || 'SYSTEM'}
                    </span>
                  )}
                </div>

                {/* Project Cover Artwork */}
                <div 
                  className="relative h-48 sm:h-52 bg-[#061431] overflow-hidden cursor-pointer"
                  onClick={() => {
                    sound.playBlip(800);
                    onSelectProject(project);
                  }}
                >
                  <img
                    src={coverImg}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-90 group-hover:opacity-100"
                    loading="lazy"
                  />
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
                    <h3 
                      onClick={() => onSelectProject(project)}
                      className="text-lg sm:text-xl font-bold font-sans text-[#f3f1e2] group-hover:text-[#a8e27c] transition-colors cursor-pointer mb-2 line-clamp-1"
                    >
                      {project.title}
                    </h3>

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
                      {/* GitHub Stats */}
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

      </div>
    </section>
  );
}
