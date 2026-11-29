import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, ExternalLink, Layers } from 'lucide-react';
import { GitHubIcon } from '../BrandIcons';
import ProjectSkeletonGrid from '../common/ProjectSkeleton';
import { getInteractiveProjectPreview } from '../quickview/previews/ProjectPreviewRegistry';
import {
  deriveProjectCategories,
  normalizeProjectCategory,
} from '../../utils/dataNormalizers';
import { getStructureArchetype } from '../../utils/projectWorld';
import { BUTTON_SPRING, EASE_OUT, FILTER_LAYOUT_SPRING } from '../../experience/motionTokens';

function ProjectCover({ src, title, project }) {
  const [failed, setFailed] = useState(false);

  const interactive = getInteractiveProjectPreview(project);
  if (interactive) {
    return interactive;
  }

  if (!src || failed) {
    return (
      <div className="w-full h-full bg-[#E6F2FB] flex flex-col items-center justify-center p-4 gap-2">
        <svg viewBox="0 0 80 56" className="w-16 h-11 text-[#4164AD]" aria-hidden="true">
          <rect x="4" y="4" width="72" height="48" rx="8" fill="#FBF8EE" stroke="currentColor" strokeOpacity="0.25" strokeWidth="2" />
          <circle cx="14" cy="13" r="2.5" fill="#D45A45" />
          <circle cx="22" cy="13" r="2.5" fill="#FBE1A0" />
          <circle cx="30" cy="13" r="2.5" fill="#9CCB81" />
          <rect x="12" y="22" width="32" height="6" rx="3" fill="currentColor" fillOpacity="0.3" />
          <rect x="12" y="33" width="52" height="4" rx="2" fill="#243E32" fillOpacity="0.18" />
          <rect x="12" y="40" width="40" height="4" rx="2" fill="#243E32" fillOpacity="0.14" />
        </svg>
        <span className="font-display font-bold text-sm text-[#243E32]/80 text-center">
          {title}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={`${title} application preview`}
      loading="lazy"
      onError={() => setFailed(true)}
      className="w-full h-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
    />
  );
}

export default function ProjectsSection({
  projects = [],
  loading = false,
  onSelectProject,
  onFilterChange,
}) {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = useMemo(() => deriveProjectCategories(projects), [projects]);

  const filteredProjects = useMemo(() => {
    if (selectedCategory === 'All') return projects;
    return projects.filter((p) => normalizeProjectCategory(p) === selectedCategory);
  }, [projects, selectedCategory]);

  const handleCategoryClick = (cat) => {
    setSelectedCategory(cat);
    if (onFilterChange) {
      requestAnimationFrame(() => onFilterChange());
    }
  };

  return (
    <section
      id="work"
      data-chapter="projects"
      aria-labelledby="work-heading"
      className="relative z-10 py-20 sm:py-28 px-5 sm:px-8 lg:px-12 scroll-mt-24"
    >
      <div className="max-w-7xl mx-auto w-full">
        {/* Clear architectural header over open Project Avenue */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="town-surface px-6 py-5 max-w-xl">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#4164AD]">
              Project Avenue
            </p>
            <h2
              id="work-heading"
              className="mt-1 font-display font-bold text-3xl sm:text-4xl text-[#243E32]"
            >
              Selected Work
            </h2>
            <p className="mt-2 text-sm sm:text-base text-[#466155]">
              Every building along Project Avenue corresponds to an admin-selected repository.
              Hover or click any building in the town, or browse below.
            </p>
          </div>

          {categories.length > 1 && (
            <div
              role="group"
              aria-label="Filter projects by category"
              className="town-surface px-3 py-2 flex flex-wrap items-center gap-1 isolate"
            >
              {categories.map((cat) => {
                const active = cat === selectedCategory;
                return (
                  <button
                    key={cat}
                    type="button"
                    aria-pressed={active}
                    onClick={() => handleCategoryClick(cat)}
                    className={`relative px-3 py-1.5 rounded-full text-xs sm:text-sm font-semibold transition-colors town-focus min-h-[38px] cursor-pointer ${active ? 'text-[#FBF8EE]' : 'text-[#243E32] hover:bg-[#243E32]/6'
                      }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="project-filter-pill"
                        transition={FILTER_LAYOUT_SPRING}
                        className="absolute inset-0 rounded-full bg-[#244C3C] z-0"
                      />
                    )}
                    <span className="relative z-10">{cat}</span>
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Clean editorial project showcase */}
        {loading ? (
          <ProjectSkeletonGrid />
        ) : filteredProjects.length === 0 ? (
          <p className="mt-8 text-sm text-[#466155]">
            No published projects match this filter.
          </p>
        ) : (
          <div className="mt-6 space-y-6">
            {selectedCategory === 'All' && filteredProjects.length > 0 && (() => {
              const featured = filteredProjects.find((p) => p.featured) || filteredProjects[0];
              const fTags = Array.isArray(featured.tags) ? featured.tags.slice(0, 5) : [];
              return (
                <article className="rounded-2xl bg-[#E6F2FB]/75 border border-[#4164AD]/20 overflow-hidden grid grid-cols-1 lg:grid-cols-12">
                  <div className="lg:col-span-5 aspect-[16/10] lg:aspect-auto min-h-[210px] bg-[#D6EBFA]/50 overflow-hidden">
                    <ProjectCover src={featured.cover_image} title={featured.title} project={featured} />
                  </div>
                  <div className="lg:col-span-7 p-5 sm:p-6 flex flex-col justify-between gap-4">
                    <div>
                      <div className="flex items-center justify-between gap-2 text-xs">
                        <span className="font-semibold text-[#4164AD]">Featured Project</span>
                        <span className="text-[#466155] font-medium">{normalizeProjectCategory(featured)}</span>
                      </div>
                      <h3 className="mt-1.5 font-display font-bold text-2xl text-[#243E32]">
                        {featured.title}
                      </h3>
                      <p className="mt-2 text-sm text-[#466155] leading-relaxed">
                        {featured.description}
                      </p>
                      {fTags.length > 0 && (
                        <div className="mt-3 flex flex-wrap gap-1.5">
                          {fTags.map((tag) => (
                            <span
                              key={tag}
                              className="px-2.5 py-0.5 rounded-full bg-[#FBF8EE] border border-[#243E32]/12 text-[11px] font-medium text-[#243E32]/85"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                    <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-[#243E32]/10">
                      <div className="flex items-center gap-3">
                        {featured.github_url && (
                          <a
                            href={featured.github_url}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#243E32] hover:text-[#D45A45] town-focus rounded py-1"
                          >
                            <GitHubIcon className="w-3.5 h-3.5" />
                            <span>Source</span>
                          </a>
                        )}
                        {featured.live_url && (
                          <a
                            href={featured.live_url}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1 text-xs font-semibold text-[#4164AD] hover:underline town-focus rounded py-1"
                          >
                            <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>Live</span>
                          </a>
                        )}
                      </div>
                      <button
                        type="button"
                        onClick={() => onSelectProject?.(featured)}
                        className="inline-flex items-center gap-1 px-4 py-1.5 rounded-full bg-[#4164AD] text-[#FBF8EE] text-xs font-semibold hover:bg-[#325191] transition-colors town-focus cursor-pointer"
                      >
                        <span>Case study</span>
                        <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </article>
              );
            })()}

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {filteredProjects.map((project, idx) => {
                const archetype = getStructureArchetype(project);
                const tags = Array.isArray(project.tags) ? project.tags.slice(0, 4) : [];
                return (
                  <motion.article
                    key={project.id ?? project.slug ?? idx}
                    layout
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.24, ease: EASE_OUT }}
                    className="group flex flex-col rounded-2xl bg-[#FBF8EE]/94 border border-[#243E32]/12 shadow-[0_10px_28px_rgba(36,62,50,0.08)] overflow-hidden hover:border-[#243E32]/28 transition-colors"
                  >
                    <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#D6EBFA]/50 text-left">
                      <ProjectCover src={project.cover_image} title={project.title} project={project} />
                    </div>

                    <div className="p-5 flex-1 flex flex-col">
                      <div className="flex items-center justify-between gap-2 text-xs text-[#466155]">
                        <span className="inline-flex items-center gap-1.5 font-medium text-[#244C3C]">
                          <Layers className="w-3.5 h-3.5 text-[#D45A45]" aria-hidden="true" />
                          <span>{archetype.type}</span>
                        </span>
                        <span>{normalizeProjectCategory(project)}</span>
                      </div>

                      <h3 className="mt-2 font-display font-bold text-xl text-[#243E32]">
                        <button
                          type="button"
                          onClick={() => onSelectProject?.(project)}
                          className="text-left hover:text-[#D45A45] transition-colors town-focus rounded cursor-pointer"
                        >
                          {project.title}
                        </button>
                      </h3>

                      <p className="mt-2 text-sm text-[#466155] leading-relaxed line-clamp-3 flex-1">
                        {project.description}
                      </p>

                      {tags.length > 0 && (
                        <div className="mt-4 flex flex-wrap gap-1.5">
                          {tags.map((tag) => (
                            <span
                              key={tag}
                              className="px-2.5 py-0.5 rounded-full bg-[#F6F1E2] border border-[#243E32]/10 text-xs font-medium text-[#243E32]/85"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      )}

                      <div className="mt-4 pt-3.5 border-t border-[#243E32]/10 flex items-center justify-between gap-3">
                        <div className="flex items-center gap-3">
                          {project.github_url ? (
                            <a
                              href={project.github_url}
                              target="_blank"
                              rel="noreferrer"
                              aria-label={`${project.title} GitHub repository`}
                              className="inline-flex items-center gap-1 text-xs font-semibold text-[#243E32] hover:text-[#D45A45] town-focus rounded py-1"
                            >
                              <GitHubIcon className="w-3.5 h-3.5" />
                              <span>Source</span>
                            </a>
                          ) : null}
                          {project.live_url ? (
                            <a
                              href={project.live_url}
                              target="_blank"
                              rel="noreferrer"
                              aria-label={`${project.title} live demo`}
                              className="inline-flex items-center gap-1 text-xs font-semibold text-[#4164AD] hover:text-[#D45A45] town-focus rounded py-1"
                            >
                              <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                              <span>Live</span>
                            </a>
                          ) : null}
                        </div>

                        <motion.button
                          type="button"
                          whileTap={{ scale: 0.97 }}
                          transition={BUTTON_SPRING}
                          onClick={() => onSelectProject?.(project)}
                          className="inline-flex items-center gap-1 text-xs font-bold text-[#D45A45] hover:text-[#B84734] town-focus rounded py-1 cursor-pointer"
                        >
                          <span>Details</span>
                          <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                        </motion.button>
                      </div>
                    </div>
                  </motion.article>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
