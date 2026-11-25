import React, { useState } from 'react';
import { Award, Trophy, BookmarkCheck, ExternalLink, Calendar } from 'lucide-react';

export default function EducationAchievements({ achievements = [], hackathons = [], certifications = [] }) {
  const allItems = [
    ...achievements.map(a => ({ ...a, type: 'Achievement' })),
    ...hackathons.map(h => ({ ...h, type: 'Hackathon' })),
    ...certifications.map(c => ({ ...c, type: 'Certification' }))
  ];

  if (allItems.length === 0) return null;

  return (
    <section id="achievements" className="py-20 sm:py-28 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto border-t border-base-content/10">
      
      {/* Section Header */}
      <div className="max-w-2xl mb-12">
        <span className="text-xs font-semibold text-primary uppercase tracking-widest font-mono">
          06 // Honors & Certifications
        </span>
        <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-base-content mt-2">
          Recognitions & Credentials
        </h2>
        <p className="text-secondary text-base mt-3 leading-relaxed">
          Verified certifications, competitive hackathon placements, and professional honors.
        </p>
      </div>

      {/* Grid of Compact Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {allItems.map((item, idx) => (
          <div
            key={`cred-${item.type}-${item.id || idx}-${idx}`}
            className="surface-card p-5 sm:p-6 flex flex-col justify-between hover:border-primary/40 transition-all duration-200"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="badge-tag text-xs font-mono">
                  {item.type}
                </span>
                {item.date && (
                  <span className="text-xs font-mono text-secondary">
                    {item.date}
                  </span>
                )}
              </div>

              <h3 className="font-semibold text-base text-base-content leading-snug">
                {item.title || item.name}
              </h3>

              {item.issuer && (
                <p className="text-xs text-primary font-medium">
                  {item.issuer}
                </p>
              )}

              {item.description && (
                <p className="text-xs text-secondary leading-relaxed line-clamp-3">
                  {item.description}
                </p>
              )}
            </div>

            {item.url && (
              <div className="pt-4 mt-2 border-t border-base-content/6">
                <a
                  href={item.url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-primary hover:underline"
                >
                  <span>Verify Credential</span>
                  <ExternalLink size={12} />
                </a>
              </div>
            )}
          </div>
        ))}
      </div>

    </section>
  );
}
