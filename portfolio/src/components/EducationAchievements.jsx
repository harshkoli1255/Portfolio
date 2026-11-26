import React from 'react';
import { Award, Trophy, BookmarkCheck, ExternalLink, Calendar } from 'lucide-react';

export default function EducationAchievements({ achievements = [], hackathons = [], certifications = [] }) {
  const allItems = [
    ...achievements.map(a => ({ ...a, type: 'Achievement' })),
    ...hackathons.map(h => ({ ...h, type: 'Hackathon' })),
    ...certifications.map(c => ({ ...c, type: 'Certification' }))
  ];

  if (allItems.length === 0) return null;

  return (
    <section id="achievements" className="py-24 sm:py-32 px-4 sm:px-6 lg:px-12 max-w-7xl mx-auto">
      
      {/* Section Header */}
      <div className="max-w-2xl mb-14">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider font-mono bg-purple-600/10 text-purple-800 border border-purple-600/20">
          Honors & Credentials
        </span>
        <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-900 mt-3 leading-tight">
          Recognitions, hackathons & credentials
        </h2>
        <p className="text-slate-700 text-base sm:text-lg mt-3 leading-relaxed">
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
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-mono font-bold bg-purple-50 text-purple-700 border border-purple-200">
                  {item.type}
                </span>
                {item.date && (
                  <span className="text-xs font-mono text-slate-500 font-semibold">
                    {item.date}
                  </span>
                )}
              </div>

              <h3 className="font-bold text-base sm:text-lg text-slate-900 leading-snug">
                {item.title || item.name}
              </h3>

              {item.issuer && (
                <p className="text-xs text-purple-700 font-semibold font-mono">
                  {item.issuer}
                </p>
              )}

              {item.description && (
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed line-clamp-3">
                  {item.description}
                </p>
              )}
            </div>

            {item.credential_url && (
              <a
                href={item.credential_url}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-purple-700 hover:text-purple-900 transition-colors pt-3 border-t border-slate-200/60"
              >
                <span>Verify Credential</span>
                <ExternalLink size={13} />
              </a>
            )}
          </div>
        ))}
      </div>

    </section>
  );
}
