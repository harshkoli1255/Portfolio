import React, { useState } from 'react';
import { ExternalLink, ArrowUpRight, Star, Layers, Sparkles } from 'lucide-react';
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
    <section id="projects" className="py-20 sm:py-28 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto border-t border-base-content/10">
      
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
        <div className="max-w-2xl">
          <span className="text-xs font-semibold text-primary uppercase tracking-widest font-mono">
            02 // Projects
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-base-content mt-2">
            Featured Systems & Open Products
          </h2>
          <p className="text-secondary text-base mt-3 leading-relaxed">
            A curated collection of web applications, distributed systems, and creative tools built for production.
          </p>
        </div>

        {/* Category Filters */}
        {categories.length > 2 && (
          <div className="flex flex-wrap gap-1.5 self-start md:self-end">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all cursor-pointer ${
                  activeCategory === cat
                    ? 'bg-base-content text-base-100 font-semibold'
                    : 'bg-base-200 text-secondary hover:text-base-content hover:bg-base-300 border border-base-content/6'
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
          <p className="text-secondary text-sm">No published projects found in this category.</p>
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
                    className="relative h-56 sm:h-64 overflow-hidden bg-base-200 cursor-pointer"
                  >
                    {project.cover_image ? (
                      <img
                        src={project.cover_image}
                        alt={project.title}
                        loading="lazy"
                        className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                      />
                    ) : (
                      <div className="w-full h-full flex flex-col items-center justify-center p-6 bg-gradient-to-br from-base-200 to-base-300 text-center font-mono">
                        <span className="text-base font-bold text-base-content">{project.title}</span>
                        <span className="text-xs text-secondary mt-1">{project.category || 'Architecture'}</span>
                      </div>
                    )}

                    {/* Gradient Overlay for Text Legibility */}
                    <div className="absolute inset-0 bg-gradient-to-t from-base-300 via-transparent to-transparent opacity-80 pointer-events-none"></div>

                    {/* Badges on Cover Image */}
                    <div className="absolute top-4 left-4 right-4 flex items-center justify-between pointer-events-none">
                      <span className="badge-tag bg-base-100/90 backdrop-blur-md text-base-content border-base-content/10">
                        {project.category || 'Engineering'}
                      </span>
                      {project.featured && (
                        <span className="badge-tag bg-amber-400/90 text-black font-semibold border-amber-400/20">
                          Featured
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Card Content */}
                  <div className="p-6 sm:p-7 space-y-4">
                    <div className="space-y-2">
                      <h3
                        onClick={() => onSelectProject && onSelectProject(project)}
                        className="text-xl sm:text-2xl font-bold tracking-tight text-base-content group-hover:text-primary transition-colors cursor-pointer"
                      >
                        {project.title}
                      </h3>
                      <p className="text-sm text-secondary line-clamp-3 leading-relaxed">
                        {project.description}
                      </p>
                    </div>

                    {/* Tech Stack Pills */}
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {tags.slice(0, 5).map((tag, idx) => (
                        <span key={idx} className="badge-tag font-mono text-[11px]">
                          {tag}
                        </span>
                      ))}
                      {tags.length > 5 && (
                        <span className="badge-tag font-mono text-[11px] text-secondary/60">
                          +{tags.length - 5}
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                {/* Card Footer: Action Links & Case Study Trigger */}
                <div className="px-6 sm:px-7 pb-6 pt-2 flex items-center justify-between border-t border-base-content/6">
                  <button
                    type="button"
                    onClick={() => onSelectProject && onSelectProject(project)}
                    className="text-xs font-semibold text-primary hover:underline flex items-center gap-1 cursor-pointer focus:outline-none"
                  >
                    <span>View Details</span>
                    <ArrowUpRight size={14} />
                  </button>

                  <div className="flex items-center gap-3">
                    {project.github_url && (
                      <a
                        href={project.github_url}
                        target="_blank"
                        rel="noreferrer"
                        className="text-secondary hover:text-base-content transition-colors p-1"
                        title="View Source on GitHub"
                      >
                        <GithubIcon size={17} />
                      </a>
                    )}
                    {project.live_url && (
                      <a
                        href={project.live_url}
                        target="_blank"
                        rel="noreferrer"
                        className="text-secondary hover:text-base-content transition-colors p-1"
                        title="Open Live Preview"
                      >
                        <ExternalLink size={17} />
                      </a>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}

    </section>
  );
}
