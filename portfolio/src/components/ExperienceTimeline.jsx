import React from 'react';

export default function ExperienceTimeline({ experiences = [] }) {
  if (experiences.length === 0) return null;

  return (
    <section className="py-16 sm:py-24 px-6 max-w-[1200px] mx-auto border-t border-[#292E2A]">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        <div className="lg:col-span-4 space-y-3">
          <p className="text-xs font-mono text-[#A8C5AD]">Experience</p>
          <h2 className="text-2xl sm:text-3xl font-semibold text-[#F4F5F2] leading-tight">
            Engineering Roles
          </h2>
          <p className="text-sm text-[#A1AAA3] leading-relaxed">
            Production systems delivery, backend architecture, and open-source collaboration.
          </p>
        </div>

        <div className="lg:col-span-8 border-l border-[#292E2A] pl-6 sm:pl-8 space-y-10">
          {experiences.map((exp, idx) => (
            <article key={`exp-${exp.id || ''}-${idx}`} className="relative space-y-2">
              <span
                aria-hidden="true"
                className="hidden sm:block absolute -left-[37px] top-2 w-2 h-2 rounded-full bg-[#D1BA96]"
              />

              <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                <h3 className="text-lg font-medium text-[#F4F5F2]">{exp.role}</h3>
                <span className="text-xs font-mono text-[#7D877F]">{exp.period}</span>
              </div>

              <div className="text-xs font-mono text-[#A8C5AD]">{exp.company}</div>

              <p className="text-sm text-[#A1AAA3] leading-relaxed max-w-[65ch] pt-1">
                {exp.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
