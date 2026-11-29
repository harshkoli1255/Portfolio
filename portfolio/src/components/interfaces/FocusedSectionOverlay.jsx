import React, { useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Minimize2, Maximize2, ArrowLeft } from 'lucide-react';
import AboutSection from '../sections/AboutSection';
import ProjectsSection from '../sections/ProjectsSection';
import SkillsSection from '../sections/SkillsSection';
import OpenSourceSection from '../sections/OpenSourceSection';
import BlogSection from '../sections/BlogSection';
import ContactSection from '../sections/ContactSection';

/* ─── Chapter Metadata ────────────────────────────────────────────────────── */
const CHAPTER_META = {
  1: {
    label: 'Developer Cottage',
    index: '01 / 06',
    accent: '#D45A45',
    bg: 'from-[#FBF8EE] via-[#F6F1E2] to-[#EDE8D4]',
    dot: '#D45A45',
  },
  2: {
    label: 'Software Studio',
    index: '02 / 06',
    accent: '#4164AD',
    bg: 'from-[#F4F7FC] via-[#EEF2F9] to-[#E6ECF7]',
    dot: '#4164AD',
  },
  3: {
    label: 'Engineering Workshop',
    index: '03 / 06',
    accent: '#244C3C',
    bg: 'from-[#F2F8F5] via-[#EBF4EF] to-[#DCF0E6]',
    dot: '#244C3C',
  },
  4: {
    label: 'Collaboration HQ',
    index: '04 / 06',
    accent: '#8B5CF6',
    bg: 'from-[#F7F4FE] via-[#F0ECFD] to-[#E8E0FB]',
    dot: '#8B5CF6',
  },
  5: {
    label: 'Town Library',
    index: '05 / 06',
    accent: '#B45309',
    bg: 'from-[#FDF8F0] via-[#FAF2E4] to-[#F4E8C8]',
    dot: '#B45309',
  },
  6: {
    label: 'Town Post Office',
    index: '06 / 06',
    accent: '#D45A45',
    bg: 'from-[#FBF8EE] via-[#F9F3E6] to-[#F4EDD5]',
    dot: '#D45A45',
  },
};

const NEXT_ACTIONS = {
  1: { anchor: 'work', label: 'Continue to Work →' },
  2: { anchor: 'skills', label: 'Continue to Skills →' },
  3: { anchor: 'open-source', label: 'Explore Open Source →' },
  4: { anchor: 'blog', label: 'Visit the Library →' },
  5: { anchor: 'contact', label: 'Continue to Contact →' },
  6: { anchor: 'hero', label: '↑ Back to Town Overview' },
};

/* ─── Cinematic transition variants ──────────────────────────────────────── */
// Grows from a small centred rect (mimicking the physical screen in 3D) to full viewport
const OVERLAY_VARIANTS = {
  hidden: {
    opacity: 0,
    scale: 0.82,
    y: 24,
    borderRadius: '20px',
  },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    borderRadius: '0px',
    transition: {
      duration: 0.52,
      ease: [0.22, 1, 0.36, 1],
      opacity: { duration: 0.28 },
    },
  },
  exit: {
    opacity: 0,
    scale: 0.88,
    y: 16,
    borderRadius: '16px',
    transition: {
      duration: 0.32,
      ease: [0.4, 0, 0.6, 1],
    },
  },
};

// Header slides down
const HEADER_VARIANTS = {
  hidden: { opacity: 0, y: -12 },
  visible: { opacity: 1, y: 0, transition: { delay: 0.18, duration: 0.3, ease: [0.22, 1, 0.36, 1] } },
  exit: { opacity: 0, y: -8, transition: { duration: 0.16 } },
};

// Content fades in with a gentle upward drift
const CONTENT_VARIANTS = {
  hidden: { opacity: 0, y: 18 },
  visible: { opacity: 1, y: 0, transition: { delay: 0.26, duration: 0.4, ease: [0.22, 1, 0.36, 1] } },
  exit: { opacity: 0, transition: { duration: 0.14 } },
};

