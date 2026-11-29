import React, { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowUpRight,
  GitMerge,
  GitPullRequest,
  CircleX,
  FileEdit,
  ChevronDown,
  Clock,
  ExternalLink,
} from 'lucide-react';
import { normalizeOpenSource } from '../../utils/dataNormalizers';
import { EASE_OUT, FILTER_LAYOUT_SPRING } from '../../experience/motionTokens';

const STATUS_META = {
  merged: {
    label: 'Merged',
    Icon: GitMerge,
    badgeClass: 'bg-purple-500/12 text-purple-700 border-purple-500/25',
  },
  open: {
    label: 'Open',
    Icon: GitPullRequest,
    badgeClass: 'bg-emerald-500/12 text-emerald-700 border-emerald-500/25',
  },
  closed: {
    label: 'Closed',
    Icon: CircleX,
    badgeClass: 'bg-rose-500/10 text-rose-700 border-rose-500/20',
  },
  draft: {
    label: 'Draft',
    Icon: FileEdit,
    badgeClass: 'bg-slate-500/12 text-slate-700 border-slate-500/25',
  },
};

const STATUS_FILTERS = ['all', 'merged', 'open', 'closed', 'draft'];

function formatShortDate(iso) {
  if (!iso) return '';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return String(iso);
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}

