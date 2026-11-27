import React, { useState } from 'react';
import { Heart, Compass, Shield, Terminal, Volume2, VolumeX, Moon, Sun, ArrowUpRight } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './Icons';
import { sound } from '../utils/audio';

export default function MinecraftHUD({ profile, currentChapter = 0, prCount = 3, projectCount = 6 }) {
  const name = profile?.name || 'Harsh Koli';
  const repoCount = 35; // Harsh Koli's genuine GitHub repository count
  const [soundEnabled, setSoundEnabled] = useState(sound.isEnabled());

  const handleToggleSound = () => {
    const nextState = sound.toggle();
    setSoundEnabled(nextState);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 px-2 sm:px-6 pt-2 sm:pt-3 pointer-events-none">
      <div className="max-w-6xl mx-auto flex items-center justify-between gap-2 sm:gap-4 pointer-events-auto">
        
        {/* Left: Player Badge & Level */}
        <div className="mc-panel px-2.5 sm:px-3.5 py-1.5 sm:py-2 flex items-center gap-2 sm:gap-3">
          <div className="w-7 h-7 sm:w-8 sm:h-8 bg-[#2A2D3D] border border-black flex items-center justify-center font-pixel text-xs text-[#00F0FF] font-bold shadow-xs">
            HK
          </div>
          <div>
            <div className="flex items-center gap-1.5 sm:gap-2">
              <span className="font-pixel text-xs sm:text-sm font-bold text-white tracking-wide">
                {name}
              </span>
              <span className="text-[9px] sm:text-[10px] font-pixel text-[#84CC16] bg-[#14290A] px-1.5 py-0.2 border border-[#84CC16]/40">
                Lv.{repoCount}
              </span>
            </div>
            {/* Status Coordinates (hidden on mobile) */}
            <div className="hidden sm:flex text-[10px] font-mono text-zinc-400 items-center gap-1.5">
              <span>XYZ: 1255 / 64 / -5000</span>
              <span className="text-zinc-600">•</span>
              <span className="text-emerald-400 font-pixel">Survival Engineer</span>
            </div>
          </div>
        </div>

        {/* Center: Minecraft Health & Hunger Bar (Hidden on smaller screens) */}
        <div className="hidden lg:flex flex-col items-center gap-1 mc-panel px-4 py-1.5">
          {/* Hearts & Drumsticks Row */}
          <div className="flex items-center gap-6">
            {/* 10 Hearts (Red pixel hearts) */}
            <div className="flex items-center gap-0.5" title="Health: 20/20 (100% Tests Passing)">
              {[...Array(10)].map((_, i) => (
                <div key={`heart-${i}`} className="w-3.5 h-3.5 relative flex items-center justify-center">
                  <div className="w-3 h-3 bg-[#EF4444] border border-black shadow-[inset_1px_1px_0px_#FFAAA0] transform rotate-45 scale-90" />
                </div>
              ))}
            </div>

            {/* 10 Drumsticks (Hunger bar) */}
            <div className="flex items-center gap-0.5" title="Hunger: 20/20 (High Coding Stamina)">
              {[...Array(10)].map((_, i) => (
                <div key={`drum-${i}`} className="w-3.5 h-3.5 relative flex items-center justify-center">
                  <div className="w-2.5 h-3 bg-[#D97706] border border-black rounded-xs shadow-[inset_1px_1px_0px_#FDE68A]" />
                </div>
              ))}
            </div>
          </div>

          {/* Green Experience Bar */}
          <div className="w-full flex items-center gap-2">
            <div className="flex-1 mc-xp-container h-2 rounded-none">
              <div className="mc-xp-fill w-[88%]" />
            </div>
            <span className="font-pixel text-[11px] font-bold text-[#84CC16] drop-shadow-[0_1px_2px_#000]">
              {repoCount}
            </span>
          </div>
        </div>

        {/* Right: Quick Links / Socials */}
        <div className="flex items-center gap-2">
          {profile?.github && (
            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              className="mc-button py-2 px-2.5 text-xs"
              title="GitHub Profile"
            >
              <GithubIcon size={14} />
              <span className="hidden sm:inline font-pixel">GitHub</span>
            </a>
          )}
          {profile?.linkedin && (
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
              className="mc-button py-2 px-2.5 text-xs"
              title="LinkedIn"
            >
              <LinkedinIcon size={14} />
              <span className="hidden sm:inline font-pixel">LinkedIn</span>
            </a>
          )}
          {profile?.resume_url && (
            <a
              href={profile.resume_url}
              target="_blank"
              rel="noreferrer"
              download="Harsh_Koli_CV.pdf"
              className="mc-button mc-button-emerald py-2 px-2.5 text-xs"
              title="Download Resume"
            >
              <span className="font-pixel">CV.pdf</span>
            </a>
          )}

          {/* Minecraft SFX Toggle Button */}
          <button
            type="button"
            onClick={handleToggleSound}
            className="mc-button py-2 px-2 text-xs"
            title={soundEnabled ? 'Mute Minecraft SFX' : 'Enable Minecraft SFX'}
            aria-label="Toggle Sound Effects"
          >
            {soundEnabled ? (
              <Volume2 size={14} className="text-[#84CC16]" />
            ) : (
              <VolumeX size={14} className="text-zinc-500" />
            )}
          </button>
        </div>

      </div>
    </header>
  );
}