/* ─── Scanline / vignette overlay for screen feel ───────────────────────── */
function ScreenVignette() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0"
      style={{
        background:
          'radial-gradient(ellipse at center, transparent 60%, rgba(36,62,50,0.07) 100%)',
      }}
    />
  );
}

/* ─── Main Component ─────────────────────────────────────────────────────── */
export default function FocusedSectionOverlay({
  arrivedChapter,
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
  const bodyRef = useRef(null);
  const isVisible = arrivedChapter >= 1 && arrivedChapter <= 6 && !minimized;
  const meta = CHAPTER_META[arrivedChapter] || CHAPTER_META[1];

  const ossCount = Array.isArray(openSource?.contributions)
    ? openSource.contributions.length
    : Array.isArray(openSource)
      ? openSource.length
      : 0;

  // Reset scroll when chapter changes
  useEffect(() => {
    if (bodyRef.current) {
      bodyRef.current.scrollTop = 0;
    }
  }, [arrivedChapter]);

  // Lock body scroll while overlay is open
  useEffect(() => {
    if (isVisible) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isVisible]);

  // Keyboard: Escape → minimize
  useEffect(() => {
    const handler = (e) => {
      if (e.key === 'Escape' && isVisible && onToggleMinimize) {
        onToggleMinimize();
      }
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [isVisible, onToggleMinimize]);

  return (
    <>
      {/* ── Fullscreen Overlay (all viewports) ─────────────────────────── */}
      {/* z-50 sits above the navbar (z-40) */}
      <div className="fixed inset-0 z-50 pointer-events-none">
        <AnimatePresence mode="wait">
          {isVisible && (
            <motion.div
              key={arrivedChapter}
              variants={OVERLAY_VARIANTS}
              initial="hidden"
              animate="visible"
              exit="exit"
              className="pointer-events-auto fixed inset-0 overflow-hidden flex flex-col"
              style={{
                background: 'white', // overridden by gradient below
              }}
            >
              {/* Background gradient tinted per building */}
              <div
                aria-hidden="true"
                className={`absolute inset-0 bg-gradient-to-b ${meta.bg} -z-0`}
              />
              <ScreenVignette />

              {/* Mobile top pull indicator */}
              <div className="sm:hidden flex justify-center pt-2 pb-1 bg-white/70 backdrop-blur-md">
                <div className="w-10 h-1 rounded-full bg-black/20" />
              </div>

              {/* ── macOS-style Window Header Bar ───────────────────── */}
              <motion.header
                variants={HEADER_VARIANTS}
                initial="hidden"
                animate="visible"
                exit="exit"
                className="relative z-10 shrink-0 flex items-center justify-between gap-3 px-4 py-3 sm:px-6 sm:py-3.5 border-b border-black/[0.07]"
                style={{
                  background: 'rgba(255,255,255,0.72)',
                  backdropFilter: 'blur(20px) saturate(1.4)',
                  WebkitBackdropFilter: 'blur(20px) saturate(1.4)',
                }}
              >
                {/* Left — traffic lights + chapter label */}
                <div className="flex items-center gap-3 min-w-0">
                  <div className="flex items-center gap-1.5" aria-hidden="true">
                    <button
                      type="button"
                      tabIndex={-1}
                      onClick={onToggleMinimize}
                      title="Return to 3D Room"
                      className="w-3 h-3 rounded-full bg-[#D45A45] hover:bg-[#c0392b] transition-colors cursor-pointer focus:outline-none group relative"
                    >
                      <span className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 text-[8px] leading-none text-[#6b1a10] font-bold">×</span>
                    </button>
                    <span className="w-3 h-3 rounded-full bg-[#FBE1A0]" />
                    <span className="w-3 h-3 rounded-full bg-[#9CCB81]" />
                  </div>
                  <div className="flex items-center gap-2 ml-1 min-w-0">
                    <span
                      className="hidden sm:block w-2 h-2 rounded-full shrink-0"
                      style={{ background: meta.accent }}
                      aria-hidden="true"
                    />
                    <span className="text-xs font-semibold text-[#243E32]/60 tracking-wide uppercase shrink-0">
                      {meta.index}
                    </span>
                    <span className="text-sm font-bold text-[#243E32] truncate">
                      {meta.label}
                    </span>
                  </div>
                </div>

                {/* Centre — tab strip (visual only) */}
                <div className="hidden xl:flex items-center gap-1 absolute left-1/2 -translate-x-1/2">
                  {Object.entries(CHAPTER_META).map(([ch, m]) => (
                    <span
                      key={ch}
                      className="w-1.5 h-1.5 rounded-full transition-all"
                      style={{
                        background: Number(ch) === arrivedChapter ? meta.accent : 'rgba(36,62,50,0.18)',
                        transform: Number(ch) === arrivedChapter ? 'scale(1.5)' : 'scale(1)',
                      }}
                      aria-hidden="true"
                    />
                  ))}
                </div>

                {/* Right — action buttons */}
                <div className="flex items-center gap-2 shrink-0">
                  <span className="hidden md:block text-[11px] text-[#466155]/70 font-medium">
                    Press <kbd className="px-1 py-0.5 rounded bg-black/[0.06] font-mono">Esc</kbd> to exit
                  </span>
                  <button
                    type="button"
                    onClick={onToggleMinimize}
                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#244C3C]/40"
                    style={{
                      background: `${meta.accent}18`,
                      color: meta.accent,
                    }}
                    onMouseEnter={e => { e.currentTarget.style.background = `${meta.accent}28`; }}
                    onMouseLeave={e => { e.currentTarget.style.background = `${meta.accent}18`; }}
                  >
                    <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>View 3D Room</span>
                  </button>
                </div>
              </motion.header>

              {/* ── Scrollable Section Body ──────────────────────────── */}
              <motion.div
                variants={CONTENT_VARIANTS}
                initial="hidden"
                animate="visible"
                exit="exit"
                ref={bodyRef}
                className="relative z-10 flex-1 overflow-y-auto focused-section-body"
              >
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
              </motion.div>

              {/* ── Bottom Status Bar ────────────────────────────────── */}
              <motion.footer
                variants={HEADER_VARIANTS}
                initial="hidden"
                animate="visible"
                exit="exit"
                className="relative z-10 shrink-0 flex items-center justify-between gap-4 px-6 py-2.5 border-t border-black/[0.06] text-xs"
                style={{
                  background: 'rgba(255,255,255,0.72)',
                  backdropFilter: 'blur(20px)',
                  WebkitBackdropFilter: 'blur(20px)',
                }}
              >
                <span className="text-[#466155]/60 font-medium">
                  Scroll to explore · Tiny Tech Town
                </span>
                {NEXT_ACTIONS[arrivedChapter] && (
                  <a
                    href={`#${NEXT_ACTIONS[arrivedChapter].anchor}`}
                    onClick={onToggleMinimize}
                    className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-[#FBF8EE] text-[11px] font-semibold transition-all hover:opacity-90 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-1"
                    style={{ background: meta.accent }}
                  >
                    {NEXT_ACTIONS[arrivedChapter].label}
                  </a>
                )}
              </motion.footer>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* ── Restore pill when minimised ───────────────────────────────────── */}
      <AnimatePresence>
        {arrivedChapter >= 1 && arrivedChapter <= 6 && minimized && (
          <motion.div
            key="restore-pill"
            initial={{ opacity: 0, y: 12, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.9 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 pointer-events-auto"
          >
            <button
              type="button"
              onClick={onToggleMinimize}
              className="flex items-center gap-2 px-5 py-2.5 rounded-full shadow-xl text-[#FBF8EE] text-xs font-semibold transition-all hover:scale-105 active:scale-95 cursor-pointer"
              style={{
                background: CHAPTER_META[arrivedChapter]?.accent || '#244C3C',
                boxShadow: `0 8px 32px ${CHAPTER_META[arrivedChapter]?.accent || '#244C3C'}55`,
              }}
            >
              <Maximize2 className="w-3.5 h-3.5" aria-hidden="true" />
              Open {CHAPTER_META[arrivedChapter]?.label}
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
