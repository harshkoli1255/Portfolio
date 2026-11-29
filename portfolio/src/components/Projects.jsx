import React, { useState } from 'react';
import { ExternalLink, ArrowUpRight } from 'lucide-react';
import { GithubIcon } from './Icons';

export default function Projects({ projects = [], onSelectProject }) {
  const [activeCategory, setActiveCategory] = useState('All');
  const [brokenImages, setBrokenImages] = useState({});

  const publishedProjects = projects.filter((p) => p.published);
  const categories = ['All', ...new Set(publishedProjects.map((p) => p.category).filter(Boolean))];

  const filteredProjects =
    activeCategory === 'All'
      ? publishedProjects
      : publishedProjects.filter((p) => p.category === activeCategory);

  return (
    <section id="projects" className="py-16 sm:py-24 px-6 max-w-[1200px] mx-auto">
      {/* Clean Vertical Work Page Header */}
      <header className="space-y-4 mb-14 pb-8 border-b border-[#292E2A]">
        <p className="text-xs font-mono text-[#A8C5AD]">Selected Work</p>
        <h1 className="text-3xl sm:text-5xl font-semibold text-[#F4F5F2] leading-tight">
          Projects &amp; Case Studies
        </h1>
        <p className="text-base text-[#A1AAA3] leading-relaxed max-w-[60ch]">
          Production systems, developer tooling, and AI retrieval architectures synchronized directly with GitHub.
        </p>

        {categories.length > 2 && (
          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="pt-3 flex items-center gap-2 overflow-x-auto pb-1"
          >
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={activeCategory === cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-3.5 py-2 rounded-md text-xs font-medium border whitespace-nowrap transition-colors cursor-pointer min-h-[38px] ${
                  activeCategory === cat
                    ? 'bg-[#A8C5AD] text-[#0D0F0E] border-[#A8C5AD] font-semibold'
                    : 'bg-[#161917] text-[#A1AAA3] border-[#292E2A] hover:text-[#F4F5F2] hover:border-[#A8C5AD]/60'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        )}
      </header>

      {filteredProjects.length === 0 ? (
        <div className="p-12 rounded-lg bg-[#161917] border border-[#292E2A] text-center">
          <p className="text-sm text-[#7D877F]">No published projects match this category.</p>
        </div>
      ) : (
        <div className="space-y-16 sm:space-y-20">
          {filteredProjects.map((project, idx) => {
            const tags = Array.isArray(project.tags) ? project.tags : [];
            const repoUrl = project.repo_url || project.github_url;
            const key = project.id || project.title;
            const reversed = idx % 2 === 1;
            const num = String(idx + 1).padStart(2, '0');

            return (
              <article
                key={`case-${key}-${idx}`}
                className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center"
              >
                {/* Consistent 16:10 Image Container */}
                <div
                  onClick={() => onSelectProject?.(project)}
                  className={`lg:col-span-7 group relative overflow-hidden rounded-lg bg-[#161917] border border-[#292E2A] hover:border-[#A8C5AD]/60 transition-colors cursor-pointer ${
                    reversed ? 'lg:order-2' : ''
                  }`}
                >
                  <div className="aspect-[16/10] w-full overflow-hidden bg-[#111411]">
                    {project.cover_image && !brokenImages[key] ? (
                      <img
                        src={project.cover_image}
                        alt={project.title}
                        loading="lazy"
                        decoding="async"
                        onError={() => setBrokenImages((prev) => ({ ...prev, [key]: true }))}
                        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                      />
                    ) : (
                      <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-[#111411]">
                        <div className="w-10 h-10 rounded-md border border-[#292E2A] bg-[#161917] flex items-center justify-center mb-3">
                          <span className="w-2.5 h-2.5 rounded-xs bg-[#A8C5AD]" />
                        </div>
                        <span className="text-xs font-mono text-[#7D877F]">
                          {project.category || 'Software Engineering'}
                        </span>
                        <span className="text-lg font-display font-semibold text-[#F4F5F2] mt-1">
                          {project.title}
                        </span>
                      </div>
                    )}
                  </div>
                </div>

                {/* Solid Readable Case Study Details */}
                <div className={`lg:col-span-5 space-y-5 min-w-0 ${reversed ? 'lg:order-1' : ''}`}>
                  <div className="flex items-center gap-3 text-xs font-mono">
                    <span className="text-[#A8C5AD]">{num}</span>
                    <span className="text-[#292E2A]">/</span>
                    <span className="text-[#7D877F]">{project.category || 'Engineering'}</span>
                  </div>

                  <h2
                    onClick={() => onSelectProject?.(project)}
                    className="text-2xl sm:text-3xl font-semibold text-[#F4F5F2] hover:text-[#A8C5AD] transition-colors cursor-pointer"
                  >
                    {project.title}
                  </h2>

                  <p className="text-sm sm:text-[15px] text-[#A1AAA3] leading-relaxed">
                    {project.description}
                  </p>

                  {tags.length > 0 && (
                    <div className="flex flex-wrap gap-2 pt-1">
                      {tags.slice(0, 6).map((tag, tIdx) => (
                        <span
                          key={tIdx}
                          className="text-xs font-mono px-2.5 py-1 rounded bg-[#161917] text-[#A1AAA3] border border-[#292E2A]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}

                  <div className="pt-4 flex flex-wrap items-center gap-5 text-xs font-medium border-t border-[#292E2A]">
                    {repoUrl && (
                      <a
                        href={repoUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 text-[#A1AAA3] hover:text-[#F4F4F5] transition-colors"
                      >
                        <GithubIcon size={14} />
                        <span>Source</span>
                      </a>
                    )}
                    {project.live_url && (
                      <a
                        href={project.live_url}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 text-[#A8C5AD] hover:text-[#F4F5F2] transition-colors"
                      >
                        <ExternalLink size={14} />
                        <span>Live Demo</span>
                      </a>
                    )}
                    <button
                      type="button"
                      onClick={() => onSelectProject?.(project)}
                      className="inline-flex items-center gap-1 text-[#F4F5F2] hover:text-[#A8C5AD] transition-colors cursor-pointer ml-auto"
                    >
                      <span>Technical Details</span>
                      <ArrowUpRight size={14} aria-hidden="true" />
                    </button>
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
