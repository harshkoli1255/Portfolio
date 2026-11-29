import React, { useState } from 'react';
import { Mic, GraduationCap, Clock, ExternalLink } from 'lucide-react';

export default function VivaAIPreview() {
  const [portal, setPortal] = useState('student');

  return (
    <div className="w-full h-full min-h-[220px] bg-[#161329] text-white p-4 flex flex-col justify-between font-sans select-none border-b border-white/10">
      <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
        <div className="flex items-center gap-2">
          <Mic className="w-4 h-4 text-[#A78BFA]" />
          <span className="text-xs font-semibold">VivaAI Voice Examiner</span>
        </div>
        <div className="flex items-center gap-1 bg-white/10 rounded-full p-0.5 text-[10px]">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setPortal('student');
            }}
            className={`px-2 py-0.5 rounded-full cursor-pointer transition-colors ${
              portal === 'student' ? 'bg-[#8B5CF6] text-white font-semibold' : 'text-white/70'
            }`}
          >
            Student
          </button>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setPortal('faculty');
            }}
            className={`px-2 py-0.5 rounded-full cursor-pointer transition-colors ${
              portal === 'faculty' ? 'bg-[#8B5CF6] text-white font-semibold' : 'text-white/70'
            }`}
          >
            Faculty
          </button>
        </div>
      </div>

      {portal === 'student' ? (
        <div className="py-2 space-y-2.5">
          <div className="flex items-center justify-between bg-white/5 rounded-xl p-2.5 border border-white/10">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-full bg-[#8B5CF6]/30 border border-[#A78BFA] flex items-center justify-center animate-pulse">
                <Mic className="w-4 h-4 text-[#C4B5FD]" />
              </div>
              <div>
                <p className="text-xs font-semibold">VoiceOrb Active</p>
                <p className="text-[10px] text-white/60">WebSocket Audio Stream</p>
              </div>
            </div>
            <span className="font-mono text-xs text-[#34D399] flex items-center gap-1">
              <Clock className="w-3 h-3" /> 14:32
            </span>
          </div>
          <p className="text-[11px] text-white/80 bg-[#8B5CF6]/15 border border-[#8B5CF6]/30 rounded-xl p-2.5 italic">
            &ldquo;Explain how consistent hashing minimizes key remapping when scaling nodes.&rdquo;
          </p>
        </div>
      ) : (
        <div className="py-2 space-y-2">
          <div className="bg-white/5 rounded-xl p-2.5 border border-white/10 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <GraduationCap className="w-4 h-4 text-[#FBBF24]" />
              <div>
                <p className="text-xs font-semibold">Faculty Review Board</p>
                <p className="text-[10px] text-white/60">Synced Audio + Rubric Overrides</p>
              </div>
            </div>
            <span className="font-mono text-xs font-bold text-[#34D399]">9.0 / 10</span>
          </div>
          <a
            href="https://viva-ai-8asv.vercel.app/"
            target="_blank"
            rel="noreferrer"
            onClick={(e) => e.stopPropagation()}
            className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-[#C4B5FD] hover:text-white transition-colors"
          >
            <span>Open Faculty Portal</span>
            <ExternalLink className="w-3 h-3" />
          </a>
        </div>
      )}

      <div className="flex items-center justify-between text-[11px] text-white/60 pt-2 border-t border-white/10">
        <span>Next.js 16 · FastAPI · LiveCaptions</span>
        <span className="font-mono text-[#A7F3D0]">Interactive Demo</span>
      </div>
    </div>
  );
}
