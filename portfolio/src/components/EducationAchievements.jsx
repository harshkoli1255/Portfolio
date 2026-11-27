import React from 'react';
import { ExternalLink } from 'lucide-react';

export default function EducationAchievements({ achievements = [], hackathons = [], certifications = [] }) {
  const allItems = [
    ...achievements.map(a => ({ ...a, type: 'Advancement' })),
    ...hackathons.map(h => ({ ...h, type: 'Tournament' })),
    ...certifications.map(c => ({ ...c, type: 'Credential' }))
  ];

  if (allItems.length === 0) return null;

  return (
    <section id="achievements" className="py-24 sm:py-32 px-4 sm:px-6 lg:px-12 max-w-7xl mx-auto">
      
      {/* Section Header */}
      <div className="max-w-2xl mb-14">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-[#261E08] border border-[#F59E0B]/40 text-xs font-pixel text-[#F59E0B]">
          <span>🏆 Chapter 06 // Advancements & Credentials</span>
        </div>
        <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-white font-pixel mt-3 leading-tight">
          Recognitions, hackathons & credentials
        </h2>
        <p className="text-zinc-300 text-sm sm:text-base mt-3 leading-relaxed font-sans">
          Verified certifications, competitive hackathon placements, and technical honors.
        </p>
      </div>

      {/* Grid of Compact Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {allItems.map((item, idx) => (
          <div
            key={`cred-${item.type}-${item.id || idx}-${idx}`}
            className="surface-card p-6 flex flex-col justify-between space-y-4"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="badge-tag text-[10px] font-pixel text-[#F59E0B] bg-[#2E2007]">
                  ★ {item.type}
                </span>
                {item.date && (
                  <span className="text-[11px] font-mono text-zinc-400">
                    {item.date}
                  </span>
                )}
              </div>

              <h3 className="font-pixel text-sm sm:text-base font-bold text-white leading-snug">
                {item.title || item.name}
              </h3>

              {item.issuer && (
                <p className="text-xs text-[#00F0FF] font-pixel">
                  {item.issuer}
                </p>
              )}

              {item.description && (
                <p className="text-xs text-zinc-300 leading-relaxed font-sans line-clamp-3">
                  {item.description}
                </p>
              )}
            </div>

            {item.credential_url && (
              <a
                href={item.credential_url}
                target="_blank"
                rel="noreferrer"
                className="mc-button text-xs py-1 px-3 self-start"
              >
                <span>Verify Credential</span>
                <ExternalLink size={12} />
              </a>
            )}
          </div>
        ))}
      </div>

    </section>
  );
}
