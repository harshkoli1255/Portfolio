import React from 'react';
import { Briefcase, Building, Calendar, CheckCircle2, Award, GraduationCap } from 'lucide-react';

export default function ExperienceTimeline({ experiences = [] }) {
  if (experiences.length === 0) return null;

  return (
    <section id="experience" className="py-20 sm:py-28 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto border-t border-base-content/10">
      
      {/* Section Header */}
      <div className="max-w-2xl mb-14">
        <span className="text-xs font-semibold text-primary uppercase tracking-widest font-mono">
          05 // Experience
        </span>
        <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-base-content mt-2">
          Work History & Roles
        </h2>
        <p className="text-secondary text-base mt-3 leading-relaxed">
          A track record of engineering leadership, high-throughput system architecture, and product delivery.
        </p>
      </div>

      {/* Clean Vertical Timeline */}
      <div className="relative pl-6 sm:pl-8 border-l border-base-content/15 space-y-12">
        {experiences.map((exp, idx) => (
          <div key={`exp-${exp.id || ''}-${idx}`} className="relative group">
            
            {/* Timeline Dot Indicator */}
            <div className="absolute -left-[31px] sm:-left-[39px] top-1.5 w-3.5 h-3.5 rounded-full bg-base-100 border-2 border-primary group-hover:scale-125 group-hover:bg-primary transition-all duration-200"></div>

            {/* Content Card */}
            <div className="surface-card p-6 sm:p-7 space-y-3">
              
              {/* Header: Role & Period */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 sm:gap-4">
                <h3 className="text-lg sm:text-xl font-bold tracking-tight text-base-content group-hover:text-primary transition-colors">
                  {exp.role}
                </h3>
                <span className="text-xs font-mono text-secondary px-2.5 py-1 rounded-md bg-base-200 border border-base-content/6 self-start sm:self-auto">
                  {exp.period}
                </span>
              </div>

              {/* Company / Organization */}
              <div className="flex items-center gap-1.5 text-sm font-medium text-primary">
                <Building size={15} />
                <span>{exp.company}</span>
              </div>

              {/* Description */}
              <p className="text-sm text-secondary leading-relaxed pt-1">
                {exp.description}
              </p>
            </div>

          </div>
        ))}
      </div>

    </section>
  );
}
