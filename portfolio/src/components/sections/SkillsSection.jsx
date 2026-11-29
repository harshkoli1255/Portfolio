import React, { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Code2, Server, Cpu, Layers, ArrowUpRight } from 'lucide-react';
import { normalizeSkills } from '../../utils/dataNormalizers';
import { EASE_OUT } from '../../experience/motionTokens';

function getCategoryIcon(category) {
  const lower = String(category || '').toLowerCase();
  if (lower.includes('front') || lower.includes('creative') || lower.includes('ui')) return Code2;
  if (lower.includes('back') || lower.includes('system') || lower.includes('infra')) return Server;
  if (lower.includes('ai') || lower.includes('ml') || lower.includes('arch')) return Cpu;
  return Layers;
}

export default function SkillsSection({
  skills = [],
  projects = [],
  activeCategory = null,
  onSelectCategory,
  onSelectProject,
}) {
  const [selectedSkill, setSelectedSkill] = useState(null);
  const groupedSkills = useMemo(() => normalizeSkills(skills), [skills]);

  const relatedProjects = useMemo(() => {
    if (!selectedSkill || !Array.isArray(projects)) return [];
    const tokens = selectedSkill.name
      .toLowerCase()
      .split(/[\s/&,+]+/)
      .filter((t) => t.length >= 2);
    return projects.filter((p) => {
      const haystack = `${p.title || ''} ${p.category || ''} ${(p.tags || []).join(' ')} ${p.description || ''}`.toLowerCase();
      return tokens.some((t) => haystack.includes(t));
    });
  }, [selectedSkill, projects]);

  return (
    <section
      id="skills"
      data-chapter="skills"
      aria-labelledby="skills-heading"
      className="relative z-10 py-24 sm:py-32 px-5 sm:px-8 lg:px-12 scroll-mt-24"
    >
      <div className="max-w-7xl mx-auto w-full">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.26, ease: EASE_OUT }}
          className="town-surface p-6 sm:p-8"
        >
          <p className="text-xs font-semibold tracking-wide text-[#244C3C]">
            Engineering Workshop
          </p>
          <h2
            id="skills-heading"
            className="mt-1 font-display font-bold text-3xl sm:text-4xl text-[#243E32]"
          >
            Interactive Technology Directory
          </h2>
          <p className="mt-1.5 text-sm sm:text-base text-[#466155] max-w-2xl">
            Select any technology to inspect its category and related projects.
          </p>

          {groupedSkills.length === 0 ? (
            <p className="mt-6 text-sm text-[#466155]">
              Technical skills directory will appear here once configured.
            </p>
          ) : (
            <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
              {groupedSkills.map((group) => {
                const isSelected = activeCategory === group.category;
                const CategoryIcon = getCategoryIcon(group.category);
                return (
                  <div
                    key={group.category}
                    className={`rounded-2xl border p-4 sm:p-5 transition-colors ${
                      isSelected
                        ? 'bg-[#244C3C]/8 border-[#244C3C]'
                        : 'bg-[#EEF5EA]/85 border-[#244C3C]/14'
                    }`}
                  >
                    <button
                      type="button"
                      aria-pressed={isSelected}
                      onClick={() =>
                        onSelectCategory?.(isSelected ? null : group.category)
                      }
                      className="w-full text-left font-display font-bold text-sm text-[#244C3C] pb-3 border-b border-[#243E32]/10 flex items-center gap-2 cursor-pointer town-focus rounded"
                    >
                      <CategoryIcon className="w-4 h-4 text-[#244C3C] shrink-0" aria-hidden="true" />
                      <span>{group.category}</span>
                    </button>

                    <ul className="mt-3 space-y-2">
                      {group.items.map((skill) => {
                        const isSkillSelected = selectedSkill?.id === skill.id;
                        return (
                          <li key={skill.id}>
                            <button
                              type="button"
                              aria-pressed={isSkillSelected}
                              onClick={() =>
                                setSelectedSkill(
                                  isSkillSelected
                                    ? null
                                    : { ...skill, category: group.category }
                                )
                              }
                              className={`w-full text-left px-3 py-2 rounded-xl text-sm font-medium flex items-center justify-between gap-2 transition-colors cursor-pointer town-focus ${
                                isSkillSelected
                                  ? 'bg-[#244C3C] text-[#FBF8EE]'
                                  : 'bg-[#FBF8EE]/80 text-[#243E32] hover:bg-[#FBF8EE] border border-[#243E32]/10'
                              }`}
                            >
                              <span>{skill.name}</span>
                              <span
                                aria-hidden="true"
                                className={`w-1.5 h-1.5 rounded-full shrink-0 ${
                                  isSkillSelected ? 'bg-[#9CCB81]' : 'bg-[#D45A45]'
                                }`}
                              />
                            </button>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                );
              })}
            </div>
          )}

          <AnimatePresence>
            {selectedSkill && (
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 6 }}
                transition={{ duration: 0.2, ease: EASE_OUT }}
                className="mt-5 rounded-2xl bg-[#F6F1E2] border border-[#244C3C]/20 p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div>
                  <p className="text-xs font-semibold text-[#244C3C]">
                    {selectedSkill.category}
                  </p>
                  <p className="font-display font-bold text-lg text-[#243E32]">
                    {selectedSkill.name}
                  </p>
                  <p className="text-xs text-[#466155] mt-0.5">
                    {relatedProjects.length > 0
                      ? `Used in ${relatedProjects.length} featured ${relatedProjects.length === 1 ? 'project' : 'projects'}:`
                      : 'Core capability across portfolio architecture.'}
                  </p>
                </div>

                {relatedProjects.length > 0 && (
                  <div className="flex flex-wrap gap-2">
                    {relatedProjects.map((proj) => (
                      <button
                        key={proj.id}
                        type="button"
                        onClick={() => onSelectProject?.(proj)}
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-[#244C3C] text-[#FBF8EE] text-xs font-semibold hover:bg-[#1a382c] transition-colors cursor-pointer town-focus"
                      >
                        <span>{proj.title}</span>
                        <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
                      </button>
                    ))}
                  </div>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
