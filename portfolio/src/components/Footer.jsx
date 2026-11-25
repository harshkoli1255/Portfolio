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
    <footer className="relative pt-24 pb-12 px-4 sm:px-8 bg-[#040c1d] overflow-hidden select-none border-t-2 border-[#2b4c8a]">
      
      {/* High-Resolution Painted Twilight Observatory Closing Artwork */}
      <div className="absolute inset-0 z-0 pointer-events-none opacity-40">
        <img 
          src="/assets/world/footer/observatory_closing.webp" 
          alt="Observatory Horizon"
          className="w-full h-full object-cover object-bottom brightness-75 contrast-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#040c1d] via-[#040c1d]/60 to-transparent"></div>
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 pb-8 border-b-2 border-[#2b4c8a]/60">
          
          {/* Identity & Copyright */}
          <div className="flex flex-col items-center md:items-start text-center md:text-left">
            <div className="flex items-center gap-2 mb-1.5 font-hud text-base">
              <span className="w-2.5 h-2.5 bg-[#a8e27c] rotate-45 inline-block"></span>
              <span className="font-bold text-[#f3f1e2] tracking-wider uppercase font-display">
                {profile?.name || 'HARSH KOLI'} // DEVELOPER'S WORLD
              </span>
              <span className="text-[#a7b6d6]">© {new Date().getFullYear()}</span>
            </div>
            <p className="text-xs font-sans text-[#a7b6d6]">
              Illustrated interactive universe crafted with React 19, Tailwind CSS v4, daisyUI v5, and SQLite WAL engine.
            </p>
          </div>

          {/* Socials & Relays */}
          <div className="flex items-center gap-3">
            {profile?.github_url && (
              <a
                href={profile.github_url}
                target="_blank"
                rel="noreferrer"
                className="p-2.5 bg-[#061431] border-2 border-[#2b4c8a] text-[#f3f1e2] hover:border-[#a8e27c] hover:text-[#a8e27c] transition-all"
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
                className="p-2.5 bg-[#061431] border-2 border-[#2b4c8a] text-[#f3f1e2] hover:border-[#6ad5e7] hover:text-[#6ad5e7] transition-all"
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
                className="p-2.5 bg-[#061431] border-2 border-[#2b4c8a] text-[#f3f1e2] hover:border-[#a8e27c] hover:text-[#a8e27c] transition-all"
                title="LinkedIn"
              >
                <LinkedinIcon size={16} />
              </a>
            )}

            {/* Return to Summit Button */}
            <button
              type="button"
              onClick={scrollToTop}
              className="p-2.5 bg-[#a8e27c] text-[#061431] border-2 border-[#a8e27c] shadow-[2px_2px_0_0_#061431] hover:bg-[#bcf291] transition-all cursor-pointer flex items-center gap-1 font-hud text-xs font-bold"
              title="Return to Summit"
            >
              <ArrowUp size={16} />
              <span className="hidden sm:inline">SUMMIT</span>
            </button>
          </div>

        </div>

        {/* Bottom Lore Note */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between text-xs font-hud text-[#a7b6d6]/80">
          <span>REALM: NOCTURNE // CONTINUOUS STORYTELLING</span>
          <span className="flex items-center gap-1.5 text-[#f7facd]">
            <SparkleStar size={10} color="#f7facd" />
            INSPIRED BY ARTISTIC UNIVERSES & YUGAANTAR
          </span>
        </div>

      </div>
    </footer>
  );
}
