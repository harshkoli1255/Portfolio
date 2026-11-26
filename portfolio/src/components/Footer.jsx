import React from 'react';
import { ArrowUp, Mail, Heart } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './Icons';

export default function Footer({ profile }) {
  const name = profile?.name || 'Harsh Koli';
  const year = new Date().getFullYear();

  const scrollToTop = () => {
    if (window.__lenis) {
      window.__lenis.scrollTo(0);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <footer className="border-t border-slate-300/40 bg-white/40 backdrop-blur-md py-12 px-4 sm:px-6 lg:px-12">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6">
        
        {/* Left: Name and Copyright */}
        <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-4 text-center sm:text-left text-xs text-slate-600">
          <span className="font-bold text-sm text-slate-900 tracking-tight">
            {name}
          </span>
          <span className="hidden sm:inline text-slate-300">•</span>
          <span>© {year} All rights reserved. Handcrafted 3D Creative Portfolio.</span>
        </div>

        {/* Right: Social Links & Back to Top */}
        <div className="flex items-center gap-4">
          {profile?.github && (
            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              className="text-slate-600 hover:text-slate-950 transition-colors p-1"
              title="GitHub"
            >
              <GithubIcon size={17} />
            </a>
          )}
          {profile?.linkedin && (
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
              className="text-slate-600 hover:text-slate-950 transition-colors p-1"
              title="LinkedIn"
            >
              <LinkedinIcon size={17} />
            </a>
          )}
          {profile?.email && (
            <a
              href={`mailto:${profile.email}`}
              className="text-slate-600 hover:text-slate-950 transition-colors p-1"
              title="Email"
            >
              <Mail size={17} />
            </a>
          )}

          <button
            type="button"
            onClick={scrollToTop}
            className="w-9 h-9 rounded-full bg-slate-900 text-white flex items-center justify-center hover:bg-slate-800 transition-colors shadow-sm cursor-pointer ml-2"
            title="Back to Top"
            aria-label="Back to top"
          >
            <ArrowUp size={16} />
          </button>
        </div>

      </div>
    </footer>
  );
}
