import React from 'react';
import { ArrowUp, Mail } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './Icons';

export default function Footer({ profile, onNavigate }) {
  const name = profile?.name || 'Harsh Koli';
  const year = new Date().getFullYear();

  const links = [
    { path: '/', label: 'Home' },
    { path: '/about', label: 'About' },
    { path: '/work', label: 'Work' },
    { path: '/open-source', label: 'Open Source' },
    { path: '/skills', label: 'Skills' },
    { path: '/journey', label: 'Journey' },
    { path: '/contact', label: 'Contact' },
  ];

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth',
    });
  };

  return (
    <footer className="border-t border-[#292E2A] bg-[#0D0F0E] py-10 px-6 relative z-20">
      <div className="max-w-[1200px] mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-4 text-center sm:text-left text-xs text-[#7D877F]">
          <span className="font-display font-semibold text-sm text-[#F4F5F2]">{name}</span>
          <span className="hidden sm:inline">·</span>
          <span>© {year} All rights reserved</span>
        </div>

        <nav aria-label="Footer navigation" className="flex flex-wrap items-center justify-center gap-5 text-xs text-[#A1AAA3]">
          {links.map((item) => (
            <a
              key={item.path}
              href={item.path}
              onClick={(e) => {
                e.preventDefault();
                onNavigate?.(item.path);
              }}
              className="hover:text-[#F4F5F2] transition-colors"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2.5">
          {profile?.github && (
            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              className="w-10 h-10 rounded-md border border-[#292E2A] bg-[#161917] text-[#A1AAA3] hover:text-[#F4F5F2] hover:border-[#A8C5AD] flex items-center justify-center transition-colors"
              title="GitHub"
              aria-label="GitHub"
            >
              <GithubIcon size={15} />
            </a>
          )}
          {profile?.linkedin && (
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
              className="w-10 h-10 rounded-md border border-[#292E2A] bg-[#161917] text-[#A1AAA3] hover:text-[#F4F5F2] hover:border-[#A8C5AD] flex items-center justify-center transition-colors"
              title="LinkedIn"
              aria-label="LinkedIn"
            >
              <LinkedinIcon size={15} />
            </a>
          )}
          {profile?.email && (
            <a
              href={`mailto:${profile.email}`}
              className="w-10 h-10 rounded-md border border-[#292E2A] bg-[#161917] text-[#A1AAA3] hover:text-[#F4F5F2] hover:border-[#A8C5AD] flex items-center justify-center transition-colors"
              title="Email"
              aria-label="Email"
            >
              <Mail size={15} />
            </a>
          )}

          <button
            type="button"
            onClick={scrollToTop}
            className="w-10 h-10 rounded-md border border-[#292E2A] bg-[#161917] text-[#A8C5AD] hover:border-[#A8C5AD] flex items-center justify-center transition-colors cursor-pointer"
            title="Back to top"
            aria-label="Back to top"
          >
            <ArrowUp size={15} />
          </button>
        </div>
      </div>
    </footer>
  );
}
