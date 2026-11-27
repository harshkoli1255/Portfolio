import React, { useState } from 'react';
import { X, Trophy, Check } from 'lucide-react';

export default function MinecraftAdvancement({ prCount = 3 }) {
  const [visible, setVisible] = useState(true);

  if (!visible) return null;

  return (
    <aside 
      aria-label="Advancement Notification"
      className="hidden md:block fixed top-20 right-4 sm:right-6 z-40 animate-in slide-in-from-right-8 duration-500 pointer-events-auto select-none"
    >
      <div className="mc-advancement max-w-sm flex items-center justify-between gap-3">
        {/* Advancement Icon Box */}
        <div className="w-10 h-10 bg-[#161822] border-2 border-[#D97706] flex items-center justify-center text-xl shadow-[inset_1px_1px_0px_#FDE68A]">
          💎
        </div>

        {/* Text Details */}
        <div className="flex-1">
          <div className="text-[11px] font-pixel font-bold text-[#F59E0B] tracking-wide flex items-center gap-1.5">
            <span>Advancement Made!</span>
            <span className="text-[9px] text-emerald-400 font-mono">[{prCount} Upstream PRs]</span>
          </div>
          <div className="text-xs font-pixel font-bold text-white mt-0.5">
            Upstream CNCF Contributor
          </div>
          <div className="text-[10px] font-mono text-zinc-400 mt-0.5">
            Merged in open-telemetry/opentelemetry-collector-contrib
          </div>
        </div>

        {/* Dismiss Button */}
        <button
          type="button"
          onClick={() => setVisible(false)}
          className="text-zinc-500 hover:text-white transition-colors cursor-pointer p-1"
          aria-label="Dismiss banner"
        >
          <X size={14} />
        </button>
      </div>
    </aside>
  );
}
