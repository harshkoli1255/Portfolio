import React, { useState, useEffect, useRef, Suspense, lazy } from 'react';
import MinecraftHUD from './components/MinecraftHUD';
import MinecraftHotbar from './components/MinecraftHotbar';
import MinecraftAdvancement from './components/MinecraftAdvancement';
import Hero from './components/Hero';
import AboutSection from './components/AboutSection';
import Projects from './components/Projects';
import ProjectModal from './components/ProjectModal';
import OpenSourceSection from './components/OpenSourceSection';
import SkillsRadar from './components/SkillsRadar';
import EducationAchievements from './components/EducationAchievements';
import ExperienceTimeline from './components/ExperienceTimeline';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import WorldControls from './components/WorldControls';
import TerminalConsole from './components/TerminalConsole';
import { getPublishedProjects, getProfileData, getOpenSourceData, getPublicContent } from './services/api';
import { Loader2, AlertCircle, RefreshCw } from 'lucide-react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

const WorldCanvas = lazy(() => import('./components/three/WorldCanvas'));

gsap.registerPlugin(ScrollTrigger);

// Minecraft Biome Background Ambience
const BIOME_COLORS = {
  hero: '#13151F',        // Overworld Night Sky
  about: '#181520',       // Dark Oak Library
  projects: '#10151E',    // Deepslate Diamond Mine
  opensource: '#1A1016',  // Nether Fortress & Redstone Core
  skills: '#151124',      // Enchantment Room & Amethyst Geode
  experience: '#141720',  // Mountain Stronghold
  contact: '#0E1719',     // Ender Beacon Portal
};

