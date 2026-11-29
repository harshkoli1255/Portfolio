import React from 'react';
import { ExternalLink } from 'lucide-react';

export default function EducationAchievements({ achievements = [], hackathons = [], certifications = [] }) {
  const allItems = [
    ...achievements.map((a) => ({ ...a, type: 'Recognition' })),
    ...hackathons.map((h) => ({ ...h, type: 'Hackathon' })),
    ...certifications.map((c) => ({ ...c, type: 'Certification' })),
  ];

  if (allItems.length === 0) return null;

  return (
    <section className="py-16 sm:py-24 px-6 max-w-[1200px] mx-auto border-t border-[#292E2A]">
      <div className="max-w-2xl mb-10 space-y-2">
        <p className="text-xs font-mono text-[#A8C5AD]">Credentials</p>
        <h2 className="text-2xl sm:text-3xl font-semibold text-[#F4F5F2] leading-tight">
          Recognitions &amp; Certifications
        </h2>
      </div>

      <div className="border-t border-[#292E2A] divide-y divide-[#292E2A]">
        {allItems.map((item, idx) => (
          <article
            key={`cred-${item.type}-${item.id || idx}-${idx}`}
            className="py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
          >
            <div className="space-y-1 max-w-2xl">
              <div className="flex flex-wrap items-center gap-3 text-xs font-mono">
                <span className="text-[#D1BA96]">{item.type}</span>
                {item.issuer && <span className="text-[#A8C5AD]">{item.issuer}</span>}
                {item.date && <span className="text-[#7D877F]">{item.date}</span>}
              </div>
              <h3 className="text-base font-medium text-[#F4F5F2]">
                {item.title || item.name || item.project_name}
              </h3>
              {item.description && (
                <p className="text-sm text-[#A1AAA3] leading-relaxed">{item.description}</p>
              )}
            </div>

            {item.credential_url && (
              <a
                href={item.credential_url}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-mono text-[#A1AAA3] hover:text-[#F4F5F2] flex-shrink-0"
              >
                <span>Verify</span>
                <ExternalLink size={12} aria-hidden="true" />
              </a>
            )}
          </article>
        ))}
      </div>
    </section>
  );
}
