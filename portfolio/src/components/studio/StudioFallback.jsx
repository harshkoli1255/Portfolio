import React from 'react';
import { Monitor, Compass } from 'lucide-react';

export default function StudioFallback() {
  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 z-0 pointer-events-none overflow-hidden bg-[#F6EEE3]"
    >
      <div className="absolute right-[-6%] top-[14%] w-[480px] h-[480px] rounded-full bg-[#F9D65C]/25 blur-3xl" />
      <div className="absolute left-[-8%] bottom-[10%] w-[420px] h-[420px] rounded-full bg-[#9BC9E1]/25 blur-3xl" />
      <div className="hidden lg:flex absolute right-[8%] top-[24%] w-[360px] h-[360px] rounded-[2.5rem] bg-[#E8DCCB]/75 border border-[#27271F]/10 shadow-[0_24px_60px_rgba(39,39,31,0.08)] flex-col items-center justify-center p-8 text-center">
        <div className="w-16 h-16 rounded-2xl bg-[#FF8800] text-[#FCF8F2] flex items-center justify-center mb-4 shadow-sm">
          <Monitor className="w-8 h-8" />
        </div>
        <p className="font-display font-bold text-lg text-[#27271F]">Harsh&apos;s Developer Studio</p>
        <p className="text-sm text-[#5C5B50] mt-1 flex items-center gap-1.5 justify-center">
          <Compass className="w-3.5 h-3.5 text-[#244C3C]" aria-hidden="true" />
          Static daylight studio view active
        </p>
      </div>
    </div>
  );
}
