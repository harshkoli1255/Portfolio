import React from 'react';
import { Layers, Code2 } from 'lucide-react';

export default function ProjectFallbackPreview({ title = 'Project Preview', category = 'Software Engineering' }) {
  return (
    <div className="w-full h-full min-h-[220px] bg-gradient-to-br from-[#1E293B] to-[#0F172A] text-white p-5 flex flex-col justify-between font-sans select-none border-b border-white/10">
      <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
        <div className="flex items-center gap-2">
          <Layers className="w-4 h-4 text-[#38BDF8]" />
          <span className="text-xs font-semibold text-white/90 truncate max-w-[200px]">{category}</span>
        </div>
        <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-white/10 text-white/60">
          Architecture
        </span>
      </div>

      <div className="py-4 space-y-2">
        <h4 className="font-display font-bold text-xl sm:text-2xl text-white tracking-tight leading-snug">
          {title}
        </h4>
        <div className="flex items-center gap-2 pt-1">
          <span className="inline-flex items-center gap-1 text-xs text-[#38BDF8] font-medium">
            <Code2 className="w-3.5 h-3.5" aria-hidden="true" /> Full-Stack Architecture
          </span>
        </div>
      </div>

      <div className="flex items-center justify-between text-[11px] text-white/50 pt-2 border-t border-white/10">
        <span>Click card to inspect case study</span>
        <span className="font-mono text-white/40">harsh.world</span>
      </div>
    </div>
  );
}
