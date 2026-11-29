import React, { useState } from 'react';
import { GitPullRequest, GitMerge, ExternalLink } from 'lucide-react';

export default function OpenSourceSection({ openSourceData }) {
  const contributions = openSourceData?.contributions || [];
  const [activeOrg, setActiveOrg] = useState('ALL');

  const orgs = ['ALL', ...new Set(contributions.map((c) => c.org).filter(Boolean))];

  const filteredContributions =
    activeOrg === 'ALL'
      ? contributions
      : contributions.filter((c) => c.org === activeOrg);

  if (contributions.length === 0) return null;

  const getStatusBadge = (status) => {
    const normalized = status?.toLowerCase();
    if (normalized === 'merged') {
      return (
        <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded text-[11px] font-mono bg-[#A8C5AD]/10 text-[#A8C5AD] border border-[#A8C5AD]/30">
          <GitMerge size={12} aria-hidden="true" />
          <span>Merged</span>
        </span>
      );
    }
    if (normalized === 'open') {
      return (
        <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded text-[11px] font-mono bg-[#D1BA96]/10 text-[#D1BA96] border border-[#D1BA96]/30">
          <GitPullRequest size={12} aria-hidden="true" />
          <span>Open</span>
        </span>
      );
    }
    return (
      <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded text-[11px] font-mono bg-[#161917] text-[#A1AAA3] border border-[#292E2A]">
        <span>{status || 'PR'}</span>
      </span>
    );
  };

  return (
    <section id="opensource" className="py-16 sm:py-24 px-6 max-w-[1200px] mx-auto">
      <header className="space-y-4 mb-14 pb-8 border-b border-[#292E2A]">
        <p className="text-xs font-mono text-[#A8C5AD]">Open Source</p>
        <h1 className="text-3xl sm:text-5xl font-semibold text-[#F4F5F2] leading-tight">
          Upstream Contributions
        </h1>
        <p className="text-base text-[#A1AAA3] leading-relaxed max-w-[60ch]">
          Peer-reviewed pull requests to CNCF OpenTelemetry and cloud-native infrastructure repositories.
        </p>

        {orgs.length > 2 && (
          <div className="pt-3 flex items-center gap-2 overflow-x-auto pb-1">
            {orgs.map((org) => (
              <button
                key={org}
                type="button"
                onClick={() => setActiveOrg(org)}
                className={`px-3.5 py-2 rounded-md text-xs font-mono border whitespace-nowrap transition-colors cursor-pointer min-h-[38px] ${
                  activeOrg === org
                    ? 'bg-[#A8C5AD] text-[#0D0F0E] border-[#A8C5AD] font-semibold'
                    : 'bg-[#161917] text-[#A1AAA3] border-[#292E2A] hover:text-[#F4F5F2]'
                }`}
              >
                {org}
              </button>
            ))}
          </div>
        )}
      </header>

      <div className="divide-y divide-[#292E2A]">
        {filteredContributions.map((pr, idx) => (
          <article
            key={pr.id || pr.pr_number || idx}
            className="py-7 flex flex-col sm:flex-row sm:items-start justify-between gap-6 group"
          >
            <div className="space-y-2 max-w-3xl min-w-0">
              <div className="flex flex-wrap items-center gap-2.5 text-xs font-mono">
                <span className="text-[#D1BA96]">{pr.org || 'open-telemetry'}</span>
                <span className="text-[#7D877F]">/</span>
                <span className="text-[#A1AAA3] break-all">{pr.repo}</span>
                {pr.pr_number && <span className="text-[#7D877F]">#{pr.pr_number}</span>}
                {getStatusBadge(pr.status)}
              </div>

              <h2 className="text-lg font-medium text-[#F4F5F2] group-hover:text-[#A8C5AD] transition-colors leading-snug">
                <a href={pr.pr_url} target="_blank" rel="noreferrer">
                  {pr.title}
                </a>
              </h2>

              {pr.description && (
                <p className="text-sm text-[#A1AAA3] leading-relaxed">
                  {pr.description}
                </p>
              )}
            </div>

            {pr.pr_url && (
              <div className="flex-shrink-0 pt-1">
                <a
                  href={pr.pr_url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-mono text-[#A1AAA3] hover:text-[#F4F5F2] border border-[#292E2A] bg-[#161917] hover:border-[#A8C5AD] px-3 py-2 rounded-md transition-colors min-h-[38px]"
                >
                  <span>View PR</span>
                  <ExternalLink size={12} aria-hidden="true" />
                </a>
              </div>
            )}
          </article>
        ))}
      </div>
    </section>
  );
}
