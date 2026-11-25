import React, { useState, useEffect } from 'react';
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
import { getPublishedProjects, getProfileData, getOpenSourceData, getPublicContent } from './services/api';
import { Loader2, AlertCircle, RefreshCw } from 'lucide-react';
import Lenis from 'lenis';

export default function App() {
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('portfolio-theme') || 'portfolio-dark';
  });
  const [projects, setProjects] = useState([]);
  const [profileData, setProfileData] = useState(null);
  const [openSourceData, setOpenSourceData] = useState(null);
  const [contentData, setContentData] = useState(null);
  const [selectedProject, setSelectedProject] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Apply data-theme to root html element
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('portfolio-theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'portfolio-dark' ? 'portfolio-light' : 'portfolio-dark'));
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

    // Initialize Lenis smooth scroll
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const lenis = new Lenis({
      duration: 1.0,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      smoothWheel: true,
    });

    window.__lenis = lenis;

    let rafId;
    function raf(time) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
      window.__lenis = null;
    };
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-base-100 flex flex-col items-center justify-center gap-3">
        <Loader2 size={32} className="animate-spin text-primary" />
        <span className="text-xs text-secondary font-mono tracking-wider">
          Loading portfolio...
        </span>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-base-100 flex flex-col items-center justify-center px-4 text-center">
        <div className="surface-card p-8 max-w-md space-y-4">
          <AlertCircle size={36} className="text-rose-400 mx-auto" />
          <h2 className="text-lg font-bold text-base-content">Server Connection Offline</h2>
          <p className="text-xs text-secondary leading-relaxed">{error}</p>
          <button 
            type="button"
            onClick={loadData}
            className="px-4 py-2 bg-primary text-primary-content text-xs font-semibold rounded-lg hover:opacity-90 flex items-center gap-2 mx-auto cursor-pointer"
          >
            <RefreshCw size={14} /> Retry Connection
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-base-100 text-base-content antialiased selection:bg-primary/20 selection:text-primary overflow-x-hidden">
      
      {/* Navigation Bar with Theme Switcher */}
      <Navbar 
        profile={profileData?.profile} 
        currentTheme={theme}
        onToggleTheme={toggleTheme}
      />

      {/* Main Content Sections */}
      <main>
        {/* Hero Section */}
        <Hero 
          profile={profileData?.profile} 
          projectCount={projects.length}
          prCount={openSourceData?.contributions?.length || 0}
        />

        {/* About Me Section */}
        <AboutSection 
          profile={profileData?.profile}
          projectCount={projects.length}
          prCount={openSourceData?.contributions?.length || 0}
          education={contentData?.education || []}
        />

        {/* Selected Projects Showcase */}
        <Projects 
          projects={projects} 
          onSelectProject={(p) => setSelectedProject(p)} 
        />

        {/* Open-Source Upstream Contributions */}
        <OpenSourceSection openSourceData={openSourceData} />

        {/* Skills & Technologies */}
        <SkillsRadar skills={contentData?.skills || profileData?.skills || []} />

        {/* Experience Timeline */}
        <ExperienceTimeline experiences={profileData?.experiences || contentData?.experiences || []} />

        {/* Achievements, Hackathons & Certifications */}
        <EducationAchievements 
          achievements={contentData?.achievements || []}
          hackathons={contentData?.hackathons || []}
          certifications={contentData?.certifications || []}
        />

        {/* Contact Section */}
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
