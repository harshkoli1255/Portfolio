import React, { useState, useEffect } from 'react';
import { X } from 'lucide-react';
import { sound } from '../utils/audio';

export default function MinecraftAdvancement({ prCount = 3 }) {
  const [dismissed, setDismissed] = useState(false);
  const [inHero, setInHero] = useState(true);

  useEffect(() => {
    const handleScroll = () => {
      setInHero(window.scrollY < 380);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  if (dismissed || !inHero) return null;

  return (
    <aside
      aria-label="Advancement Notification"
      className="hidden md:block fixed bottom-20 right-4 sm:right-6 z-40 animate-in slide-in-from-bottom-6 duration-500 pointer-events-auto select-none"
    >
      <div className="bg-[#0F1B38]/95 backdrop-blur-md border-2 border-[#1E3A8A] shadow-[0_10px_32px_rgba(0,0,0,0.8)] px-4 py-3 flex items-center gap-3.5 max-w-sm rounded-xs">
        {/* Golden Loot Chest Icon */}
        <div className="w-11 h-11 bg-[#1A264D] border-2 border-[#F59E0B] flex items-center justify-center text-2xl shadow-[inset_1px_1px_0px_#FDE68A] flex-shrink-0">
          👑
        </div>

        {/* Text Details */}
        <div className="flex-1 min-w-0">
          <div className="font-jersey text-base font-bold text-white tracking-wide truncate">
            Upstream CNCF Contributor
          </div>
          <div className="text-[11px] font-mono text-[#38BDF8] flex items-center gap-2 mt-0.5">
            <span className="text-zinc-400 line-through">Draft PR</span>
            <span className="text-emerald-400 font-bold font-pixel">MERGED</span>
            <span>•</span>
            <span className="text-[#F59E0B] font-pixel">{prCount} Upstream PRs</span>
          </div>
          <div className="text-[10px] font-mono text-zinc-400 truncate mt-0.5">
            open-telemetry/opentelemetry-collector-contrib
          </div>
        </div>

        {/* Dismiss Button */}
        <button
          type="button"
          onClick={() => {
            sound.playClick();
            setDismissed(true);
          }}
          className="text-zinc-400 hover:text-white transition-colors cursor-pointer p-1"
          aria-label="Dismiss quest pass banner"
        >
          <X size={15} aria-hidden="true" />
        </button>
      </div>
    </aside>
  );
}
