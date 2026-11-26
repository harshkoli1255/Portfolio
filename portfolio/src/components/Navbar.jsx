import React, { useState, useEffect } from 'react';
import { Sun, Moon, Menu, X, ArrowUpRight } from 'lucide-react';

export default function Navbar({ profile, currentTheme, onToggleTheme, activeChapter = 0 }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { id: 'hero', label: 'Home', index: 0 },
    { id: 'about', label: 'About', index: 1 },
    { id: 'projects', label: 'Projects', index: 2 },
    { id: 'opensource', label: 'Open Source', index: 3 },
    { id: 'skills', label: 'Skills', index: 4 },
    { id: 'experience', label: 'Experience', index: 5 },
    { id: 'contact', label: 'Contact', index: 6 },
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
            ? 'bg-white/85 dark:bg-slate-900/85 backdrop-blur-md border-white/60 dark:border-slate-800 shadow-lg shadow-black/5 dark:shadow-black/25'
            : 'bg-white/65 dark:bg-slate-900/65 backdrop-blur-sm border-white/40 dark:border-slate-800/60 shadow-sm'
        }`}
      >
        {/* Brand Monogram */}
        <a
          href="#hero"
          className="flex items-center gap-2.5 group cursor-pointer focus:outline-none"
        >
          <div className="w-8 h-8 rounded-full bg-purple-600 text-white font-bold text-xs flex items-center justify-center tracking-wider shadow-sm group-hover:scale-105 transition-transform">
            {initials}
          </div>
          <span className="font-bold text-sm tracking-tight text-slate-900 dark:text-white group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors">
            {name}
          </span>
        </a>

        {/* Desktop Navigation Links */}
        <div className="hidden md:flex items-center gap-1 text-xs font-semibold">
          {navItems.map((item) => {
            const isActive = activeChapter === item.index;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`px-3 py-1.5 rounded-full transition-all ${
                  isActive
                    ? 'text-white bg-slate-900 dark:bg-purple-600 shadow-sm font-bold'
                    : 'text-slate-700 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white hover:bg-black/5 dark:hover:bg-white/10'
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
            className="w-8 h-8 rounded-full flex items-center justify-center text-slate-700 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white hover:bg-black/5 dark:hover:bg-white/10 transition-colors cursor-pointer focus:outline-none"
            aria-label="Toggle theme"
            title="Toggle theme"
          >
            {currentTheme === 'portfolio-pastel' ? (
              <Moon size={16} className="text-slate-700" />
            ) : (
              <Sun size={16} className="text-amber-400" />
            )}
          </button>

          {/* Mobile Menu Toggle Button */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden w-8 h-8 rounded-full flex items-center justify-center text-slate-700 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white hover:bg-black/5 dark:hover:bg-white/10 cursor-pointer focus:outline-none"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="md:hidden mt-2 max-w-5xl mx-auto pointer-events-auto bg-white/95 dark:bg-slate-900/95 backdrop-blur-md rounded-2xl border border-white/60 dark:border-slate-800 p-4 shadow-xl space-y-1">
          {navItems.map((item) => {
            const isActive = activeChapter === item.index;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={() => setMobileMenuOpen(false)}
                className={`flex items-center justify-between px-4 py-2.5 rounded-xl text-sm font-semibold transition-all ${
                  isActive
                    ? 'bg-slate-900 dark:bg-purple-600 text-white'
                    : 'text-slate-700 dark:text-slate-300 hover:bg-black/5 dark:hover:bg-white/10'
                }`}
              >
                <span>{item.label}</span>
                {isActive && <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>}
              </a>
            );
          })}
        </div>
      )}
    </header>
  );
}
