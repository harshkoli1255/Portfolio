import React from 'react';
import { Building } from 'lucide-react';

export default function ExperienceTimeline({ experiences = [] }) {
  if (experiences.length === 0) return null;

  return (
    <section id="experience" className="py-24 sm:py-32 px-4 sm:px-6 lg:px-12 max-w-5xl mx-auto">
      
      {/* Section Header */}
      <div className="max-w-2xl mb-14">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-[#1A1829] border border-[#38BDF8]/30 text-xs font-jersey text-[#38BDF8] tracking-wider">
          <span>🧭 Chapter 05 // Experience & Milestones</span>
        </div>
        <h2 className="text-3xl sm:text-5xl font-jersey text-white mt-3 leading-tight tracking-wide">
          Work history & engineering roles
        </h2>
        <p className="text-zinc-300 text-sm sm:text-base mt-3 leading-relaxed font-sans">
          Practical track record across high-throughput distributed systems, full-stack application delivery, and collaborative open-source engineering.
        </p>
      </div>

      {/* Clean Vertical Timeline */}
      <div className="relative pl-6 sm:pl-8 border-l-2 border-[#00F0FF]/40 space-y-10">
        {experiences.map((exp, idx) => (
          <div key={`exp-${exp.id || ''}-${idx}`} className="relative group">
            
            {/* Timeline Square Pixel Indicator */}
            <div className="absolute -left-[31px] sm:-left-[39px] top-1.5 w-3.5 h-3.5 bg-[#00F0FF] border-2 border-black shadow-[inset_1px_1px_0px_#FFFFFF] group-hover:scale-125 transition-transform" />

            {/* Content Card */}
            <div className="surface-card p-6 sm:p-7 space-y-3">
              
              {/* Header: Role & Period */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 sm:gap-4">
                <h3 className="text-base sm:text-lg font-pixel font-bold text-white group-hover:text-[#00F0FF] transition-colors">
                  {exp.role}
                </h3>
                <span className="badge-tag text-[11px] font-pixel text-[#00F0FF] self-start sm:self-auto">
                  {exp.period}
                </span>
              </div>

              {/* Company / Organization */}
              <div className="flex items-center gap-1.5 text-xs font-pixel text-[#84CC16]">
                <Building size={14} />
                <span>{exp.company}</span>
              </div>

              {/* Description */}
              <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed font-sans pt-1">
                {exp.description}
              </p>
            </div>

          </div>
        ))}
      </div>

    </section>
  );
}
