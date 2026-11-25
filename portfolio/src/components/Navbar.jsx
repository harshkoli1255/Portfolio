import React, { useState, useEffect } from 'react';
import { Sun, Moon, Menu, X, ArrowUpRight, FileText } from 'lucide-react';

export default function Navbar({ profile, currentTheme, onToggleTheme }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);

      const sections = ['hero', 'about', 'projects', 'opensource', 'skills', 'experience', 'contact'];
      for (const sectionId of sections) {
        const el = document.getElementById(sectionId);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 160 && rect.bottom >= 160) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { id: 'hero', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'projects', label: 'Projects' },
    { id: 'opensource', label: 'Open Source' },
    { id: 'skills', label: 'Skills' },
    { id: 'experience', label: 'Experience' },
    { id: 'contact', label: 'Contact' },
  ];

  const name = profile?.name || 'Harsh Koli';
  const initials = name
    .split(' ')
    .map((n) => n[0])
    .join('')
    .slice(0, 2);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 px-4 sm:px-6 pt-3 sm:pt-4 pointer-events-none transition-all duration-300">
      <nav
        className={`max-w-5xl mx-auto pointer-events-auto transition-all duration-300 px-4 sm:px-6 py-2.5 sm:py-3 flex items-center justify-between rounded-full border ${
          scrolled
            ? 'bg-base-100/85 backdrop-blur-md border-base-content/10 shadow-lg shadow-black/5 dark:shadow-black/20'
            : 'bg-base-100/60 backdrop-blur-sm border-base-content/8 shadow-sm'
        }`}
      >
        {/* Brand Wordmark / Initials */}
        <a
          href="#hero"
          className="flex items-center gap-2.5 group cursor-pointer focus:outline-none"
        >
          <div className="w-8 h-8 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center text-primary font-bold text-xs tracking-wider group-hover:scale-105 transition-transform">
            {initials}
          </div>
          <span className="font-semibold text-sm tracking-tight text-base-content group-hover:text-primary transition-colors">
            {name}
          </span>
        </a>

        {/* Desktop Navigation Links */}
        <div className="hidden md:flex items-center gap-1 text-xs sm:text-sm font-medium">
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`px-3 py-1.5 rounded-full transition-all ${
                  isActive
                    ? 'text-base-content bg-base-content/10 font-semibold'
                    : 'text-base-content/70 hover:text-base-content hover:bg-base-content/5'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </div>

        {/* Actions: Theme Switcher & Mobile Menu Trigger */}
        <div className="flex items-center gap-2">
          {/* Theme Switcher Button */}
          <button
            type="button"
            onClick={onToggleTheme}
            className="w-8 h-8 rounded-full flex items-center justify-center text-base-content/70 hover:text-base-content hover:bg-base-content/10 transition-colors cursor-pointer focus:outline-none"
            aria-label={`Switch to ${currentTheme === 'portfolio-dark' ? 'light' : 'dark'} mode`}
            title={`Switch to ${currentTheme === 'portfolio-dark' ? 'light' : 'dark'} mode`}
          >
            {currentTheme === 'portfolio-dark' ? (
              <Sun size={16} className="text-amber-400" />
            ) : (
              <Moon size={16} className="text-primary" />
            )}
          </button>

          {/* Resume Quick Link */}
          {profile?.resume_url && (
            <a
              href={profile.resume_url}
              target="_blank"
              rel="noreferrer"
              download="CV.pdf"
              className="hidden lg:inline-flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-full bg-primary/10 text-primary hover:bg-primary/20 transition-colors"
            >
              <FileText size={13} />
              <span>Resume</span>
            </a>
          )}

          {/* Mobile Menu Hamburger */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden w-8 h-8 rounded-full flex items-center justify-center text-base-content/80 hover:bg-base-content/10 transition-colors cursor-pointer focus:outline-none"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer / Dropdown */}
      {mobileMenuOpen && (
        <div className="md:hidden mt-2 max-w-5xl mx-auto pointer-events-auto bg-base-100/95 backdrop-blur-xl border border-base-content/10 rounded-2xl p-4 shadow-xl shadow-black/20 animate-in fade-in slide-in-from-top-2 duration-200">
          <div className="flex flex-col gap-1">
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`px-4 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-primary/10 text-primary font-semibold'
                      : 'text-base-content/80 hover:bg-base-content/5'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}

            {profile?.resume_url && (
              <a
                href={profile.resume_url}
                target="_blank"
                rel="noreferrer"
                download="CV.pdf"
                onClick={() => setMobileMenuOpen(false)}
                className="mt-2 flex items-center justify-center gap-2 py-2.5 rounded-lg text-sm font-medium bg-primary text-primary-content hover:opacity-90 transition-opacity"
              >
                <FileText size={15} />
                <span>Download Resume</span>
              </a>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
