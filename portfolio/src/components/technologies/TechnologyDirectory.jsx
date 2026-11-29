import React, { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Code2,
  Layout,
  Server,
  Database,
  Activity,
  ShieldCheck,
  Wrench,
  ArrowUpRight,
  GitMerge,
} from 'lucide-react';
import {
  TECH_CATEGORIES,
  TECHNOLOGY_DIRECTORY,
} from '../../data/technologyDirectory';
import { normalizeOpenSource } from '../../utils/dataNormalizers';
import { EASE_OUT, FILTER_LAYOUT_SPRING } from '../../experience/motionTokens';

const CATEGORY_ICONS = {
  Languages: Code2,
  Frontend: Layout,
  'Backend & Real-Time': Server,
  'Databases & Cache': Database,
  Observability: Activity,
  'Security & Auth': ShieldCheck,
  'Tools & CS': Wrench,
};

const USAGE_BADGES = {
  project: { label: 'Used in Projects', cls: 'bg-[#244C3C]/12 text-[#244C3C] border-[#244C3C]/25' },
  opensource: { label: 'Open-Source', cls: 'bg-purple-500/12 text-purple-700 border-purple-500/25' },
  exploring: { label: 'Exploring', cls: 'bg-[#4164AD]/12 text-[#4164AD] border-[#4164AD]/25' },
};

