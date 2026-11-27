import React, { useState } from 'react';
import { GitPullRequest, GitMerge, GitCommit, ExternalLink, Building2, GitBranch } from 'lucide-react';

export default function OpenSourceSection({ openSourceData }) {
  const contributions = openSourceData?.contributions || [];
  const [activeOrg, setActiveOrg] = useState('ALL');

  const orgs = ['ALL', ...new Set(contributions.map((c) => c.org).filter(Boolean))];

  const filteredContributions = activeOrg === 'ALL'
    ? contributions
    : contributions.filter((c) => c.org === activeOrg);

  if (contributions.length === 0) return null;

  const getStatusBadge = (status) => {
    switch (status?.toLowerCase()) {
      case 'merged':
        return (
          <span className="badge-tag bg-[#4A044E] text-[#E879F9] border border-[#E879F9]/50 font-pixel">
            ✨ ENCHANTED / MERGED
          </span>
        );
      case 'open':
        return (
          <span className="badge-tag bg-[#064E3B] text-[#34D399] border border-[#34D399]/50 font-pixel">
            🟢 IN FORGE / OPEN
          </span>
        );
      default:
        return (
          <span className="badge-tag bg-[#1E293B] text-zinc-300 border border-zinc-700 font-pixel">
            ◆ {status || 'PR'}
          </span>
        );
    }
  };

  return (
    <section id="opensource" className="py-24 sm:py-32 px-4 sm:px-6 lg:px-12 max-w-7xl mx-auto">
      
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-6">
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-[#1A1016] border border-[#EF4444]/30 text-xs font-jersey text-[#EF4444] tracking-wider">
            <span>💎 Chapter 03 // Upstream Realm & CNCF Contributions</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-jersey text-white mt-3 leading-tight tracking-wide">
            Upstream contributions to core ecosystems
          </h2>
          <p className="text-zinc-300 text-sm sm:text-base mt-3 leading-relaxed font-sans">
            Real peer-reviewed pull requests to CNCF OpenTelemetry, improving telemetry collectors and SDK performance.
          </p>
        </div>

        {/* Org Filter Pills */}
        {orgs.length > 2 && (
          <div className="flex flex-wrap gap-1.5 self-start md:self-end">
            {orgs.map((org) => (
              <button
                key={org}
                type="button"
                onClick={() => setActiveOrg(org)}
                className={`mc-button text-xs py-1.5 px-3 ${
                  activeOrg === org ? 'mc-button-primary' : ''
                }`}
              >
                {org}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Upstream Contributions Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
        {filteredContributions.map((pr, idx) => (
          <div
            key={pr.id || pr.pr_number || idx}
            className="surface-card p-6 sm:p-7 flex flex-col justify-between space-y-6"
          >
            <div className="space-y-4">
              {/* Top Meta: Org & Status */}
              <div className="flex items-center justify-between gap-2">
                <span className="badge-tag bg-[#1C1A2E] text-[#A78BFA] border border-[#A78BFA]/40 font-pixel">
                  🏛️ {pr.org || 'open-telemetry'}
                </span>
                {getStatusBadge(pr.status)}
              </div>

              {/* Title & PR Number */}
              <div>
                <a
                  href={pr.pr_url}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex items-start justify-between gap-2"
                >
                  <h3 className="text-sm sm:text-base font-bold font-pixel text-white group-hover:text-[#00F0FF] transition-colors leading-snug">
                    {pr.title}
                  </h3>
                  <ExternalLink size={16} className="text-zinc-400 group-hover:text-[#00F0FF] flex-shrink-0 mt-1 transition-colors" />
                </a>
                <div className="flex items-center gap-2 mt-2 text-xs font-mono text-zinc-400">
                  <span className="font-bold text-[#00F0FF]">#{pr.pr_number}</span>
                  <span>•</span>
                  <span className="truncate">{pr.repo}</span>
                </div>
              </div>

              {/* Description */}
              {pr.description && (
                <p className="text-xs text-zinc-300 leading-relaxed font-sans line-clamp-3">
                  {pr.description}
                </p>
              )}
            </div>

            {/* Bottom Details & Link */}
            <div className="pt-4 border-t border-black/60 flex items-center justify-between text-xs font-pixel text-zinc-400">
              <span className="flex items-center gap-1.5 text-emerald-400">
                <GitBranch size={13} />
                <span>Upstream PR</span>
              </span>

              <a
                href={pr.pr_url}
                target="_blank"
                rel="noreferrer"
                className="mc-button text-xs py-1 px-2.5"
              >
                Inspect on GitHub →
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
