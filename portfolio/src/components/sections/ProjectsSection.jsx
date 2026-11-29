import React, { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, ExternalLink, Layers } from 'lucide-react';
import { GitHubIcon } from '../BrandIcons';
import ProjectSkeletonGrid from '../common/ProjectSkeleton';
import ProjectMediaFrame from '../projects/ProjectMediaFrame';
import {
  deriveProjectCategories,
  normalizeProjectCategory,
} from '../../utils/dataNormalizers';
import { getStructureArchetype } from '../../utils/projectWorld';
import { BUTTON_SPRING, EASE_OUT, FILTER_LAYOUT_SPRING } from '../../experience/motionTokens';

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

  const featured = useMemo(() => {
    if (selectedCategory !== 'All' || filteredProjects.length === 0) return null;
    return filteredProjects.find((p) => p.featured) || filteredProjects[0];
  }, [filteredProjects, selectedCategory]);

  const gridProjects = useMemo(() => {
    if (!featured) return filteredProjects;
    return filteredProjects.filter((p) => (p.id ?? p.slug) !== (featured.id ?? featured.slug));
  }, [filteredProjects, featured]);

  const handleCategorySelect = (category) => {
    setSelectedCategory(category);
    requestAnimationFrame(() => onFilterChange?.());
  };

  return (
    <section
      id="work"
      data-chapter="projects"
      aria-labelledby="projects-heading"
      className="relative z-10 py-24 sm:py-32 px-5 sm:px-8 lg:px-12 scroll-mt-24"
    >
      <div className="max-w-7xl mx-auto w-full town-surface p-6 sm:p-8">
        {/* Header */}
        <div className="space-y-2">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#4164AD]">
            Project Avenue · Software Studio
          </p>
          <h2
            id="projects-heading"
            className="font-display font-bold text-3xl sm:text-4xl text-[#243E32]"
          >
            Selected Work
          </h2>
          <p className="text-sm sm:text-base text-[#466155] max-w-2xl">
            Real full-stack applications, AI systems, and developer tools from my GitHub
            repositories and live deployments.
          </p>
        </div>

        {/* Dedicated Organized Filter Row */}
        {categories.length > 1 && (
          <div
            role="group"
            aria-label="Filter projects by category"
            className="mt-5 pb-4 border-b border-[#243E32]/10 flex flex-wrap items-center gap-2"
          >
            {categories.map((category) => {
              const isActive = selectedCategory === category;
              const label = category === 'All' ? 'All Projects' : category;
              return (
                <button
                  key={category}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => handleCategorySelect(category)}
                  className={`relative px-4 py-2 rounded-full text-xs font-semibold transition-colors town-focus min-h-[38px] cursor-pointer ${
                    isActive
                      ? 'text-[#FBF8EE]'
                      : 'text-[#243E32]/80 bg-[#F6F1E2] border border-[#243E32]/12 hover:border-[#243E32]/30 hover:text-[#243E32]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="town-work-filter-pill"
                      transition={FILTER_LAYOUT_SPRING}
                      className="absolute inset-0 rounded-full bg-[#244C3C]"
                    />
                  )}
                  <span className="relative z-10">{label}</span>
                </button>
              );
            })}
          </div>
        )}

        {/* Project Showcase */}
        {loading ? (
          <ProjectSkeletonGrid />
        ) : filteredProjects.length === 0 ? (
          <p className="mt-8 text-sm text-[#466155]">
            No published projects match this filter.
          </p>
        ) : (
          <div className="mt-6 space-y-6">
            {/* Balanced Two-Column Featured Project */}
            {featured && (
              <motion.article
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.26, ease: EASE_OUT }}
                whileHover={{ y: -2 }}
                className="group rounded-2xl bg-[#FBF8EE] border border-[#4164AD]/25 shadow-[0_12px_32px_rgba(36,62,50,0.08)] overflow-hidden grid grid-cols-1 lg:grid-cols-12 hover:border-[#4164AD]/50 transition-colors"
              >
                <div className="lg:col-span-6">
                  <ProjectMediaFrame
                    project={featured}
                    aspectClass="aspect-[16/10] lg:aspect-auto lg:h-full min-h-[250px]"
                    onInspect={onSelectProject}
                  />
                </div>

                <div className="lg:col-span-6 p-5 sm:p-6 flex flex-col justify-between gap-4">
                  <div>
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#4164AD]/10 text-[#4164AD] font-semibold">
                        Featured Project
                      </span>
                      <span className="text-[#466155] font-medium">
                        {normalizeProjectCategory(featured)}
                      </span>
                    </div>

                    <h3 className="mt-3 font-display font-bold text-2xl sm:text-3xl text-[#243E32]">
                      <button
                        type="button"
                        onClick={() => onSelectProject?.(featured)}
                        className="text-left hover:text-[#D45A45] transition-colors town-focus rounded cursor-pointer"
                      >
                        {featured.title}
                      </button>
                    </h3>

                    <p className="mt-2 text-sm text-[#466155] leading-relaxed">
                      {featured.description}
                    </p>

                    {Array.isArray(featured.tags) && featured.tags.length > 0 && (
                      <div className="mt-4 flex flex-wrap gap-1.5">
                        {featured.tags.slice(0, 5).map((tag) => (
                          <span
                            key={tag}
                            className="px-2.5 py-1 rounded-full bg-[#F6F1E2] border border-[#243E32]/12 text-[11px] font-medium text-[#243E32]"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>

                  <div className="pt-3 border-t border-[#243E32]/10 flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      {featured.github_url && (
                        <a
                          href={featured.github_url}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#F6F1E2] border border-[#243E32]/15 text-xs font-semibold text-[#243E32] hover:border-[#243E32]/35 town-focus min-h-[36px]"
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
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#244C3C] text-[#FBF8EE] text-xs font-semibold hover:bg-[#1a382c] town-focus min-h-[36px]"
                        >
                          <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Live Demo</span>
                        </a>
                      )}
                    </div>

                    <motion.button
                      type="button"
                      whileTap={{ scale: 0.97 }}
                      transition={BUTTON_SPRING}
                      onClick={() => onSelectProject?.(featured)}
                      className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[#4164AD] text-white text-xs font-semibold hover:bg-[#325192] town-focus min-h-[36px] cursor-pointer"
                    >
                      <span>View Case Study</span>
                      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </motion.button>
                  </div>
                </div>
              </motion.article>
            )}

            {/* Adaptive Balanced 2-Column Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <AnimatePresence mode="popLayout">
                {gridProjects.map((project, idx) => {
                  const archetype = getStructureArchetype(project);
                  const tags = Array.isArray(project.tags) ? project.tags.slice(0, 4) : [];
                  const isOddOrphan =
                    gridProjects.length % 2 !== 0 && idx === gridProjects.length - 1;

                  return (
                    <motion.article
                      key={project.id ?? project.slug ?? idx}
                      layout
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.96 }}
                      whileHover={{ y: -3 }}
                      transition={{ duration: 0.24, ease: EASE_OUT }}
                      className={`group rounded-2xl bg-[#FBF8EE] border border-[#243E32]/14 shadow-[0_8px_24px_rgba(36,62,50,0.06)] overflow-hidden hover:border-[#4164AD]/45 hover:shadow-[0_14px_34px_rgba(36,62,50,0.12)] transition-all ${
                        isOddOrphan
                          ? 'md:col-span-2 grid grid-cols-1 md:grid-cols-12'
                          : 'flex flex-col'
                      }`}
                    >
                      <div className={isOddOrphan ? 'md:col-span-6' : ''}>
                        <ProjectMediaFrame
                          project={project}
                          aspectClass={
                            isOddOrphan
                              ? 'aspect-[16/10] md:aspect-auto md:h-full min-h-[220px]'
                              : 'aspect-[16/10]'
                          }
                          onInspect={onSelectProject}
                        />
                      </div>

                      <div
                        className={`p-5 flex-1 flex flex-col justify-between gap-4 ${
                          isOddOrphan ? 'md:col-span-6' : ''
                        }`}
                      >
                        <div>
                          <div className="flex items-center justify-between gap-2 text-xs text-[#466155]">
                            <span className="inline-flex items-center gap-1.5 font-medium text-[#244C3C]">
                              <Layers className="w-3.5 h-3.5 text-[#D45A45]" aria-hidden="true" />
                              <span>{archetype.type}</span>
                            </span>
                            <span className="font-medium">{normalizeProjectCategory(project)}</span>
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

                          <p className="mt-1.5 text-sm text-[#466155] leading-relaxed line-clamp-2">
                            {project.description}
                          </p>

                          {tags.length > 0 && (
                            <div className="mt-3 flex flex-wrap gap-1.5">
                              {tags.map((tag) => (
                                <span
                                  key={tag}
                                  className="px-2.5 py-0.5 rounded-full bg-[#F6F1E2] border border-[#243E32]/12 text-[11px] font-medium text-[#243E32]"
                                >
                                  {tag}
                                </span>
                              ))}
                            </div>
                          )}
                        </div>

                        <div className="pt-3 border-t border-[#243E32]/10 flex flex-wrap items-center justify-between gap-2">
                          <div className="flex items-center gap-2">
                            {project.github_url && (
                              <a
                                href={project.github_url}
                                target="_blank"
                                rel="noreferrer"
                                aria-label={`${project.title} GitHub repository`}
                                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#F6F1E2] border border-[#243E32]/15 text-xs font-semibold text-[#243E32] hover:border-[#243E32]/35 town-focus min-h-[36px]"
                              >
                                <GitHubIcon className="w-3.5 h-3.5" />
                                <span>Source</span>
                              </a>
                            )}
                            {project.live_url && (
                              <a
                                href={project.live_url}
                                target="_blank"
                                rel="noreferrer"
                                aria-label={`${project.title} live demo`}
                                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#244C3C] text-[#FBF8EE] text-xs font-semibold hover:bg-[#1a382c] town-focus min-h-[36px]"
                              >
                                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                                <span>Live Demo</span>
                              </a>
                            )}
                          </div>

                          <button
                            type="button"
                            onClick={() => onSelectProject?.(project)}
                            className="inline-flex items-center gap-1 text-xs font-semibold text-[#4164AD] hover:text-[#D45A45] transition-colors town-focus rounded py-1.5 px-2 min-h-[36px] cursor-pointer"
                          >
                            <span>Case study</span>
                            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                          </button>
                        </div>
                      </div>
                    </motion.article>
                  );
                })}
              </AnimatePresence>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