export default function TechnologyDirectory({
  projects = [],
  openSource = [],
  activeCategory = 'All',
  onSelectCategory,
  onSelectProject,
  darkTheme = false,
}) {
  const [localCategory, setLocalCategory] = useState(activeCategory || 'All');
  const [selectedTechId, setSelectedTechId] = useState(TECHNOLOGY_DIRECTORY[0].id);

  const currentCategory = activeCategory && TECH_CATEGORIES.includes(activeCategory)
    ? activeCategory
    : localCategory;

  const contributions = useMemo(() => normalizeOpenSource(openSource), [openSource]);

  const visibleTechs = useMemo(() => {
    if (currentCategory === 'All') return TECHNOLOGY_DIRECTORY;
    return TECHNOLOGY_DIRECTORY.filter((t) => t.category === currentCategory);
  }, [currentCategory]);

  const selectedTech = useMemo(() => {
    return (
      TECHNOLOGY_DIRECTORY.find((t) => t.id === selectedTechId) ||
      visibleTechs[0] ||
      TECHNOLOGY_DIRECTORY[0]
    );
  }, [selectedTechId, visibleTechs]);

  const relatedProjects = useMemo(() => {
    if (!selectedTech || !Array.isArray(projects)) return [];
    const slugSet = new Set((selectedTech.projects || []).map((s) => s.toLowerCase()));
    return projects.filter((p) => {
      const slug = String(p.slug || '').toLowerCase();
      const title = String(p.title || '').toLowerCase();
      return slugSet.has(slug) || slugSet.has(title);
    });
  }, [selectedTech, projects]);

  const relatedContributions = useMemo(() => {
    if (!selectedTech || !Array.isArray(selectedTech.openSourceRepos)) return [];
    const repoSet = new Set(selectedTech.openSourceRepos.map((r) => r.toLowerCase()));
    if (repoSet.size === 0) return [];
    return contributions
      .filter((c) => repoSet.has(String(c.repo || '').toLowerCase()))
      .slice(0, 4);
  }, [selectedTech, contributions]);

  const handleCatClick = (cat) => {
    setLocalCategory(cat);
    onSelectCategory?.(cat === 'All' ? null : cat);
    const first = cat === 'All'
      ? TECHNOLOGY_DIRECTORY[0]
      : TECHNOLOGY_DIRECTORY.find((t) => t.category === cat);
    if (first) setSelectedTechId(first.id);
  };

  const SelectedIcon = CATEGORY_ICONS[selectedTech.category] || Code2;
  const usageMeta = USAGE_BADGES[selectedTech.usageType] || USAGE_BADGES.project;

  return (
    <div className="space-y-5">
      {/* Category Navigation */}
      <div
        role="group"
        aria-label="Filter technologies by category"
        className="flex flex-wrap gap-1.5 pb-3 border-b border-current/10"
      >
        {TECH_CATEGORIES.map((cat) => {
          const isActive = currentCategory === cat;
          return (
            <button
              key={cat}
              type="button"
              aria-pressed={isActive}
              onClick={() => handleCatClick(cat)}
              className={`relative px-3.5 py-1.5 rounded-full text-xs font-semibold transition-colors town-focus cursor-pointer min-h-[36px] ${
                isActive
                  ? 'text-[#FBF8EE]'
                  : darkTheme
                    ? 'bg-[var(--qv-surface)] border border-[var(--qv-border)] text-[var(--qv-text)] hover:border-[var(--qv-accent)]'
                    : 'bg-[#F6F1E2] border border-[#243E32]/15 text-[#243E32] hover:border-[#244C3C]/40'
              }`}
            >
              {isActive && (
                <motion.span
                  layoutId={darkTheme ? 'qv-tech-cat-pill' : 'town-tech-cat-pill'}
                  transition={FILTER_LAYOUT_SPRING}
                  className="absolute inset-0 rounded-full bg-[var(--qv-pill-active,#244C3C)]"
                />
              )}
              <span className="relative z-10">{cat}</span>
            </button>
          );
        })}
      </div>

      {/* Main Grid: Technology Selector (left) + Verified Details Panel (right) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* Selectable Technology Grid */}
        <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-2.5">
          {visibleTechs.map((tech) => {
            const Icon = CATEGORY_ICONS[tech.category] || Code2;
            const isSelected = selectedTech.id === tech.id;
            return (
              <motion.button
                key={tech.id}
                type="button"
                layout
                whileTap={{ scale: 0.98 }}
                aria-pressed={isSelected}
                onClick={() => setSelectedTechId(tech.id)}
                style={isSelected ? { color: '#FBF8EE' } : undefined}
                className={`text-left rounded-xl p-3 border transition-colors town-focus cursor-pointer flex flex-col gap-1.5 ${
                  isSelected
                    ? 'bg-[var(--qv-pill-active,#244C3C)] text-[var(--qv-pill-active-text,#FBF8EE)] border-[var(--qv-pill-active,#244C3C)] shadow-sm'
                    : darkTheme
                      ? 'bg-[var(--qv-surface)] border-[var(--qv-border)] text-[var(--qv-text)] hover:border-[var(--qv-link)]'
                      : 'bg-[#FBF8EE] border-[#243E32]/12 text-[#243E32] hover:border-[#244C3C]/40'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <Icon
                    className={`w-4 h-4 shrink-0 ${
                      isSelected
                        ? 'text-[#9CCB81]'
                        : darkTheme
                          ? 'text-[var(--qv-link)]'
                          : 'text-[#4164AD]'
                    }`}
                    aria-hidden="true"
                  />
                  <span
                    className={`text-[10px] font-medium ${
                      isSelected ? 'text-[#FBF8EE]/75' : 'opacity-65'
                    }`}
                  >
                    {tech.usageType === 'opensource'
                      ? 'OSS'
                      : tech.usageType === 'exploring'
                        ? 'Exploring'
                        : 'Project'}
                  </span>
                </div>
                <span className="font-display font-bold text-sm leading-tight">
                  {tech.name}
                </span>
              </motion.button>
            );
          })}
        </div>

        {/* Selected Technology Details Panel */}
        <div className="lg:col-span-5">
          <AnimatePresence mode="wait">
            <motion.div
              key={selectedTech.id}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2, ease: EASE_OUT }}
              data-selected-tech={selectedTech.id}
              className={`rounded-2xl border p-5 space-y-4 ${
                darkTheme
                  ? 'bg-[var(--qv-surface)] border-[var(--qv-border)] text-[var(--qv-text)]'
                  : 'bg-[#F6F1E2] border-[#243E32]/15 text-[#243E32]'
              }`}
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#244C3C] text-[#FBF8EE] flex items-center justify-center shrink-0">
                    <SelectedIcon className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-wider opacity-70">
                      {selectedTech.category}
                    </p>
                    <h3 className="font-display font-bold text-xl leading-tight">
                      {selectedTech.name}
                    </h3>
                  </div>
                </div>

                <span
                  className={`px-2.5 py-0.5 rounded-full border text-[11px] font-semibold ${
                    darkTheme
                      ? 'bg-[var(--qv-bg)] border-[var(--qv-border)] text-[var(--qv-text)]'
                      : usageMeta.cls
                  }`}
                >
                  {usageMeta.label}
                </span>
              </div>

              <div className="space-y-2 text-xs sm:text-sm">
                <p className="font-semibold">{selectedTech.purpose}</p>
                <p className={darkTheme ? 'text-[var(--qv-muted)]' : 'text-[#466155]'}>
                  {selectedTech.usage}
                </p>
              </div>

              {/* Associated Projects */}
              {relatedProjects.length > 0 && (
                <div className="pt-3 border-t border-current/10 space-y-2">
                  <p className="text-[11px] font-bold uppercase tracking-wider opacity-75">
                    Used in Selected Projects
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {relatedProjects.map((proj) => (
                      <button
                        key={proj.id ?? proj.slug}
                        type="button"
                        onClick={() => onSelectProject?.(proj)}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#244C3C] text-[#FBF8EE] text-xs font-semibold hover:bg-[#1a382c] transition-colors town-focus cursor-pointer"
                      >
                        <span>{proj.title}</span>
                        <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Associated Open-Source Contributions */}
              {relatedContributions.length > 0 && (
                <div className="pt-3 border-t border-current/10 space-y-2">
                  <p className="text-[11px] font-bold uppercase tracking-wider opacity-75">
                    Verified Open-Source Pull Requests
                  </p>
                  <ul className="space-y-1.5">
                    {relatedContributions.map((pr) => (
                      <li key={pr.id}>
                        <a
                          href={pr.prUrl}
                          target="_blank"
                          rel="noreferrer"
                          className={`flex items-center justify-between gap-2 rounded-lg px-2.5 py-1.5 text-xs border transition-colors ${
                            darkTheme
                              ? 'bg-[var(--qv-bg)] border-[var(--qv-border)] hover:border-[var(--qv-link)]'
                              : 'bg-[#FBF8EE] border-[#243E32]/12 hover:border-[#4164AD]'
                          }`}
                        >
                          <span className="inline-flex items-center gap-1.5 min-w-0">
                            <GitMerge className="w-3.5 h-3.5 text-purple-600 shrink-0" aria-hidden="true" />
                            <span className="font-mono font-semibold shrink-0">#{pr.prNumber}</span>
                            <span className="truncate">{pr.title}</span>
                          </span>
                          <ArrowUpRight className="w-3.5 h-3.5 shrink-0 opacity-70" aria-hidden="true" />
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