export default function OpenSourceSection({ openSource = [], loading = false }) {
  const [statusFilter, setStatusFilter] = useState('all');
  const [repoFilter, setRepoFilter] = useState('all');
  const [expandedId, setExpandedId] = useState(null);

  const contributions = useMemo(() => normalizeOpenSource(openSource), [openSource]);

  const repositories = useMemo(() => {
    const set = new Set();
    for (const item of contributions) {
      if (item.repo) set.add(item.repo);
    }
    return ['all', ...Array.from(set)];
  }, [contributions]);

  const collectorStats = useMemo(() => {
    const serverStats = openSource?.stats?.collectorContrib;
    if (serverStats) return serverStats;
    const rows = contributions.filter(
      (c) => c.repo.toLowerCase() === 'open-telemetry/opentelemetry-collector-contrib'
    );
    return {
      repo: 'open-telemetry/opentelemetry-collector-contrib',
      url: 'https://github.com/open-telemetry/opentelemetry-collector-contrib',
      total: rows.length,
      merged: rows.filter((c) => c.status === 'merged').length,
      open: rows.filter((c) => c.status === 'open' || c.status === 'draft').length,
      closed: rows.filter((c) => c.status === 'closed').length,
    };
  }, [openSource, contributions]);

  const filtered = useMemo(() => {
    return contributions.filter((item) => {
      const statusOk = statusFilter === 'all' || item.status === statusFilter;
      const repoOk = repoFilter === 'all' || item.repo === repoFilter;
      return statusOk && repoOk;
    });
  }, [contributions, statusFilter, repoFilter]);

  const lastUpdated = openSource?.lastUpdated ? formatShortDate(openSource.lastUpdated) : null;
  const isStale = Boolean(openSource?.isStale);

  return (
    <section
      id="open-source"
      data-chapter="open-source"
      aria-labelledby="oss-heading"
      className="relative z-10 py-24 sm:py-32 px-5 sm:px-8 lg:px-12 scroll-mt-24"
    >
      <div className="max-w-7xl mx-auto w-full town-surface p-6 sm:p-8">
        {/* Header & Last Updated */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-[#244C3C]">
              Collaboration HQ
            </p>
            <h2
              id="oss-heading"
              className="mt-1 font-display font-bold text-3xl sm:text-4xl text-[#243E32]"
            >
              Open Source Contributions
            </h2>
            <p className="mt-1.5 text-sm sm:text-base text-[#466155]">
              Verified upstream pull requests across OpenTelemetry collectors, SDKs, and tooling.
            </p>
          </div>

          <div className="flex items-center gap-3 flex-wrap text-xs text-[#466155]">
            {lastUpdated && (
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F6F1E2] border border-[#243E32]/12">
                <Clock className="w-3.5 h-3.5 text-[#244C3C]" aria-hidden="true" />
                <span>
                  Updated {lastUpdated}
                  {isStale ? ' (cached)' : ''}
                </span>
              </span>
            )}
            <a
              href={collectorStats.url}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#244C3C] text-[#FBF8EE] font-semibold hover:bg-[#1a382c] transition-colors town-focus"
            >
              <span>opentelemetry-collector-contrib</span>
              <ExternalLink className="w-3 h-3" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Verified Collector Contrib Summary Strip */}
        <div className="mt-5 grid grid-cols-2 sm:grid-cols-4 gap-3">
          <div className="rounded-xl bg-[#F6F1E2] border border-[#243E32]/12 p-3.5">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-[#466155]">
              Collector Merged
            </p>
            <p className="mt-1 font-display font-bold text-2xl text-purple-700" data-oss-stat="collector-merged">
              {collectorStats.merged}
            </p>
          </div>
          <div className="rounded-xl bg-[#F6F1E2] border border-[#243E32]/12 p-3.5">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-[#466155]">
              Collector Open
            </p>
            <p className="mt-1 font-display font-bold text-2xl text-emerald-700" data-oss-stat="collector-open">
              {collectorStats.open}
            </p>
          </div>
          <div className="rounded-xl bg-[#F6F1E2] border border-[#243E32]/12 p-3.5">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-[#466155]">
              Collector Total
            </p>
            <p className="mt-1 font-display font-bold text-2xl text-[#243E32]" data-oss-stat="collector-total">
              {collectorStats.total}
            </p>
          </div>
          <div className="rounded-xl bg-[#F6F1E2] border border-[#243E32]/12 p-3.5">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-[#466155]">
              All Upstream PRs
            </p>
            <p className="mt-1 font-display font-bold text-2xl text-[#4164AD]" data-oss-stat="all-total">
              {contributions.length}
            </p>
          </div>
        </div>

        {/* Status & Repository Filters */}
        <div className="mt-5 pb-4 border-b border-[#243E32]/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div role="group" aria-label="Filter by status" className="flex items-center gap-1.5 flex-wrap">
            {STATUS_FILTERS.map((f) => {
              const active = statusFilter === f;
              return (
                <button
                  key={f}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setStatusFilter(f)}
                  style={active ? { color: '#FBF8EE' } : undefined}
                  className={`relative px-3.5 py-1.5 rounded-full text-xs font-semibold capitalize transition-colors town-focus cursor-pointer min-h-[36px] ${active
                    ? 'text-[#FBF8EE]'
                    : 'bg-[#F6F1E2] text-[#243E32] border border-[#243E32]/15 hover:border-[#243E32]/30'
                    }`}
                >
                  {active && (
                    <motion.span
                      layoutId="town-oss-status-pill"
                      transition={FILTER_LAYOUT_SPRING}
                      className="absolute inset-0 rounded-full bg-[#244C3C] z-0"
                    />
                  )}
                  <span className="relative z-10">{f}</span>
                </button>
              );
            })}
          </div>

          {repositories.length > 2 && (
            <div className="flex items-center gap-2">
              <label htmlFor="oss-repo-select" className="text-xs font-semibold text-[#466155]">
                Repository:
              </label>
              <div className="relative inline-flex items-center">
                <select
                  id="oss-repo-select"
                  value={repoFilter}
                  onChange={(e) => setRepoFilter(e.target.value)}
                  className="appearance-none rounded-full bg-[#F6F1E2] border border-[#243E32]/15 pl-3.5 pr-9 py-1.5 text-xs font-medium text-[#243E32] town-focus cursor-pointer"
                >
                  {repositories.map((repo) => (
                    <option key={repo} value={repo}>
                      {repo === 'all' ? 'All Repositories' : repo}
                    </option>
                  ))}
                </select>
                <ChevronDown
                  className="w-3.5 h-3.5 text-[#466155] pointer-events-none absolute right-3"
                  aria-hidden="true"
                />
              </div>
            </div>
          )}
        </div>

        {/* Contribution List */}
        {loading ? (
          <p className="mt-6 text-sm text-[#466155]">Loading verified GitHub contributions...</p>
        ) : filtered.length === 0 ? (
          <p className="mt-6 text-sm text-[#466155]">
            No pull requests match this status and repository filter.
          </p>
        ) : (
          <ol className="mt-5 relative pl-5 border-l-2 border-[#244C3C]/20 space-y-3">
            {filtered.map((item) => {
              const statusInfo = STATUS_META[item.status] || STATUS_META.open;
              const StatusIcon = statusInfo.Icon;
              const isExpanded = expandedId === item.id;

              return (
                <motion.li
                  key={item.id}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.18, ease: EASE_OUT }}
                  className="relative"
                >
                  <span
                    aria-hidden="true"
                    className="absolute -left-[25px] top-4 w-2.5 h-2.5 rounded-full bg-[#FBF8EE] border-2 border-[#244C3C]"
                  />

                  <div className="rounded-xl bg-[#FBF8EE] border border-[#243E32]/12 p-3.5 sm:p-4 hover:border-[#243E32]/28 transition-colors">
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div className="min-w-0 flex-1 space-y-1">
                        <div className="flex flex-wrap items-center gap-2 text-xs">
                          <span
                            className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full border font-semibold ${statusInfo.badgeClass}`}
                          >
                            <StatusIcon className="w-3 h-3" aria-hidden="true" />
                            <span>{statusInfo.label}</span>
                          </span>
                          <span className="font-mono font-medium text-[#243E32]">
                            {item.repo}
                          </span>
                          {item.prNumber != null && (
                            <span className="font-mono text-[#4164AD] font-semibold">
                              #{item.prNumber}
                            </span>
                          )}
                          {item.component && (
                            <span className="px-2 py-0.5 rounded bg-[#F6F1E2] text-[11px] font-mono text-[#466155]">
                              {item.component}
                            </span>
                          )}
                          {item.date && (
                            <span className="text-[#466155] text-[11px]">
                              {formatShortDate(item.date)}
                            </span>
                          )}
                        </div>

                        <h3 className="font-display font-bold text-sm sm:text-base text-[#243E32] leading-snug">
                          {item.title}
                        </h3>
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        {item.description && (
                          <button
                            type="button"
                            aria-expanded={isExpanded}
                            onClick={() => setExpandedId(isExpanded ? null : item.id)}
                            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-full bg-[#F6F1E2] border border-[#243E32]/14 text-xs font-semibold text-[#243E32] hover:border-[#243E32]/30 town-focus cursor-pointer"
                          >
                            <span>Summary</span>
                            <ChevronDown
                              className={`w-3.5 h-3.5 transition-transform duration-150 ${isExpanded ? 'rotate-180' : ''
                                }`}
                              aria-hidden="true"
                            />
                          </button>
                        )}
                        {item.prUrl && (
                          <a
                            href={item.prUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-[#244C3C] text-[#FBF8EE] text-xs font-semibold hover:bg-[#1a382c] transition-colors town-focus"
                          >
                            <span>View PR</span>
                            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                          </a>
                        )}
                      </div>
                    </div>

                    <AnimatePresence initial={false}>
                      {isExpanded && item.description && (
                        <motion.p
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.2, ease: EASE_OUT }}
                          className="overflow-hidden mt-2.5 pt-2.5 border-t border-[#243E32]/10 text-xs sm:text-sm text-[#466155] leading-relaxed"
                        >
                          {item.description}
                        </motion.p>
                      )}
                    </AnimatePresence>
                  </div>
                </motion.li>
              );
            })}
          </ol>
        )}
      </div>
    </section>
  );
}
