import React from 'react';
import { Briefcase, Building, Calendar, CheckCircle2 } from 'lucide-react';

export default function ExperienceTimeline({ experiences = [] }) {
  if (experiences.length === 0) return null;

  return (
    <section id="experience" className="py-24 sm:py-32 px-4 sm:px-6 lg:px-12 max-w-5xl mx-auto">
      
      {/* Section Header */}
      <div className="max-w-2xl mb-14">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider font-mono bg-indigo-600/10 text-indigo-800 border border-indigo-600/20">
          Chapter 05 // Experience & Milestones
        </span>
        <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-900 mt-3 leading-tight">
          Work history & engineering roles
        </h2>
        <p className="text-slate-700 text-base sm:text-lg mt-3 leading-relaxed">
          Practical track record across high-throughput distributed systems, full-stack application delivery, and collaborative open-source engineering.
        </p>
      </div>

      {/* Clean Vertical Timeline */}
      <div className="relative pl-6 sm:pl-8 border-l-2 border-indigo-400/30 space-y-10">
        {experiences.map((exp, idx) => (
          <div key={`exp-${exp.id || ''}-${idx}`} className="relative group">
            
            {/* Timeline Dot Indicator */}
            <div className="absolute -left-[33px] sm:-left-[41px] top-1.5 w-4 h-4 rounded-full bg-white border-4 border-indigo-600 shadow-sm group-hover:scale-125 transition-transform"></div>

            {/* Content Card */}
            <div className="surface-card p-6 sm:p-7 space-y-3">
              
              {/* Header: Role & Period */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 sm:gap-4">
                <h3 className="text-lg sm:text-xl font-bold tracking-tight text-slate-900 group-hover:text-indigo-700 transition-colors">
                  {exp.role}
                </h3>
                <span className="text-xs font-mono font-bold text-indigo-700 px-3 py-1 rounded-full bg-indigo-50 border border-indigo-200 self-start sm:self-auto">
                  {exp.period}
                </span>
              </div>

              {/* Company / Organization */}
              <div className="flex items-center gap-1.5 text-sm font-bold text-indigo-600">
                <Building size={16} />
                <span>{exp.company}</span>
              </div>

              {/* Description */}
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed pt-1">
                {exp.description}
              </p>
            </div>

          </div>
        ))}
      </div>

    </section>
  );
}
