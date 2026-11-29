import React, { Suspense, lazy, useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MotionConfig } from 'framer-motion';
import { CHAPTERS } from './experience/ChapterRegistry';
import {
  computeChapterFloat,
  interpolateChapterCssColor,
  measureSectionAnchors,
  scrollToAnchorCinematic,
} from './experience/ScrollDirector';
import {
  computeQuickViewActiveIndex,
  getNavbarActivationOffset,
  measureQuickViewSections,
} from './experience/QuickViewScrollSpy';
import Navbar from './components/Navbar';
import TownMap from './components/TownMap';
import QuickViewPortfolio from './components/quickview/QuickViewPortfolio';
import CommandPalette from './components/quickview/CommandPalette';
import HeroSection from './components/HeroSection';

const ExperienceCanvas = lazy(() => import('./experience/ExperienceCanvas'));
import AboutSection from './components/sections/AboutSection';
import ProjectsSection from './components/sections/ProjectsSection';
import ProjectModal from './components/sections/ProjectModal';
import SkillsSection from './components/sections/SkillsSection';
import OpenSourceSection from './components/sections/OpenSourceSection';
import JourneySection from './components/sections/JourneySection';
import ContactSection from './components/sections/ContactSection';
import {
  getProfileData,
  getPublishedProjects,
  getOpenSourceData,
  getPublicContent,
} from './services/api';
import { normalizeProjectList } from './utils/dataNormalizers';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const [profile, setProfile] = useState(null);
  const [projects, setProjects] = useState([]);
  const [openSource, setOpenSource] = useState([]);
  const [publicContent, setPublicContent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeChapter, setActiveChapter] = useState(0);
  const [arrivedChapter, setArrivedChapter] = useState(null);
  const [displayBounds, setDisplayBounds] = useState(null);
  const [screenMinimized, setScreenMinimized] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);
  const [activeSkillCategory, setActiveSkillCategory] = useState(null);
  const [mailSent, setMailSent] = useState(false);
  const [mapOpen, setMapOpen] = useState(false);
  const [quickView, setQuickView] = useState(false);
  const [commandOpen, setCommandOpen] = useState(false);
  const [selectedSkill, setSelectedSkill] = useState(null);
  const [qvTheme, setQvTheme] = useState(() => {
    if (typeof window === 'undefined') return 'day';
    const saved = window.localStorage.getItem('qv-theme');
    if (saved === 'day' || saved === 'night') return saved;
    return window.matchMedia?.('(prefers-color-scheme: dark)').matches ? 'night' : 'day';
  });
  const [reducedMotion, setReducedMotion] = useState(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false
  );

  const rootRef = useRef(null);
  const mainRef = useRef(null);
  const sectionAnchorsRef = useRef(CHAPTERS.map((_, i) => i * 900));
  const chapterFloatRef = useRef(0);
  const lastChapterRef = useRef(0);
  const navLockRef = useRef(null);
  const quickViewRafRef = useRef(null);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = (e) => setReducedMotion(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCommandOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  // Backward-compatible redirect for legacy #blog links
  useEffect(() => {
    const handleHash = () => {
      if (window.location.hash === '#blog') {
        window.history.replaceState(null, '', '#journey');
        const el = document.querySelector('#journey');
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }
    };
    handleHash();
    window.addEventListener('hashchange', handleHash);
    return () => window.removeEventListener('hashchange', handleHash);
  }, []);

  const toggleQvTheme = useCallback(() => {
    setQvTheme((prev) => {
      const next = prev === 'day' ? 'night' : 'day';
      try {
        window.localStorage.setItem('qv-theme', next);
      } catch {
        // Storage unavailable
      }
      return next;
    });
  }, []);

  useEffect(() => {
    let active = true;
    async function loadData() {
      const [profRes, projRes, ossRes, contentRes] = await Promise.allSettled([
        getProfileData(),
        getPublishedProjects(),
        getOpenSourceData(),
        getPublicContent(),
      ]);

      if (!active) return;
      if (profRes.status === 'fulfilled') {
        setProfile(profRes.value?.profile || profRes.value || null);
      }
      if (projRes.status === 'fulfilled') {
        const list = projRes.value?.projects || projRes.value || [];
        setProjects(normalizeProjectList(Array.isArray(list) ? list : []));
      }
      if (ossRes.status === 'fulfilled') {
        setOpenSource(ossRes.value || []);
      }
      if (contentRes.status === 'fulfilled') {
        setPublicContent(contentRes.value?.content || contentRes.value || null);
      }
      setLoading(false);
    }
    loadData();
    return () => {
      active = false;
    };
  }, []);

  const clearNavLock = useCallback(() => {
    if (navLockRef.current?.timer) {
      clearTimeout(navLockRef.current.timer);
    }
    navLockRef.current = null;
  }, []);

  const handleQuickViewNavigate = useCallback(
    (anchor, e) => {
      if (e) e.preventDefault();

      const idx = CHAPTERS.findIndex((c) => c.anchor === anchor);
      if (idx === -1) return;

      if (!quickView) {
        if (window.location.hash !== `#${anchor}`) {
          window.history.pushState(null, '', `#${anchor}`);
        }
        scrollToAnchorCinematic(anchor, {
          currentChapter: lastChapterRef.current,
          reducedMotion,
        });
        return;
      }

      const offset = getNavbarActivationOffset(12);
      const targetEl = document.getElementById(anchor);
      const targetY =
        anchor === 'hero' || !targetEl
          ? 0
          : Math.max(0, Math.round(targetEl.getBoundingClientRect().top + window.scrollY - offset));

      clearNavLock();
      lastChapterRef.current = idx;
      setActiveChapter(idx);

      if (window.location.hash !== `#${anchor}`) {
        window.history.pushState(null, '', `#${anchor}`);
      }

      const timer = setTimeout(() => {
        navLockRef.current = null;
      }, 900);
      navLockRef.current = { targetY, timer };

      window.scrollTo({
        top: targetY,
        behavior: reducedMotion ? 'instant' : 'smooth',
      });
    },
    [quickView, reducedMotion, clearNavLock]
  );

  const syncQuickViewSpy = useCallback(() => {
    const offset = getNavbarActivationOffset(12);
    document.documentElement.style.scrollPaddingTop = `${offset}px`;

    if (navLockRef.current) {
      if (Math.abs(window.scrollY - navLockRef.current.targetY) <= 4) {
        clearNavLock();
      } else {
        return;
      }
    }

    const sections = measureQuickViewSections(CHAPTERS.map((c) => c.anchor));
    const activationY = getNavbarActivationOffset(28);
    const nextIdx = computeQuickViewActiveIndex({
      sections,
      activationY,
      scrollY: window.scrollY,
      innerHeight: window.innerHeight,
      scrollHeight: document.documentElement.scrollHeight,
    });

    if (nextIdx !== lastChapterRef.current || !window.location.hash) {
      lastChapterRef.current = nextIdx;
      setActiveChapter(nextIdx);
      const nextHash = `#${CHAPTERS[nextIdx].anchor}`;
      if (window.location.hash !== nextHash) {
        window.history.replaceState(null, '', nextHash);
      }
    }
  }, [clearNavLock]);

  const scheduleQuickViewSpy = useCallback(() => {
    if (quickViewRafRef.current) return;
    quickViewRafRef.current = window.requestAnimationFrame(() => {
      quickViewRafRef.current = null;
      syncQuickViewSpy();
    });
  }, [syncQuickViewSpy]);

  const syncScrollState = useCallback(() => {
    if (quickView) return;
    const f = computeChapterFloat(window.scrollY, sectionAnchorsRef.current);
    chapterFloatRef.current = f;

    if (rootRef.current) {
      rootRef.current.style.backgroundColor = interpolateChapterCssColor(f);
    }

    const rounded = Math.round(f);
    if (rounded !== lastChapterRef.current) {
      lastChapterRef.current = rounded;
      setActiveChapter(rounded);
    }
  }, [quickView]);

  const remeasure = useCallback(() => {
    if (quickView) {
      scheduleQuickViewSpy();
      return;
    }
    sectionAnchorsRef.current = measureSectionAnchors(mainRef.current);
    syncScrollState();
    ScrollTrigger.refresh();
  }, [quickView, scheduleQuickViewSpy, syncScrollState]);

  useEffect(() => {
    if (!mainRef.current) return;

    if (quickView) {
      clearNavLock();
      syncQuickViewSpy();

      const onUserInterrupt = () => clearNavLock();
      window.addEventListener('scroll', scheduleQuickViewSpy, { passive: true });
      window.addEventListener('resize', scheduleQuickViewSpy, { passive: true });
      window.addEventListener('wheel', onUserInterrupt, { passive: true });
      window.addEventListener('touchmove', onUserInterrupt, { passive: true });

      let ro = null;
      if (typeof ResizeObserver !== 'undefined') {
        ro = new ResizeObserver(() => scheduleQuickViewSpy());
        ro.observe(mainRef.current);
        const headerEl = document.querySelector('header');
        if (headerEl) ro.observe(headerEl);
      }

      if (document.fonts && document.fonts.ready) {
        document.fonts.ready.then(scheduleQuickViewSpy);
      }

      return () => {
        clearNavLock();
        if (quickViewRafRef.current) {
          window.cancelAnimationFrame(quickViewRafRef.current);
          quickViewRafRef.current = null;
        }
        document.documentElement.style.scrollPaddingTop = '';
        window.removeEventListener('scroll', scheduleQuickViewSpy);
        window.removeEventListener('resize', scheduleQuickViewSpy);
        window.removeEventListener('wheel', onUserInterrupt);
        window.removeEventListener('touchmove', onUserInterrupt);
        if (ro) ro.disconnect();
      };
    }

    remeasure();

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: mainRef.current,
        start: 'top top',
        end: 'bottom bottom',
        scrub: 1.35,
        onUpdate: () => syncScrollState(),
      });
    }, mainRef);

    window.addEventListener('scroll', syncScrollState, { passive: true });
    window.addEventListener('resize', remeasure, { passive: true });

    let ro = null;
    if (typeof ResizeObserver !== 'undefined' && mainRef.current) {
      ro = new ResizeObserver(() => remeasure());
      ro.observe(mainRef.current);
    }

    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(remeasure);
    }

    return () => {
      if (ctx) ctx.revert();
      window.removeEventListener('scroll', syncScrollState);
      window.removeEventListener('resize', remeasure);
      if (ro) ro.disconnect();
    };
  }, [quickView, remeasure, syncScrollState, syncQuickViewSpy, scheduleQuickViewSpy, clearNavLock, loading]);

  const skills = publicContent?.skills || [];
  const ossCount = Array.isArray(openSource?.contributions)
    ? openSource.contributions.length
    : Array.isArray(openSource)
      ? openSource.length
      : 0;

  return (
    <MotionConfig reducedMotion="user">
      <div
        ref={rootRef}
        className="relative min-h-screen text-[#243E32]"
        style={{ backgroundColor: CHAPTERS[0].bgColor }}
      >
        {!quickView && (
          <Suspense fallback={null}>
            <ExperienceCanvas
              activeChapter={activeChapter}
              arrivedChapter={arrivedChapter}
              onArrivedChapterChange={(ch) => {
                setArrivedChapter(ch);
                setScreenMinimized(false);
              }}
              onDisplayBoundsChange={setDisplayBounds}
              chapterFloatRef={chapterFloatRef}
              profile={profile}
              publicContent={publicContent}
              projects={projects}
              skills={skills}
              openSource={openSource}
              loading={loading}
              activeSkillCategory={activeSkillCategory}
              mailSent={mailSent}
              onSelectProject={setSelectedProject}
              onSelectSkillCategory={setActiveSkillCategory}
              onFilterChange={remeasure}
              onMailSent={() => setMailSent(true)}
              reducedMotion={reducedMotion}
            />
          </Suspense>
        )}

        <Navbar
          activeChapter={activeChapter}
          resumeUrl={profile?.resume_url || ''}
          mapOpen={mapOpen}
          onToggleMap={() => setMapOpen((prev) => !prev)}
          quickView={quickView}
          onToggleQuickView={() => {
            setQuickView((prev) => !prev);
            setMapOpen(false);
            setArrivedChapter(null);
            window.scrollTo({ top: 0, behavior: 'instant' });
          }}
          theme={qvTheme}
          onToggleTheme={toggleQvTheme}
          onOpenCommandPalette={() => setCommandOpen(true)}
          onNavigateAnchor={handleQuickViewNavigate}
        />
        <TownMap
          open={mapOpen && !quickView}
          activeChapter={activeChapter}
          arrivedChapter={arrivedChapter}
          onClose={() => setMapOpen(false)}
        />

        {/* In Quick View, render the dedicated editorial portfolio; in Explore Town, render the 3D world + scroll anchors */}
        <main ref={mainRef} className={`relative z-10 overflow-x-clip ${quickView ? 'pointer-events-auto' : 'pointer-events-none'}`}>
          {quickView ? (
            <QuickViewPortfolio
              profile={profile}
              publicContent={publicContent}
              projects={projects}
              skills={skills}
              openSource={openSource}
              loading={loading}
              theme={qvTheme}
              reducedMotion={reducedMotion}
              selectedSkill={selectedSkill}
              onSelectSkill={setSelectedSkill}
              onSelectProject={setSelectedProject}
              onExploreTown={() => {
                setQuickView(false);
                window.scrollTo({ top: 0, behavior: 'instant' });
              }}
              onMailSent={() => setMailSent(true)}
            />
          ) : (
            <>
              <div className="pointer-events-none">
                <HeroSection profile={profile} />
              </div>

              <div className="hidden lg:block">
                {CHAPTERS.filter((c) => c.id !== 'hero').map((ch) => (
                  <section
                    key={ch.id}
                    id={ch.anchor}
                    data-chapter={ch.id}
                    aria-label={ch.district}
                    className="min-h-[220svh] w-full pointer-events-none"
                  />
                ))}
              </div>

              <div className="lg:hidden pointer-events-auto">
                <AboutSection
                  profile={profile}
                  publicContent={publicContent}
                  projectCount={projects.length}
                  ossCount={ossCount}
                />
                <ProjectsSection
                  projects={projects}
                  loading={loading}
                  onSelectProject={setSelectedProject}
                  onFilterChange={remeasure}
                />
                <SkillsSection
                  skills={skills}
                  projects={projects}
                  activeCategory={activeSkillCategory}
                  onSelectCategory={setActiveSkillCategory}
                  onSelectProject={setSelectedProject}
                />
                <OpenSourceSection openSource={openSource} loading={loading} />
                <JourneySection publicContent={publicContent} />
                <ContactSection profile={profile} onMailSent={() => setMailSent(true)} />
              </div>
            </>
          )}
        </main>

        <ProjectModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />

        <CommandPalette
          open={commandOpen}
          onClose={() => setCommandOpen(false)}
          projects={projects}
          skills={skills}
          openSource={openSource}
          profile={profile}
          quickView={quickView}
          theme={qvTheme}
          onToggleTheme={toggleQvTheme}
          onToggleMode={() => {
            setQuickView((prev) => !prev);
            setMapOpen(false);
            setArrivedChapter(null);
            window.scrollTo({ top: 0, behavior: 'instant' });
          }}
          onSelectProject={setSelectedProject}
          onSelectSkill={setSelectedSkill}
          onNavigateSection={(anchor) => {
            const els = Array.from(document.querySelectorAll(`#${anchor}`));
            const vis = els.find((el) => el.getBoundingClientRect().height > 0) || els[0];
            if (vis) vis.scrollIntoView({ behavior: 'smooth' });
          }}
        />
      </div>
    </MotionConfig>
  );
}
