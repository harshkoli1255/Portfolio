import React from 'react';
import { motion } from 'framer-motion';
import TechnologyDirectory from '../technologies/TechnologyDirectory';
import { EASE_OUT } from '../../experience/motionTokens';

export default function SkillsSection({
  projects = [],
  openSource = [],
  activeCategory = null,
  onSelectCategory,
  onSelectProject,
}) {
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
          <p className="text-xs font-semibold uppercase tracking-wider text-[#244C3C]">
            Engineering Workshop
          </p>
          <h2
            id="skills-heading"
            className="mt-1 font-display font-bold text-3xl sm:text-4xl text-[#243E32]"
          >
            Interactive Technology Directory
          </h2>
          <p className="mt-1.5 mb-5 text-sm sm:text-base text-[#466155] max-w-2xl">
            Select any technology to inspect how I use it across real projects and upstream
            open-source contributions.
          </p>

          <TechnologyDirectory
            projects={projects}
            openSource={openSource}
            activeCategory={activeCategory || 'All'}
            onSelectCategory={onSelectCategory}
            onSelectProject={onSelectProject}
          />
        </motion.div>
      </div>
    </section>
  );
}
