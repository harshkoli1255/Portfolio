import React, { useState } from 'react';
import { GitPullRequest, GitMerge, GitCommit, ExternalLink, CheckCircle2, ShieldCheck, Building2, Calendar, GitBranch } from 'lucide-react';

export default function OpenSourceSection({ openSourceData }) {
  const contributions = openSourceData?.contributions || [];
  const stats = openSourceData?.stats || {
    totalContributions: contributions.length,
    uniqueOrganizations: new Set(contributions.map((c) => c.org?.toLowerCase())).size,
    mergedCount: contributions.filter((c) => c.status === 'merged').length,
    mergeRate: 100,
  };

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
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-purple-600 text-white font-mono shadow-sm">
            <GitMerge size={13} />
            <span>Merged</span>
          </span>
        );
      case 'open':
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-emerald-600 text-white font-mono shadow-sm">
            <GitPullRequest size={13} />
            <span>Open (In Review)</span>
          </span>
        );
      case 'closed':
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-slate-600 text-white font-mono shadow-sm">
            <GitCommit size={13} />
            <span>Closed</span>
          </span>
        );
      default:
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-slate-700 text-white font-mono shadow-sm">
            <GitPullRequest size={13} />
            <span>{status || 'PR'}</span>
          </span>
        );
    }
  };

  return (
    <section id="opensource" className="py-24 sm:py-32 px-4 sm:px-6 lg:px-12 max-w-7xl mx-auto">
      
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-6">
        <div className="max-w-2xl">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider font-mono bg-emerald-600/10 text-emerald-800 border border-emerald-600/20">
            Chapter 03 // Open Source & CNCF
          </span>
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-900 mt-3 leading-tight">
            Upstream contributions to core ecosystems
          </h2>
          <p className="text-slate-700 text-base sm:text-lg mt-3 leading-relaxed">
            Real peer-reviewed pull requests to CNCF OpenTelemetry, improving telemetry collectors and SDK performance.
          </p>
        </div>

        {/* Org Filter Pills */}
        {orgs.length > 2 && (
          <div className="flex flex-wrap gap-2 self-start md:self-end">
            {orgs.map((org) => (
              <button
                key={org}
                type="button"
                onClick={() => setActiveOrg(org)}
                className={`px-4 py-2 rounded-full text-xs font-bold transition-all cursor-pointer ${
                  activeOrg === org
                    ? 'bg-slate-900 text-white shadow-md'
                    : 'bg-white/80 text-slate-700 hover:text-slate-950 hover:bg-white border border-white/60 shadow-sm'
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
                <span className="inline-flex items-center gap-1.5 text-xs font-mono font-bold text-slate-700 bg-white/90 px-2.5 py-1 rounded-md border border-slate-200">
                  <Building2 size={13} className="text-purple-600" />
                  <span>{pr.org || 'open-telemetry'}</span>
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
                  <h3 className="text-base sm:text-lg font-bold text-slate-900 group-hover:text-purple-700 transition-colors leading-snug">
                    {pr.title}
                  </h3>
                  <ExternalLink size={16} className="text-slate-400 group-hover:text-purple-700 flex-shrink-0 mt-1 transition-colors" />
                </a>
                <div className="flex items-center gap-2 mt-2 text-xs font-mono text-slate-600">
                  <span className="font-bold text-purple-700">#{pr.pr_number}</span>
                  <span>•</span>
                  <span>{pr.repo}</span>
                </div>
              </div>

              {/* Description */}
              {pr.description && (
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed line-clamp-3">
                  {pr.description}
                </p>
              )}
            </div>

            {/* Bottom Details & Link */}
            <div className="pt-4 border-t border-slate-200/60 flex items-center justify-between text-xs font-mono text-slate-600">
              <span className="flex items-center gap-1.5">
                <GitBranch size={13} className="text-emerald-600" />
                <span>Upstream PR</span>
              </span>

              <a
                href={pr.pr_url}
                target="_blank"
                rel="noreferrer"
                className="font-bold text-slate-900 hover:text-purple-700 transition-colors"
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
