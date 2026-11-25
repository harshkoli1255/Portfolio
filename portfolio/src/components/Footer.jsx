import React from 'react';
import { ArrowUp, Mail, Heart } from 'lucide-react';
import { GithubIcon, LinkedinIcon, TwitterIcon } from './Icons';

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
    <footer className="border-t border-base-content/10 bg-base-200/50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6">
        
        {/* Left: Name and Copyright */}
        <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-4 text-center sm:text-left text-xs text-secondary">
          <span className="font-semibold text-sm text-base-content tracking-tight">
            {name}
          </span>
          <span className="hidden sm:inline text-base-content/20">•</span>
          <span>© {year} All rights reserved. Handcrafted with React & Tailwind CSS.</span>
        </div>

        {/* Right: Social Links & Back to Top */}
        <div className="flex items-center gap-4">
          {profile?.github && (
            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              className="text-secondary hover:text-base-content transition-colors p-1"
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
              className="text-secondary hover:text-base-content transition-colors p-1"
              title="LinkedIn"
            >
              <LinkedinIcon size={17} />
            </a>
          )}
          {profile?.email && (
            <a
              href={`mailto:${profile.email}`}
              className="text-secondary hover:text-base-content transition-colors p-1"
              title="Email"
            >
              <Mail size={17} />
            </a>
          )}

          <div className="h-4 w-px bg-base-content/10 mx-1"></div>

          {/* Back to Top */}
          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-secondary hover:text-base-content transition-colors focus:outline-none cursor-pointer"
          >
            <span>Back to top</span>
            <ArrowUp size={14} />
          </button>
        </div>

      </div>
    </footer>
  );
}
