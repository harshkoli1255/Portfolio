import React from 'react';
import { ArrowUp, Shield, Sparkles, Terminal } from 'lucide-react';
import { GithubIcon, TwitterIcon, LinkedinIcon } from './Icons';
import { sound } from '../utils/audio';
import { PixelDiamond, PixelButton, SparkleStar } from './game/PixelElements';

export default function Footer({ profile }) {
  const scrollToTop = () => {
    sound.playBlip(1000);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t-2 border-[#2b4c8a] pt-12 pb-8 px-4 sm:px-8 relative bg-[#040c1d] overflow-hidden">
      
      {/* Decorative Closing Mountain Silhouette Line */}
      <div className="absolute top-0 left-0 right-0 h-10 overflow-hidden opacity-30 pointer-events-none">
        <svg viewBox="0 0 1440 60" preserveAspectRatio="none" className="w-full h-full fill-[#112a60]">
          <polygon points="0,0 200,40 400,10 600,50 800,20 1000,45 1200,15 1440,35 1440,60 0,60" />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 pb-8 border-b-2 border-[#2b4c8a]/60">
          
          {/* Identity & Copyright */}
          <div className="flex flex-col items-center md:items-start text-center md:text-left">
            <div className="flex items-center gap-2 mb-1.5 font-hud text-sm">
              <span className="w-2.5 h-2.5 bg-[#a8e27c] rotate-45 inline-block"></span>
              <span className="font-bold text-[#f3f1e2] tracking-wider uppercase">
                {profile?.name || 'HARSH KOLI'} // DEVELOPER'S WORLD
              </span>
              <span className="text-[#a7b6d6]">© {new Date().getFullYear()}</span>
            </div>
            <p className="text-xs font-sans text-[#a7b6d6]">
              Illustrated interactive world crafted with React 19, Tailwind CSS v4, daisyUI v5, and SQLite WAL.
            </p>
          </div>

          {/* Socials & Relays */}
          <div className="flex items-center gap-3">
            {profile?.github_url && (
              <a
                href={profile.github_url}
                target="_blank"
                rel="noreferrer"
                className="p-2 bg-[#061431] border-2 border-[#2b4c8a] text-[#f3f1e2] hover:border-[#a8e27c] hover:text-[#a8e27c] transition-all"
                title="GitHub"
              >
                <GithubIcon size={16} />
              </a>
            )}
            {profile?.twitter_url && (
              <a
                href={profile.twitter_url}
                target="_blank"
                rel="noreferrer"
                className="p-2 bg-[#061431] border-2 border-[#2b4c8a] text-[#f3f1e2] hover:border-[#6ad5e7] hover:text-[#6ad5e7] transition-all"
                title="Twitter / X"
              >
                <TwitterIcon size={16} />
              </a>
            )}
            {profile?.linkedin_url && (
              <a
                href={profile.linkedin_url}
                target="_blank"
                rel="noreferrer"
                className="p-2 bg-[#061431] border-2 border-[#2b4c8a] text-[#f3f1e2] hover:border-[#a8e27c] hover:text-[#a8e27c] transition-all"
                title="LinkedIn"
              >
                <LinkedinIcon size={16} />
              </a>
            )}

            {/* Admin Console Linkout (Port 5174) */}
            <a
              href="http://localhost:5174"
              target="_blank"
              rel="noreferrer"
              className="px-3 py-1.5 font-hud text-xs uppercase bg-[#112a60] text-[#6ad5e7] border-2 border-[#2b4c8a] hover:border-[#6ad5e7] transition-all"
              title="Launch Private Admin Cockpit"
            >
              ADMIN COCKPIT
            </a>

            {/* Return to Summit Button */}
            <button
              type="button"
              onClick={scrollToTop}
              className="p-2 bg-[#a8e27c] text-[#061431] border-2 border-[#a8e27c] shadow-[2px_2px_0_0_#061431] hover:bg-[#bcf291] transition-all cursor-pointer"
              title="Return to Summit"
            >
              <ArrowUp size={16} />
            </button>
          </div>

        </div>

        {/* Bottom Lore Note */}
        <div className="pt-4 flex flex-col sm:flex-row items-center justify-between text-[11px] font-hud text-[#a7b6d6]/70">
          <span>NOCTURNE SECTOR // REINVENTING THE DEVELOPER PORTFOLIO</span>
          <span className="flex items-center gap-1 text-[#f7facd]">
            <SparkleStar size={10} color="#f7facd" />
            INSPIRED BY CREATIVE WORLDS & YUGAANTAR
          </span>
        </div>

      </div>
    </footer>
  );
}
