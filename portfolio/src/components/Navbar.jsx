import React, { useState, useEffect } from 'react';
import { Volume2, VolumeX, Menu, X, Download, ShieldCheck, Compass } from 'lucide-react';
import { sound } from '../utils/audio';
import { PixelDiamond, PixelButton } from './game/PixelElements';

export default function Navbar({ profile }) {
  const [audioActive, setAudioActive] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);

      const sections = ['hero', 'about', 'projects', 'opensource', 'skills', 'journey', 'contact'];
      for (const sectionId of sections) {
        const el = document.getElementById(sectionId);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 200 && rect.bottom >= 200) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleSound = () => {
    const newState = sound.toggleAmbient();
    setAudioActive(newState);
  };

  const navItems = [
    { id: 'hero', label: 'HOME' },
    { id: 'about', label: 'ABOUT' },
    { id: 'projects', label: 'PROJECTS' },
    { id: 'opensource', label: 'OPEN SOURCE' },
    { id: 'skills', label: 'SKILLS' },
    { id: 'journey', label: 'JOURNEY' },
    { id: 'contact', label: 'CONTACT' },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 px-2 sm:px-6 pt-3 pb-2 transition-all duration-300">
      <nav 
        className={`max-w-7xl mx-auto transition-all duration-300 px-3 sm:px-6 py-2.5 flex items-center justify-between border-2 ${
          scrolled 
            ? 'bg-[#061431]/95 backdrop-blur-md border-[#2b4c8a] shadow-[0_4px_0_0_#061431,0_12px_32px_rgba(0,0,0,0.8)]' 
            : 'bg-[#0b1f4b]/80 backdrop-blur-sm border-[#2b4c8a]/60 shadow-[0_2px_0_0_#061431]'
        }`}
      >
        {/* Brand Monogram / World Logo */}
        <a 
          href="#hero" 
          onClick={() => sound.playBlip(700)}
          className="flex items-center gap-2.5 group cursor-pointer"
        >
          {/* Pixel Emblem */}
          <div className="relative flex items-center justify-center w-8 h-8 bg-[#112a60] border-2 border-[#a8e27c] shadow-[1px_1px_0_0_#061431] group-hover:bg-[#173571] transition-all">
            <span className="font-hud font-bold text-base text-[#a8e27c]">
              {(profile?.name || 'HK').split(' ').map(n => n[0]).join('').slice(0, 2)}
            </span>
            <span className="absolute -top-1 -right-1 w-2 h-2 bg-[#a8e27c] animate-ping opacity-75"></span>
            <span className="absolute -top-1 -right-1 w-2 h-2 bg-[#a8e27c]"></span>
          </div>

          <div className="flex flex-col">
            <div className="flex items-center gap-1.5">
              <span className="font-hud font-bold text-sm tracking-wide text-[#f3f1e2] group-hover:text-[#a8e27c] transition-colors">
                {profile?.name || 'DEVELOPER'}
              </span>
              <span className="hidden md:inline-block text-[10px] font-mono px-1.5 py-0.2 bg-[#173571] text-[#6ad5e7] border border-[#2b4c8a]">
                LVL 99
              </span>
            </div>
            <span className="font-hud text-[11px] text-[#6ad5e7] tracking-wider">
              DEVELOPER'S WORLD
            </span>
          </div>
        </a>

        {/* HUD Navigation Links (Desktop) */}
        <div className="hidden lg:flex items-center gap-1 font-hud text-sm">
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={() => sound.playBlip(600)}
                className={`relative px-3 py-1.5 transition-colors uppercase flex items-center gap-1.5 ${
                  isActive 
                    ? 'text-[#a8e27c] font-bold' 
                    : 'text-[#f3f1e2]/80 hover:text-[#f3f1e2] hover:bg-[#173571]/50'
                }`}
              >
                {isActive && <PixelDiamond size={8} color="#a8e27c" />}
                <span>{item.label}</span>
                {/* Active HUD indicator line */}
                {isActive && (
                  <span className="absolute bottom-0 left-2 right-2 h-[2px] bg-[#a8e27c] shadow-[0_0_8px_#a8e27c]" />
                )}
              </a>
            );
          })}
        </div>

        {/* Right Action Cluster */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Sound Toggle Button */}
          <button
            type="button"
            onClick={toggleSound}
            title={audioActive ? 'Mute Ambient Audio' : 'Play Ambient Audio (Opt-in)'}
            className={`p-2 border-2 transition-all cursor-pointer ${
              audioActive 
                ? 'bg-[#173571] border-[#a8e27c] text-[#a8e27c] shadow-[1px_1px_0_0_#061431]' 
                : 'bg-[#112a60] border-[#2b4c8a] text-[#a7b6d6] hover:text-[#f3f1e2] hover:border-[#6ad5e7]'
            }`}
          >
            {audioActive ? <Volume2 size={16} /> : <VolumeX size={16} />}
          </button>

          {/* Resume Quest Item Link */}
          {profile?.resume_url && (
            <a
              href={profile.resume_url}
              download="CV.pdf"
              target="_blank"
              rel="noreferrer"
              onClick={() => sound.playBlip(800)}
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 font-hud text-xs uppercase bg-[#a8e27c] text-[#061431] font-bold border-2 border-[#a8e27c] shadow-[2px_2px_0_0_#061431] hover:bg-[#bcf291] active:translate-x-[1px] active:translate-y-[1px]"
            >
              <Download size={14} />
              <span>QUEST SCROLL (CV)</span>
            </a>
          )}

          {/* Mobile Drawer Hamburger */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 bg-[#112a60] border-2 border-[#2b4c8a] text-[#f3f1e2] hover:border-[#a8e27c]"
            aria-label="Toggle Navigation Menu"
          >
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="lg:hidden mt-2 max-w-7xl mx-auto bg-[#061431] border-2 border-[#2b4c8a] shadow-[0_8px_0_0_#061431,0_16px_32px_rgba(0,0,0,0.9)] p-4">
          <div className="grid grid-cols-2 gap-2 mb-4">
            {navItems.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={() => {
                  sound.playBlip(600);
                  setMobileMenuOpen(false);
                }}
                className={`p-2.5 border font-hud text-sm uppercase flex items-center gap-2 ${
                  activeSection === item.id 
                    ? 'bg-[#173571] border-[#a8e27c] text-[#a8e27c]' 
                    : 'bg-[#112a60] border-[#2b4c8a] text-[#f3f1e2]'
                }`}
              >
                <PixelDiamond size={8} color={activeSection === item.id ? '#a8e27c' : '#6ad5e7'} />
                <span>{item.label}</span>
              </a>
            ))}
          </div>

          {profile?.resume_url && (
            <a
              href={profile.resume_url}
              download="CV.pdf"
              target="_blank"
              rel="noreferrer"
              className="w-full flex items-center justify-center gap-2 p-2.5 bg-[#a8e27c] text-[#061431] font-hud text-sm font-bold border-2 border-[#a8e27c] shadow-[2px_2px_0_0_#061431]"
            >
              <Download size={16} />
              <span>DOWNLOAD RESUME (CV.PDF)</span>
            </a>
          )}
        </div>
      )}
    </header>
  );
}