export default function App() {
  const [projects, setProjects] = useState([]);
  const [profileData, setProfileData] = useState(null);
  const [openSourceData, setOpenSourceData] = useState(null);
  const [contentData, setContentData] = useState(null);
  const [selectedProject, setSelectedProject] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // 3D Scene scroll & world mode state
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeChapter, setActiveChapter] = useState(0);
  const [exploreMode, setExploreMode] = useState(false);
  const [terminalOpen, setTerminalOpen] = useState(false);
  const [isNight, setIsNight] = useState(() => {
    try {
      const saved = localStorage.getItem('commitcraft_night');
      return saved === null ? true : saved === 'true';
    } catch {
      return true;
    }
  });
  const [quality, setQuality] = useState(() => {
    try {
      return localStorage.getItem('commitcraft_quality') || 'balanced';
    } catch {
      return 'balanced';
    }
  });

  const handleToggleNight = (next) => {
    setIsNight(next);
    try { localStorage.setItem('commitcraft_night', String(next)); } catch {}
  };

  const handleChangeQuality = (next) => {
    setQuality(next);
    try { localStorage.setItem('commitcraft_quality', next); } catch {}
  };

  const containerRef = useRef(null);

  const loadData = async () => {
    setLoading(true);
    setError(null);
    try {
      const [projData, profData, osData, contData] = await Promise.all([
        getPublishedProjects(),
        getProfileData(),
        getOpenSourceData().catch(() => ({ contributions: [], stats: {} })),
        getPublicContent().catch(() => ({}))
      ]);
      setProjects(projData);
      setProfileData(profData);
      setOpenSourceData(osData);
      setContentData(contData);
    } catch (err) {
      console.error('Failed to load portfolio data:', err);
      setError(err.message || 'Unable to connect to backend server on port 5000');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  // GSAP ScrollTrigger + Lenis Integration
  useEffect(() => {
    if (loading || error) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let lenis = null;
    if (!prefersReducedMotion) {
      lenis = new Lenis({
        duration: 1.0,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        orientation: 'vertical',
        smoothWheel: true,
      });

      window.__lenis = lenis;

      lenis.on('scroll', ScrollTrigger.update);

      const tickerCallback = (time) => {
        lenis.raf(time * 1000);
      };

      gsap.ticker.add(tickerCallback);
      gsap.ticker.lagSmoothing(0);
    }

    // Scroll listener for hero 3D letter dispersal (0 to 1)
    const heroEl = document.getElementById('hero');
    let heroTrigger = null;

    if (heroEl) {
      heroTrigger = ScrollTrigger.create({
        trigger: heroEl,
        start: 'top top',
        end: 'bottom top',
        scrub: true,
        onUpdate: (self) => {
          setScrollProgress(self.progress);
        }
      });
    }

    // Biome chapters
    const chapters = [
      { id: 'hero', index: 0, color: BIOME_COLORS.hero },
      { id: 'about', index: 1, color: BIOME_COLORS.about },
      { id: 'projects', index: 2, color: BIOME_COLORS.projects },
      { id: 'opensource', index: 3, color: BIOME_COLORS.opensource },
      { id: 'skills', index: 4, color: BIOME_COLORS.skills },
      { id: 'experience', index: 5, color: BIOME_COLORS.experience },
      { id: 'achievements', index: 6, color: '#161426' },
      { id: 'contact', index: 7, color: BIOME_COLORS.contact },
    ];

    const triggers = chapters.map((ch) => {
      const el = document.getElementById(ch.id);
      if (!el) return null;

      return ScrollTrigger.create({
        trigger: el,
        start: 'top center',
        end: 'bottom center',
        onEnter: () => {
          setActiveChapter(ch.index);
          if (containerRef.current) {
            gsap.to(containerRef.current, {
              backgroundColor: ch.color,
              duration: 0.8,
              ease: 'power2.out'
            });
          }
        },
        onEnterBack: () => {
          setActiveChapter(ch.index);
          if (containerRef.current) {
            gsap.to(containerRef.current, {
              backgroundColor: ch.color,
              duration: 0.8,
              ease: 'power2.out'
            });
          }
        }
      });
    }).filter(Boolean);

    return () => {
      if (heroTrigger) heroTrigger.kill();
      triggers.forEach(t => t.kill());
      ScrollTrigger.getAll().forEach(t => t.kill());

      if (lenis) {
        lenis.destroy();
        window.__lenis = null;
      }
    };
  }, [loading, error]);

  if (loading) {
    return (
      <div className="min-h-screen bg-[#12131A] flex flex-col items-center justify-center gap-4 text-white">
        <div className="w-12 h-12 bg-[#2D3042] border-2 border-black flex items-center justify-center text-2xl animate-spin">
          ⛏️
        </div>
        <div className="font-pixel text-base tracking-wider text-[#00F0FF]">
          Generating Voxel Chunks...
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-[#12131A] flex flex-col items-center justify-center px-4 text-center">
        <div className="mc-panel p-8 max-w-md space-y-4">
          <div className="text-4xl text-rose-500">⚠️</div>
          <h2 className="text-lg font-pixel font-bold text-white">Realm Connection Offline</h2>
          <p className="text-xs text-zinc-400 font-mono leading-relaxed">{error}</p>
          <button 
            type="button"
            onClick={loadData}
            className="mc-button mc-button-primary mx-auto"
          >
            <span>Respawn / Reconnect</span>
          </button>
        </div>
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      className="min-h-screen bg-[#13151F] text-zinc-100 antialiased selection:bg-[#00F0FF]/30 selection:text-[#00F0FF] overflow-x-hidden relative transition-colors duration-700"
    >
      {/* Accessible Skip to Content Link (Vercel & Anthropic Guidelines) */}
      <a
        href="#projects"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 mc-button mc-button-primary px-3 py-1.5 font-pixel text-xs text-white"
      >
        Skip to Crafted Work
      </a>
      {/* ================= PERSISTENT LAZY-LOADED 3D VOXEL CANVAS ================= */}
      <Suspense fallback={null}>
        <WorldCanvas
          scrollProgress={scrollProgress}
          chapter={activeChapter}
          isNight={isNight}
          quality={quality}
          exploreMode={exploreMode}
          projects={projects}
          onSelectProject={(p) => setSelectedProject(p)}
        />
      </Suspense>

      {/* ================= WORLD CONTROLS (MINIMAP, DAY/NIGHT, QUALITY, EXPLORE) ================= */}
      <WorldControls
        exploreMode={exploreMode}
        onToggleExplore={setExploreMode}
        isNight={isNight}
        onToggleNight={handleToggleNight}
        quality={quality}
        onChangeQuality={handleChangeQuality}
        onOpenTerminal={() => setTerminalOpen(true)}
        activeChapter={activeChapter}
      />

      {/* ================= MINECRAFT TOP HUD ================= */}
      <MinecraftHUD 
        profile={profileData?.profile} 
        currentChapter={activeChapter}
        prCount={openSourceData?.contributions?.length || 3}
        projectCount={projects.length || 6}
      />

      {/* ================= MINECRAFT ADVANCEMENT TOAST ================= */}
      <MinecraftAdvancement 
        prCount={openSourceData?.contributions?.length || 3}
      />

      {/* ================= EDITORIAL SECTIONS (DOM OVERLAY) ================= */}
      <main className="relative z-10 pb-36 sm:pb-44">
        
        {/* Chapter 0: Hero Section (Overworld Voxel Showcase) */}
        <Hero 
          profile={profileData?.profile} 
          projectCount={projects.length}
          prCount={openSourceData?.contributions?.length || 3}
          scrollProgress={scrollProgress}
        />

        {/* Chapter 1: About Me / The Architect's Lore */}
        <AboutSection 
          profile={profileData?.profile}
          projectCount={projects.length}
          prCount={openSourceData?.contributions?.length || 3}
          education={contentData?.education || []}
        />

        {/* Chapter 2: Crafted Systems & Artifacts (Projects) */}
        <Projects 
          projects={projects} 
          onSelectProject={(p) => setSelectedProject(p)} 
        />

        {/* Chapter 3: Upstream Realm & CNCF Open Source PRs */}
        <OpenSourceSection openSourceData={openSourceData} />

        {/* Chapter 4: Brewing Stand & Technical Radar (Skills) + Interactive Crafting Table */}
        <SkillsRadar
          skills={contentData?.skills || profileData?.skills || []}
          projects={projects}
          onSelectProject={(p) => setSelectedProject(p)}
        />

        {/* Chapter 5: Journey & Experience Timeline */}
        <ExperienceTimeline experiences={profileData?.experiences || contentData?.experiences || []} />

        {/* Advancements, Honors & Credentials */}
        <EducationAchievements 
          achievements={contentData?.achievements || []}
          hackathons={contentData?.hackathons || []}
          certifications={contentData?.certifications || []}
        />

        {/* Chapter 6: Redstone Signal Transmission (Contact) */}
        <ContactSection profile={profileData?.profile} />
      </main>

      {/* ================= MINECRAFT 9-SLOT HOTBAR NAVIGATION ================= */}
      <MinecraftHotbar 
        activeChapter={activeChapter}
        onSelectChapter={(idx) => setActiveChapter(idx)}
        resumeUrl={profileData?.profile?.resume_url}
      />

      {/* Bedrock Layer Footer */}
      <Footer profile={profileData?.profile} />

      {/* Project Detail Modal */}
      {selectedProject && (
        <ProjectModal 
          project={selectedProject} 
          onClose={() => setSelectedProject(null)} 
        />
      )}

      {/* Developer Terminal Console */}
      <TerminalConsole
        open={terminalOpen}
        onClose={() => setTerminalOpen(false)}
        profile={profileData?.profile}
        projects={projects}
        skills={contentData?.skills || profileData?.skills || []}
        openSourceData={openSourceData}
      />

    </div>
  );
}
