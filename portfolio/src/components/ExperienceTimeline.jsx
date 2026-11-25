import React from 'react';
import { Flag, Compass, Calendar, Building, Sparkles, MapPin, ChevronRight } from 'lucide-react';
import { PixelDiamond, PixelButton, QuestBadge } from './game/PixelElements';

export default function ExperienceTimeline({ experiences = [] }) {
  if (experiences.length === 0) return null;

  return (
    <section id="journey" className="py-24 px-4 sm:px-8 relative bg-[#061431] border-t-2 border-[#2b4c8a]">
      {/* Background Pixel Dither Texture */}
      <div className="absolute inset-0 pixel-dither opacity-20 pointer-events-none"></div>

      <div className="max-w-5xl mx-auto relative z-10">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 font-hud text-xs text-[#f7facd] tracking-widest uppercase mb-2">
            <PixelDiamond size={8} color="#f7facd" />
            <span>JOURNEY MAP // SECTOR 06</span>
            <PixelDiamond size={8} color="#f7facd" />
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-[#f3f1e2] tracking-tight font-sans">
            ENGINEERING EXPEDITIONS
          </h2>
          <p className="mt-2 text-sm sm:text-base font-sans text-[#a7b6d6] max-w-xl mx-auto">
            Checkpoints, guilds, and leadership milestones along the continuous technical journey.
          </p>
        </div>

        {/* Winding Quest Roadmap Path */}
        <div className="relative">
          {/* Vertical Winding Dotted Path Line */}
          <div className="absolute top-0 bottom-0 left-4 sm:left-1/2 -translate-x-1/2 w-[3px] border-l-2 border-dashed border-[#2b4c8a] z-0"></div>

          <div className="space-y-12 relative z-10">
            {experiences.map((exp, idx) => {
              const isEven = idx % 2 === 0;

              return (
                <div 
                  key={exp.id || idx}
                  className={`flex flex-col sm:flex-row items-start ${
                    isEven ? 'sm:flex-row-reverse' : ''
                  } gap-6 sm:gap-10`}
                >
                  {/* Waypoint Card Container */}
                  <div className="w-full sm:w-1/2 pl-12 sm:pl-0">
                    <div className="game-card p-6 relative group hover:border-[#a8e27c] transition-all">
                      
                      {/* Checkpoint Banner */}
                      <div className="flex items-center justify-between border-b-2 border-[#2b4c8a] pb-2 mb-4 font-hud text-xs">
                        <span className="text-[#a8e27c] font-bold flex items-center gap-1.5">
                          <Flag size={12} className="text-[#a8e27c]" />
                          CHECKPOINT {String(idx + 1).padStart(2, '0')}
                        </span>
                        <span className="text-[#f7facd] font-mono">
                          {exp.period}
                        </span>
                      </div>

                      {/* Role & Company */}
                      <h3 className="text-lg sm:text-xl font-bold text-[#f3f1e2] font-sans group-hover:text-[#a8e27c] transition-colors mb-1">
                        {exp.role}
                      </h3>
                      <div className="text-sm font-hud text-[#6ad5e7] uppercase tracking-wider mb-3 flex items-center gap-1.5">
                        <Building size={14} />
                        <span>{exp.company}</span>
                      </div>

                      {/* Description */}
                      <p className="text-xs sm:text-sm text-[#a7b6d6] font-sans leading-relaxed mb-4">
                        {exp.description}
                      </p>

                      {/* Station Status Footer */}
                      <div className="pt-2 border-t border-[#2b4c8a]/60 flex items-center justify-between text-[11px] font-hud text-[#a7b6d6]">
                        <span>REALM: PRODUCTION</span>
                        <span className="text-[#a8e27c] font-bold">STATUS: COMPLETED</span>
                      </div>
                    </div>
                  </div>

                  {/* Waypoint Node Center Marker */}
                  <div className="absolute left-4 sm:left-1/2 -translate-x-1/2 flex items-center justify-center">
                    <div className="w-8 h-8 bg-[#061431] border-2 border-[#a8e27c] flex items-center justify-center shadow-[0_0_0_2px_#061431,2px_2px_0_0_#061431] rotate-45 group-hover:scale-110 transition-transform">
                      <div className="w-2.5 h-2.5 bg-[#a8e27c]"></div>
                    </div>
                  </div>

                  {/* Empty Spacer Column for Alignment */}
                  <div className="hidden sm:block sm:w-1/2"></div>
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
}
