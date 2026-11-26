import React, { useState, useEffect, useRef } from 'react';
import Navbar from './components/Navbar';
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
import WorldCanvas from './components/three/WorldCanvas';
import { getPublishedProjects, getProfileData, getOpenSourceData, getPublicContent } from './services/api';
import { Loader2, AlertCircle, RefreshCw } from 'lucide-react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

// Pastel color palette per chapter matching user visual reference
const CHAPTER_COLORS = {
  hero: '#E4B2AD',        // Dusty Pink / Terracotta (Primary Reference)
  about: '#FFF3DC',       // Warm Cream
  projects: '#D8CCF4',    // Soft Lavender
  opensource: '#B9F5D0',  // Pale Mint
  skills: '#FEF3C7',      // Soft Buttercup Yellow
  experience: '#E0E7FF',  // Soft Periwinkle
  contact: '#FDE2D2',     // Warm Peach / Coral
};

export default function App() {
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('portfolio-theme') || 'portfolio-pastel';
  });
  const [projects, setProjects] = useState([]);
  const [profileData, setProfileData] = useState(null);
  const [openSourceData, setOpenSourceData] = useState(null);
  const [contentData, setContentData] = useState(null);
  const [selectedProject, setSelectedProject] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // 3D Scene scroll state
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeChapter, setActiveChapter] = useState(0);

  const containerRef = useRef(null);

  // Apply theme
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('portfolio-theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'portfolio-pastel' ? 'portfolio-dark' : 'portfolio-pastel'));
  };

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
        duration: 1.2,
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

    // Chapters definition with target background colors
    const chapters = [
      { id: 'hero', index: 0, color: CHAPTER_COLORS.hero },
      { id: 'about', index: 1, color: CHAPTER_COLORS.about },
      { id: 'projects', index: 2, color: CHAPTER_COLORS.projects },
      { id: 'opensource', index: 3, color: CHAPTER_COLORS.opensource },
      { id: 'skills', index: 4, color: CHAPTER_COLORS.skills },
      { id: 'experience', index: 5, color: CHAPTER_COLORS.experience },
      { id: 'contact', index: 6, color: CHAPTER_COLORS.contact },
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
          if (containerRef.current && theme === 'portfolio-pastel') {
            gsap.to(containerRef.current, {
              backgroundColor: ch.color,
              duration: 0.8,
              ease: 'power2.out'
            });
          }
        },
        onEnterBack: () => {
          setActiveChapter(ch.index);
          if (containerRef.current && theme === 'portfolio-pastel') {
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
  }, [loading, error, theme]);

  if (loading) {
    return (
      <div className="min-h-screen bg-[#E4B2AD] flex flex-col items-center justify-center gap-4 text-slate-800">
        <Loader2 size={36} className="animate-spin text-purple-700" />
        <span className="text-sm font-semibold tracking-wider uppercase font-mono">
          Loading 3D Experience...
        </span>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-[#E4B2AD] flex flex-col items-center justify-center px-4 text-center">
        <div className="bg-white/90 backdrop-blur-md p-8 rounded-2xl max-w-md space-y-4 shadow-xl border border-white/40">
          <AlertCircle size={40} className="text-rose-500 mx-auto" />
          <h2 className="text-lg font-bold text-slate-900">Server Connection Offline</h2>
          <p className="text-xs text-slate-600 leading-relaxed">{error}</p>
          <button 
            type="button"
            onClick={loadData}
            className="px-5 py-2.5 bg-purple-600 text-white text-xs font-semibold rounded-xl hover:bg-purple-700 flex items-center gap-2 mx-auto cursor-pointer transition-all shadow-md"
          >
            <RefreshCw size={14} /> Retry Connection
          </button>
        </div>
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      className={`min-h-screen transition-colors duration-700 antialiased selection:bg-purple-500 selection:text-white overflow-x-hidden relative ${
        theme === 'portfolio-pastel' ? 'text-slate-900 bg-[#E4B2AD]' : 'bg-[#0F172A] text-slate-100'
      }`}
    >
      {/* ================= PERSISTENT THREE.JS 3D CANVAS ================= */}
      <WorldCanvas
        scrollProgress={scrollProgress}
        chapter={activeChapter}
      />

      {/* ================= NAVIGATION BAR ================= */}
      <Navbar 
        profile={profileData?.profile} 
        currentTheme={theme}
        onToggleTheme={toggleTheme}
        activeChapter={activeChapter}
      />

      {/* ================= EDITORIAL SECTIONS (DOM OVERLAY) ================= */}
      <main className="relative z-10">
        
        {/* Chapter 0: Hero Section (Dusty Pink Canvas Showcase) */}
        <Hero 
          profile={profileData?.profile} 
          projectCount={projects.length}
          prCount={openSourceData?.contributions?.length || 0}
          scrollProgress={scrollProgress}
        />

        {/* Chapter 1: About Me (Warm Cream) */}
        <AboutSection 
          profile={profileData?.profile}
          projectCount={projects.length}
          prCount={openSourceData?.contributions?.length || 0}
          education={contentData?.education || []}
        />

        {/* Chapter 2: Selected Work & Projects (Soft Lavender) */}
        <Projects 
          projects={projects} 
          onSelectProject={(p) => setSelectedProject(p)} 
        />

        {/* Chapter 3: Upstream Open Source PRs (Pale Mint) */}
        <OpenSourceSection openSourceData={openSourceData} />

        {/* Chapter 4: Skills & Architecture Radar (Soft Buttercup) */}
        <SkillsRadar skills={contentData?.skills || profileData?.skills || []} />

        {/* Chapter 5: Experience & Timeline (Soft Ice Periwinkle) */}
        <ExperienceTimeline experiences={profileData?.experiences || contentData?.experiences || []} />

        {/* Achievements, Hackathons & Pedigree */}
        <EducationAchievements 
          achievements={contentData?.achievements || []}
          hackathons={contentData?.hackathons || []}
          certifications={contentData?.certifications || []}
        />

        {/* Chapter 6: Contact & Collaboration (Warm Peach / Coral) */}
        <ContactSection profile={profileData?.profile} />
      </main>

      {/* Footer */}
      <Footer profile={profileData?.profile} />

      {/* Project Detail Modal */}
      {selectedProject && (
        <ProjectModal 
          project={selectedProject} 
          onClose={() => setSelectedProject(null)} 
        />
      )}

    </div>
  );
}
