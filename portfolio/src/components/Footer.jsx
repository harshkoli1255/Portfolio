import React from 'react';
import { ArrowUp, Mail } from 'lucide-react';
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
    <footer className="border-t-2 border-black bg-[#0E0F16] pt-12 pb-28 sm:pb-32 px-4 sm:px-6 lg:px-12 relative z-20">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6">
        
        {/* Left: Name and Minecraft World Coordinates */}
        <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-4 text-center sm:text-left text-xs text-zinc-400 font-pixel">
          <span className="font-bold text-sm text-white">
            {name}
          </span>
          <span className="hidden sm:inline text-zinc-600">•</span>
          <span>© {year} All rights reserved. World Seed: 1255-HARSH-KOLI</span>
        </div>

        {/* Right: Social Links & Back to Top */}
        <div className="flex items-center gap-3">
          {profile?.github && (
            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              className="mc-button py-1.5 px-2.5 text-xs"
              title="GitHub"
            >
              <GithubIcon size={14} />
            </a>
          )}
          {profile?.linkedin && (
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
              className="mc-button py-1.5 px-2.5 text-xs"
              title="LinkedIn"
            >
              <LinkedinIcon size={14} />
            </a>
          )}
          {profile?.email && (
            <a
              href={`mailto:${profile.email}`}
              className="mc-button py-1.5 px-2.5 text-xs"
              title="Email"
            >
              <Mail size={14} />
            </a>
          )}

          <button
            type="button"
            onClick={scrollToTop}
            className="mc-button mc-button-primary py-1.5 px-2.5 text-xs cursor-pointer ml-2"
            title="Teleport to Top"
            aria-label="Back to top"
          >
            <ArrowUp size={14} />
          </button>
        </div>

      </div>
    </footer>
  );
}
