import React, { useState } from 'react';
import { ExternalLink, ArrowUpRight, Star, Layers, Sparkles, Code2 } from 'lucide-react';
import { GithubIcon } from './Icons';

export default function Projects({ projects = [], onSelectProject }) {
  const [activeCategory, setActiveCategory] = useState('All');

  const publishedProjects = projects.filter((p) => p.published);
  
  // Extract unique categories
  const categories = ['All', ...new Set(publishedProjects.map((p) => p.category).filter(Boolean))];

  const filteredProjects = activeCategory === 'All'
    ? publishedProjects
    : publishedProjects.filter((p) => p.category === activeCategory);

  return (
    <section id="projects" className="py-24 sm:py-32 px-4 sm:px-6 lg:px-12 max-w-7xl mx-auto">
      
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-6">
        <div className="max-w-2xl">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider font-mono bg-purple-600/10 text-purple-700 border border-purple-600/20">
            Chapter 02 // Selected Work
          </span>
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-900 mt-3 leading-tight">
            Engineered systems & open products
          </h2>
          <p className="text-slate-700 text-base sm:text-lg mt-3 leading-relaxed">
            Real software architectures built with Next.js, Python/LangChain, Go, React, and distributed data systems.
          </p>
        </div>

        {/* Category Filters */}
        {categories.length > 2 && (
          <div className="flex flex-wrap gap-2 self-start md:self-end">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 rounded-full text-xs font-bold transition-all cursor-pointer ${
                  activeCategory === cat
                    ? 'bg-slate-900 text-white shadow-md'
                    : 'bg-white/80 text-slate-700 hover:text-slate-950 hover:bg-white border border-white/60 shadow-sm'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Projects Grid: 2 columns on desktop, 1 on mobile */}
      {filteredProjects.length === 0 ? (
        <div className="text-center py-16 surface-card p-8">
          <p className="text-slate-600 text-sm">No published projects found in this category.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
          {filteredProjects.map((project, idx) => {
            const tags = Array.isArray(project.tags) ? project.tags : [];
            const metrics = project.metrics || {};

            return (
              <article
                key={`project-${project.id || project.slug || idx}-${idx}`}
                className="surface-card group overflow-hidden flex flex-col justify-between"
              >
                <div>
                  {/* Cover Image Container */}
                  <div
                    onClick={() => onSelectProject && onSelectProject(project)}
                    className="relative h-60 sm:h-72 overflow-hidden bg-slate-900/10 cursor-pointer"
                  >
                    {project.cover_image ? (
                      <img
                        src={project.cover_image}
                        alt={project.title}
                        loading="lazy"
                        className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                      />
                    ) : (
                      <div className="w-full h-full flex flex-col items-center justify-center p-8 bg-gradient-to-br from-purple-100 to-indigo-100 text-center font-mono">
                        <Code2 size={40} className="text-purple-600 mb-2 opacity-80" />
                        <span className="text-lg font-bold text-slate-900">{project.title}</span>
                        <span className="text-xs text-purple-700 font-semibold mt-1">{project.category || 'Architecture'}</span>
                      </div>
                    )}

                    {/* Gradient Overlay for Text Legibility */}
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-transparent to-transparent opacity-70 pointer-events-none"></div>

                    {/* Badges on Cover Image */}
                    <div className="absolute top-4 left-4 right-4 flex items-center justify-between pointer-events-none">
                      <span className="badge-tag bg-white/95 text-slate-900 font-bold border-white/40 shadow-sm">
                        {project.category || 'Engineering'}
                      </span>
                      {project.featured && (
                        <span className="badge-tag bg-amber-400 text-slate-950 font-bold border-amber-300 shadow-sm">
                          <Star size={11} className="fill-slate-950" /> Featured
                        </span>
                      )}
                    </div>

                    <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-white pointer-events-none">
                      <span className="text-xs font-mono font-medium opacity-90 drop-shadow-sm">
                        Click to view architecture details
                      </span>
                      <div className="w-8 h-8 rounded-full bg-white/90 text-slate-900 flex items-center justify-center group-hover:bg-purple-600 group-hover:text-white transition-colors shadow-md">
                        <ArrowUpRight size={16} />
                      </div>
                    </div>
                  </div>

                  {/* Body Content */}
                  <div className="p-6 sm:p-7 space-y-4">
                    <div>
                      <h3
                        onClick={() => onSelectProject && onSelectProject(project)}
                        className="text-xl sm:text-2xl font-extrabold text-slate-900 group-hover:text-purple-700 transition-colors cursor-pointer"
                      >
                        {project.title}
                      </h3>
                      <p className="text-slate-600 text-xs sm:text-sm mt-2 leading-relaxed line-clamp-3">
                        {project.description}
                      </p>
                    </div>

                    {/* Tech Stack Pills */}
                    {tags.length > 0 && (
                      <div className="flex flex-wrap gap-1.5 pt-1">
                        {tags.slice(0, 5).map((tag, tIdx) => (
                          <span
                            key={tIdx}
                            className="text-[11px] font-mono font-semibold px-2.5 py-1 rounded-md bg-purple-50 text-purple-800 border border-purple-200"
                          >
                            {tag}
                          </span>
                        ))}
                        {tags.length > 5 && (
                          <span className="text-[11px] font-mono text-slate-500 px-2 py-1">
                            +{tags.length - 5}
                          </span>
                        )}
                      </div>
                    )}
                  </div>
                </div>

                {/* Card Footer: Action Links */}
                <div className="px-6 sm:px-7 pb-6 pt-2 flex items-center justify-between border-t border-slate-200/60 mt-auto">
                  <div className="flex items-center gap-3">
                    {project.repo_url && (
                      <a
                        href={project.repo_url}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-700 hover:text-purple-700 transition-colors"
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
                        className="inline-flex items-center gap-1.5 text-xs font-bold text-purple-700 hover:text-purple-900 transition-colors"
                      >
                        <ExternalLink size={14} />
                        <span>Live Demo</span>
                      </a>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={() => onSelectProject && onSelectProject(project)}
                    className="text-xs font-bold text-slate-700 hover:text-purple-700 cursor-pointer"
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
