import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Minimize2 } from 'lucide-react';
import AboutSection from '../sections/AboutSection';
import ProjectsSection from '../sections/ProjectsSection';
import SkillsSection from '../sections/SkillsSection';
import OpenSourceSection from '../sections/OpenSourceSection';
import BlogSection from '../sections/BlogSection';
import ContactSection from '../sections/ContactSection';
import { EASE_OUT } from '../../experience/motionTokens';

const CHAPTER_LABELS = {
  1: '01 / 06 — Developer Cottage',
  2: '02 / 06 — Software Studio',
  3: '03 / 06 — Engineering Workshop',
  4: '04 / 06 — Collaboration HQ',
  5: '05 / 06 — Town Library',
  6: '06 / 06 — Town Post Office',
};

const NEXT_ACTIONS = {
  1: { anchor: 'work', label: 'Continue to Work' },
  2: { anchor: 'skills', label: 'Continue to Skills' },
  3: { anchor: 'open-source', label: 'Explore Open Source' },
  4: { anchor: 'blog', label: 'Visit the Library' },
  5: { anchor: 'contact', label: 'Continue to Contact' },
  6: { anchor: 'hero', label: 'Back to Town Overview' },
};

export default function FocusedSectionOverlay({
  arrivedChapter,
  displayBounds = null,
  minimized = false,
  onToggleMinimize,
  profile,
  publicContent,
  projects = [],
  skills = [],
  openSource = [],
  loading = false,
  activeSkillCategory = null,
  onSelectSkillCategory,
  onSelectProject,
  onFilterChange,
  onMailSent,
}) {
  const isVisible = arrivedChapter >= 1 && arrivedChapter <= 6 && !minimized;
  const hasProjectedBounds =
    displayBounds && displayBounds.width > 240 && displayBounds.height > 200;

  const ossCount = Array.isArray(openSource?.contributions)
    ? openSource.contributions.length
    : Array.isArray(openSource)
      ? openSource.length
      : 0;

  return (
    <div className="hidden lg:block fixed inset-0 z-20 pointer-events-none">
      <AnimatePresence mode="wait">
        {isVisible && (
          <motion.div
            key={arrivedChapter}
            initial={{ opacity: 0, scale: 0.975 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.985 }}
            transition={{ duration: 0.32, ease: EASE_OUT }}
            style={
              hasProjectedBounds
                ? {
                    position: 'fixed',
                    left: `${displayBounds.left}px`,
                    top: `${displayBounds.top}px`,
                    width: `${displayBounds.width}px`,
                    height: `${displayBounds.height}px`,
                  }
                : {
                    position: 'fixed',
                    left: '2.5rem',
                    right: '2.5rem',
                    top: '5rem',
                    bottom: '1.5rem',
                  }
            }
            className="pointer-events-auto rounded-lg bg-[#FBF8EE] border border-[#243E32]/20 shadow-[0_24px_64px_rgba(36,62,50,0.22)] flex flex-col overflow-hidden"
          >
            {/* Monitor / Display Frame Header */}
            <div className="px-6 py-3 bg-[#F6F1E2] border-b border-[#243E32]/12 flex items-center justify-between gap-4 shrink-0">
              <div className="flex items-center gap-2.5">
                <span className="w-2.5 h-2.5 rounded-full bg-[#D45A45]" aria-hidden="true" />
                <span className="w-2.5 h-2.5 rounded-full bg-[#FBE1A0]" aria-hidden="true" />
                <span className="w-2.5 h-2.5 rounded-full bg-[#9CCB81]" aria-hidden="true" />
                <span className="ml-2 font-display font-bold text-sm text-[#243E32]">
                  {CHAPTER_LABELS[arrivedChapter]}
                </span>
              </div>

              <button
                type="button"
                onClick={onToggleMinimize}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#243E32]/8 hover:bg-[#243E32]/15 text-xs font-semibold text-[#243E32] transition-colors town-focus cursor-pointer"
              >
                <Minimize2 className="w-3.5 h-3.5" aria-hidden="true" />
                <span>View 3D Room</span>
              </button>
            </div>

            {/* Presentable Full-Page Section Body */}
            <div className="flex-1 overflow-y-auto focused-section-body">
              {arrivedChapter === 1 && (
                <AboutSection
                  profile={profile}
                  publicContent={publicContent}
                  projectCount={projects.length}
                  ossCount={ossCount}
                />
              )}
              {arrivedChapter === 2 && (
                <ProjectsSection
                  projects={projects}
                  loading={loading}
                  onSelectProject={onSelectProject}
                  onFilterChange={onFilterChange}
                />
              )}
              {arrivedChapter === 3 && (
                <SkillsSection
                  skills={skills}
                  projects={projects}
                  activeCategory={activeSkillCategory}
                  onSelectCategory={onSelectSkillCategory}
                  onSelectProject={onSelectProject}
                />
              )}
              {arrivedChapter === 4 && (
                <OpenSourceSection openSource={openSource} loading={loading} />
              )}
              {arrivedChapter === 5 && (
                <BlogSection publicContent={publicContent} profile={profile} />
              )}
              {arrivedChapter === 6 && (
                <ContactSection profile={profile} onMailSent={onMailSent} />
              )}
            </div>

            {NEXT_ACTIONS[arrivedChapter] && (
              <div className="px-6 py-2.5 bg-[#F6F1E2] border-t border-[#243E32]/12 flex items-center justify-between gap-4 text-xs shrink-0">
                <span className="text-[#466155] font-medium hidden sm:inline">
                  Scroll or use navigation to exit room
                </span>
                <a
                  href={`#${NEXT_ACTIONS[arrivedChapter].anchor}`}
                  className="ml-auto inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[#244C3C] text-[#FBF8EE] font-semibold hover:bg-[#1a382c] transition-colors town-focus"
                >
                  <span>{NEXT_ACTIONS[arrivedChapter].label}</span>
                  <span aria-hidden="true">{arrivedChapter === 6 ? '↑' : '→'}</span>
                </a>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Restore button if user minimized to inspect the 3D room */}
      {arrivedChapter >= 1 && arrivedChapter <= 6 && minimized && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 pointer-events-auto">
          <button
            type="button"
            onClick={onToggleMinimize}
            className="px-5 py-2.5 rounded-full bg-[#244C3C] text-[#FBF8EE] text-xs font-semibold shadow-lg hover:bg-[#243E32] transition-colors town-focus cursor-pointer"
          >
            Open {CHAPTER_LABELS[arrivedChapter]}
          </button>
        </div>
      )}
    </div>
  );
}
