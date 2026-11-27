import React, { useState } from 'react';
import { ExternalLink, ArrowUpRight, Star, Layers, Sparkles, Code2 } from 'lucide-react';
import { GithubIcon } from './Icons';
import { sound } from '../utils/audio';

export default function Projects({ projects = [], onSelectProject }) {
  const [activeCategory, setActiveCategory] = useState('All');

  const publishedProjects = projects.filter((p) => p.published);
  
  const categories = ['All', ...new Set(publishedProjects.map((p) => p.category).filter(Boolean))];

  const filteredProjects = activeCategory === 'All'
    ? publishedProjects
    : publishedProjects.filter((p) => p.category === activeCategory);

  const handleCategoryChange = (cat) => {
    sound.playClick();
    setActiveCategory(cat);
  };

  const handleSelect = (project) => {
    sound.playClick();
    if (onSelectProject) onSelectProject(project);
  };

  const getRarityBadge = (featured, idx) => {
    if (featured || idx === 0) {
      return (
        <span className="badge-tag bg-[#451A03] text-[#F59E0B] border border-[#F59E0B]/50 font-pixel">
          ★ LEGENDARY
        </span>
      );
    }
    if (idx < 3) {
      return (
        <span className="badge-tag bg-[#3B0764] text-[#C084FC] border border-[#C084FC]/50 font-pixel">
          ✦ EPIC
        </span>
      );
    }
    return (
      <span className="badge-tag bg-[#082F49] text-[#38BDF8] border border-[#38BDF8]/50 font-pixel">
        ◆ RARE
      </span>
    );
  };

  return (
    <section id="projects" className="py-24 sm:py-32 px-4 sm:px-6 lg:px-12 max-w-7xl mx-auto">
      
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-6">
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-[#101826] border border-[#00F0FF]/30 text-xs font-pixel text-[#00F0FF]">
            <span>🛠️ Chapter 02 // Crafted Systems & Artifacts</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-white font-pixel mt-3 leading-tight">
            Engineered systems & open products
          </h2>
          <p className="text-zinc-300 text-sm sm:text-base mt-3 leading-relaxed font-sans">
            Real software architectures built with Next.js, Python/LangChain, Go, React, and distributed data systems.
          </p>
        </div>

        {/* Category Filters (Styled as Minecraft Hotbar Buttons) */}
        {categories.length > 2 && (
          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="flex flex-wrap gap-1.5 self-start md:self-end"
          >
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={activeCategory === cat}
                onClick={() => handleCategoryChange(cat)}
                className={`mc-button text-xs py-1.5 px-3 ${
                  activeCategory === cat ? 'mc-button-primary' : ''
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Projects Grid */}
      {filteredProjects.length === 0 ? (
        <div className="text-center py-16 surface-card p-8">
          <p className="text-zinc-400 font-pixel text-sm">No crafted artifacts found in this chest.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
          {filteredProjects.map((project, idx) => {
            const tags = Array.isArray(project.tags) ? project.tags : [];

            return (
              <article
                key={`project-${project.id || project.slug || idx}-${idx}`}
                className="surface-card group overflow-hidden flex flex-col justify-between"
              >
                <div>
                  {/* Cover Image Container */}
                  <div
                    onClick={() => handleSelect(project)}
                    className="relative h-60 sm:h-72 overflow-hidden bg-[#161824] cursor-pointer border-b-2 border-black"
                  >
                    {project.cover_image ? (
                      <img
                        src={project.cover_image}
                        alt={project.title}
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                      />
                    ) : (
                      <div className="w-full h-full flex flex-col items-center justify-center p-8 bg-gradient-to-br from-[#1E2235] to-[#121422] text-center font-mono">
                        <Code2 size={40} className="text-[#00F0FF] mb-2 opacity-80" aria-hidden="true" />
                        <span className="text-lg font-pixel font-bold text-white">{project.title}</span>
                        <span className="text-xs font-pixel text-[#00F0FF] mt-1">{project.category || 'Architecture'}</span>
                      </div>
                    )}

                    {/* Dark gradient overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent pointer-events-none" />

                    {/* Rarity & Category Badges */}
                    <div className="absolute top-4 left-4 right-4 flex items-center justify-between pointer-events-none">
                      <span className="badge-tag bg-black/90 text-white border-black font-pixel">
                        {project.category || 'Engineering'}
                      </span>
                      {getRarityBadge(project.featured, idx)}
                    </div>

                    <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-white pointer-events-none">
                      <span className="text-xs font-pixel text-zinc-300 drop-shadow-sm">
                        [ Click to Inspect Recipe ]
                      </span>
                      <div className="w-8 h-8 mc-slot flex items-center justify-center group-hover:bg-[#00F0FF] group-hover:text-black transition-colors">
                        <ArrowUpRight size={16} aria-hidden="true" />
                      </div>
                    </div>
                  </div>

                  {/* Body Content */}
                  <div className="p-6 sm:p-7 space-y-4">
                    <div>
                      <h3
                        onClick={() => handleSelect(project)}
                        className="text-xl sm:text-2xl font-bold font-pixel text-white group-hover:text-[#00F0FF] transition-colors cursor-pointer"
                      >
                        {project.title}
                      </h3>
                      <p className="text-zinc-300 text-xs sm:text-sm mt-2 leading-relaxed font-sans line-clamp-3">
                        {project.description}
                      </p>
                    </div>

                    {/* Tech Stack Pills (Crafting Materials) */}
                    {tags.length > 0 && (
                      <div className="flex flex-wrap gap-1.5 pt-1">
                        {tags.slice(0, 5).map((tag, tIdx) => (
                          <span
                            key={tIdx}
                            className="text-[11px] font-pixel font-bold px-2 py-0.5 bg-[#141622] text-[#00F0FF] border border-[#00F0FF]/30 shadow-xs"
                          >
                            {tag}
                          </span>
                        ))}
                        {tags.length > 5 && (
                          <span className="text-[11px] font-pixel text-zinc-500 px-2 py-0.5">
                            +{tags.length - 5}
                          </span>
                        )}
                      </div>
                    )}
                  </div>
                </div>

                {/* Card Footer: Action Links */}
                <div className="px-6 sm:px-7 pb-6 pt-3 flex items-center justify-between border-t border-black/60 bg-[#161824]/60 mt-auto">
                  <div className="flex items-center gap-3">
                    {project.repo_url && (
                      <a
                        href={project.repo_url}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-pixel text-zinc-300 hover:text-[#00F0FF] transition-colors"
                      >
                        <GithubIcon size={14} />
                        <span>Source Code</span>
                      </a>
                    )}
                    {project.live_url && (
                      <a
                        href={project.live_url}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-pixel text-emerald-400 hover:text-emerald-300 transition-colors"
                      >
                        <ExternalLink size={14} />
                        <span>Launch Demo</span>
                      </a>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={() => handleSelect(project)}
                    className="text-xs font-pixel text-[#00F0FF] hover:underline cursor-pointer"
                  >
                    Details →
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}
