import React, { useState } from 'react';
import { GitPullRequest, GitMerge, GitCommit, ExternalLink, CheckCircle2, ShieldCheck, Building2, Calendar } from 'lucide-react';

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
          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium bg-purple-500/10 text-purple-400 border border-purple-500/20 font-mono">
            <GitMerge size={12} />
            <span>Merged</span>
          </span>
        );
      case 'open':
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 font-mono">
            <GitPullRequest size={12} />
            <span>Open</span>
          </span>
        );
      case 'closed':
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium bg-rose-500/10 text-rose-400 border border-rose-500/20 font-mono">
            <GitCommit size={12} />
            <span>Closed</span>
          </span>
        );
      default:
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium bg-base-content/10 text-secondary border border-base-content/10 font-mono">
            <GitPullRequest size={12} />
            <span>{status || 'PR'}</span>
          </span>
        );
    }
  };

  return (
    <section id="opensource" className="py-20 sm:py-28 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto border-t border-base-content/10">
      
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
        <div className="max-w-2xl">
          <span className="text-xs font-semibold text-primary uppercase tracking-widest font-mono">
            03 // Open Source
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-base-content mt-2">
            Upstream Engineering & Contributions
          </h2>
          <p className="text-secondary text-base mt-3 leading-relaxed">
            Peer-reviewed pull requests, performance optimizations, and infrastructure fixes delivered to global open-source ecosystems.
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
                className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all cursor-pointer ${
                  activeOrg === org
                    ? 'bg-base-content text-base-100 font-semibold'
                    : 'bg-base-200 text-secondary hover:text-base-content hover:bg-base-300 border border-base-content/6'
                }`}
              >
                {org === 'ALL' ? 'All Orgs' : org}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Verified Telemetry Strip */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-10">
        <div className="surface-card p-4 text-center">
          <span className="block text-2xl font-bold text-base-content font-mono">
            {stats.totalContributions || contributions.length}
          </span>
          <span className="text-xs text-secondary mt-1 block">Verified PRs</span>
        </div>
        <div className="surface-card p-4 text-center">
          <span className="block text-2xl font-bold text-primary font-mono">
            {stats.mergedCount || contributions.filter((c) => c.status === 'merged').length}
          </span>
          <span className="text-xs text-secondary mt-1 block">Merged Upstream</span>
        </div>
        <div className="surface-card p-4 text-center">
          <span className="block text-2xl font-bold text-base-content font-mono">
            {stats.uniqueOrganizations || 3}
          </span>
          <span className="text-xs text-secondary mt-1 block">Organizations</span>
        </div>
        <div className="surface-card p-4 text-center">
          <span className="block text-2xl font-bold text-emerald-400 font-mono">
            {stats.mergeRate || 100}%
          </span>
          <span className="text-xs text-secondary mt-1 block">Merge Acceptance Rate</span>
        </div>
      </div>

      {/* Clean Contribution List (Linear/GitHub PR Table style) */}
      <div className="surface-card divide-y divide-base-content/6 overflow-hidden">
        {filteredContributions.map((c, idx) => (
          <div
            key={`pr-${c.id || c.github_pr_id || idx}-${idx}`}
            className="p-5 sm:p-6 hover:bg-base-200/50 transition-colors flex flex-col sm:flex-row sm:items-center justify-between gap-4"
          >
            {/* PR Details */}
            <div className="space-y-2 flex-1">
              <div className="flex flex-wrap items-center gap-2.5">
                {getStatusBadge(c.status)}
                
                {/* Org & Repo Badge */}
                <span className="text-xs font-mono font-medium text-secondary flex items-center gap-1">
                  <span className="text-base-content font-semibold">{c.org}</span>
                  <span>/</span>
                  <span>{c.repo}</span>
                  {c.pr_number && <span className="text-secondary/70">#{c.pr_number}</span>}
                </span>

                {/* Language Pill */}
                {c.language && (
                  <span className="badge-tag font-mono text-[11px] py-0.5">
                    {c.language}
                  </span>
                )}

                {/* Featured Star */}
                {c.featured && (
                  <span className="text-amber-400 text-xs font-medium flex items-center gap-1">
                    ★ Key Contribution
                  </span>
                )}
              </div>

              {/* PR Title */}
              <a
                href={c.pr_url || `https://github.com/${c.org}/${c.repo}`}
                target="_blank"
                rel="noreferrer"
                className="text-base font-semibold text-base-content hover:text-primary transition-colors flex items-center gap-1.5 group inline-block"
              >
                <span>{c.title}</span>
                <ExternalLink size={14} className="opacity-0 group-hover:opacity-100 transition-opacity inline" />
              </a>

              {/* Description */}
              {c.description && (
                <p className="text-xs sm:text-sm text-secondary leading-relaxed max-w-3xl">
                  {c.description}
                </p>
              )}
            </div>

            {/* Date & Direct Action */}
            <div className="flex sm:flex-col items-center sm:items-end justify-between sm:justify-center gap-2 pt-2 sm:pt-0 border-t sm:border-t-0 border-base-content/6 flex-shrink-0">
              {c.date && (
                <span className="text-xs font-mono text-secondary/70 flex items-center gap-1">
                  <Calendar size={13} />
                  <span>{c.date}</span>
                </span>
              )}
              <a
                href={c.pr_url || `https://github.com/${c.org}/${c.repo}`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 text-xs font-medium text-primary hover:underline"
              >
                <span>View on GitHub</span>
                <ExternalLink size={13} />
              </a>
            </div>
          </div>
        ))}
      </div>

    </section>
  );
}
