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
import TerminalConsole from './components/TerminalConsole';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import { getPublishedProjects, getProfileData, getOpenSourceData, getPublicContent } from './services/api';
import { Loader2, AlertTriangle, RefreshCw, Compass } from 'lucide-react';
import Lenis from 'lenis';

export default function App() {
  const [projects, setProjects] = useState([]);
  const [profileData, setProfileData] = useState(null);
  const [openSourceData, setOpenSourceData] = useState(null);
  const [contentData, setContentData] = useState(null);
  const [selectedProject, setSelectedProject] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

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
      console.error('Failed to load portfolio world data:', err);
      setError(err.message || 'Unable to connect to backend engine on port 5000');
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
      duration: 1.1,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      smoothWheel: true,
    });

    let rafId;
    function raf(time) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-[#0b1f4b] flex flex-col items-center justify-center font-hud gap-4">
        <div className="relative">
          <div className="w-14 h-14 border-4 border-[#2b4c8a] border-t-[#a8e27c] animate-spin shadow-[0_0_15px_#a8e27c]"></div>
          <div className="absolute inset-0 flex items-center justify-center text-xs text-[#a8e27c] font-bold">HK</div>
        </div>
        <p className="text-[#a8e27c] text-xs tracking-widest uppercase animate-pulse">
          INITIALIZING DEVELOPER'S WORLD // NOCTURNE REALM...
        </p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-[#0b1f4b] flex flex-col items-center justify-center font-hud px-4 text-center">
        <div className="game-card p-8 max-w-md border-2 border-red-500 shadow-[4px_4px_0_0_#061431]">
          <AlertTriangle size={36} className="text-red-400 mx-auto mb-4" />
          <h2 className="text-lg font-bold text-[#f3f1e2] mb-2">WORLD SERVER LINK OFFLINE</h2>
          <p className="text-xs font-sans text-[#a7b6d6] mb-6">{error}</p>
          <button 
            type="button"
            onClick={loadData}
            className="px-4 py-2 bg-[#a8e27c] text-[#061431] font-hud text-xs font-bold border border-[#a8e27c] shadow-[2px_2px_0_0_#061431] flex items-center gap-2 mx-auto cursor-pointer"
          >
            <RefreshCw size={14} /> RECONNECT UPLINK
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="relative min-h-screen bg-[#0b1f4b] text-[#f3f1e2] selection:bg-[#a8e27c]/30 selection:text-[#a8e27c] overflow-x-hidden">
      
      {/* Navigation Bar */}
      <Navbar profile={profileData?.profile} />

      {/* Hero Section with Layered World Landscape */}
      <Hero 
        profile={profileData?.profile} 
        projectCount={projects.length}
        prCount={openSourceData?.contributions?.length || 0}
      />

      {/* About Section: Character Profile & Lore */}
      <AboutSection 
        profile={profileData?.profile}
        projectCount={projects.length}
        prCount={openSourceData?.contributions?.length || 0}
        education={contentData?.education || []}
      />

      {/* Deployed Missions (Strictly Published Only) */}
      <Projects 
        projects={projects} 
        onSelectProject={(p) => setSelectedProject(p)} 
      />

      {/* Contribution Headquarters: Open Source Stations */}
      <OpenSourceSection openSourceData={openSourceData} />

      {/* Technology Inventory: Equipped Weapons & Tools */}
      <SkillsRadar skills={contentData?.skills || profileData?.skills || []} />

      {/* Achievement Vault: Diplomas, Trophies, Badges, Licenses */}
      <EducationAchievements 
        education={contentData?.education || []}
        achievements={contentData?.achievements || []}
        hackathons={contentData?.hackathons || []}
        certifications={contentData?.certifications || []}
      />

      {/* Journey Map: Expeditions & Checkpoints */}
      <ExperienceTimeline experiences={contentData?.experiences || profileData?.experiences || []} />

      {/* Terminal REPL: Interactive Console */}
      <TerminalConsole 
        profile={profileData?.profile} 
        projectCount={projects.length} 
      />

      {/* Communication Station: Transmission Uplink Form */}
      <ContactSection profile={profileData?.profile} />

      {/* Footer Horizon */}
      <Footer profile={profileData?.profile} />

      {/* Mission Deep Dive Modal */}
      {selectedProject && (
        <ProjectModal 
          project={selectedProject} 
          onClose={() => setSelectedProject(null)} 
        />
      )}
    </div>
  );
}
