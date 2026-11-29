import React from 'react';
import { ArrowUpRight } from 'lucide-react';

export default function AboutSection({ profile, education = [] }) {
  return (
    <section id="about" className="py-16 sm:py-24 px-6 max-w-[1200px] mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        <div className="lg:col-span-4 space-y-4">
          <p className="text-xs font-mono text-[#A8C5AD]">About</p>
          <h1 className="text-3xl sm:text-5xl font-semibold text-[#F4F5F2] leading-tight">
            {profile?.name || 'Harsh Koli'}
          </h1>
          <p className="text-sm text-[#A1AAA3]">
            {profile?.title || 'Software Developer & Open Source Contributor'}
          </p>
          {profile?.location && (
            <p className="text-xs font-mono text-[#7D877F]">{profile.location}</p>
          )}
          {profile?.avatar_url && (
            <div className="pt-2">
              <img
                src={profile.avatar_url}
                alt={profile.name || 'Harsh Koli'}
                className="w-24 h-24 rounded-md object-cover border border-[#292E2A]"
              />
            </div>
          )}
        </div>

        <div className="lg:col-span-8 space-y-10">
          <div className="space-y-4 text-base text-[#A1AAA3] leading-relaxed max-w-[65ch] border-l border-[#292E2A] pl-6">
            <p>{profile?.bio || 'Biography details have not been published yet.'}</p>
          </div>

          {education.length > 0 && (
            <div className="pt-8 border-t border-[#292E2A] space-y-5">
              <h2 className="text-xs font-mono text-[#7D877F]">Education</h2>
              <div className="divide-y divide-[#292E2A] border-t border-[#292E2A]">
                {education.map((item) => (
                  <div
                    key={item.id || item.institution}
                    className="py-4 flex flex-col sm:flex-row sm:items-baseline justify-between gap-2"
                  >
                    <div>
                      <div className="text-sm font-medium text-[#F4F5F2]">{item.degree}</div>
                      <div className="text-xs text-[#A8C5AD] mt-0.5">{item.institution}</div>
                      {item.description && (
                        <p className="text-xs text-[#7D877F] mt-1.5 max-w-[60ch]">{item.description}</p>
                      )}
                    </div>
                    {item.period && (
                      <span className="text-xs font-mono text-[#D1BA96] flex-shrink-0">{item.period}</span>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {profile?.github && (
            <div>
              <a
                href={profile.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-[#A8C5AD] hover:text-[#F4F5F2] transition-colors"
              >
                <span>Follow engineering work on GitHub</span>
                <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
