import React, { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, GitMerge, GitPullRequest, CircleX, ChevronDown } from 'lucide-react';
import { normalizeOpenSource } from '../../utils/dataNormalizers';
import { EASE_OUT } from '../../experience/motionTokens';

const STATUS_META = {
  merged: {
    label: 'Merged',
    Icon: GitMerge,
    badgeClass: 'bg-[#244C3C]/12 text-[#244C3C] border-[#244C3C]/25',
  },
  open: {
    label: 'Open',
    Icon: GitPullRequest,
    badgeClass: 'bg-[#4164AD]/12 text-[#4164AD] border-[#4164AD]/25',
  },
  closed: {
    label: 'Closed',
    Icon: CircleX,
    badgeClass: 'bg-[#D45A45]/12 text-[#D45A45] border-[#D45A45]/25',
  },
};

const FILTERS = ['all', 'merged', 'open'];

export default function OpenSourceSection({ openSource = [], loading = false }) {
  const [statusFilter, setStatusFilter] = useState('all');
  const [expandedId, setExpandedId] = useState(null);

  const contributions = useMemo(() => normalizeOpenSource(openSource), [openSource]);
  const filtered = useMemo(() => {
    if (statusFilter === 'all') return contributions;
    return contributions.filter((item) => item.status === statusFilter);
  }, [contributions, statusFilter]);

  return (
    <section
      id="open-source"
      data-chapter="open-source"
      aria-labelledby="oss-heading"
      className="relative z-10 py-24 sm:py-32 px-5 sm:px-8 lg:px-12 scroll-mt-24"
    >
      <div className="max-w-7xl mx-auto w-full">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.26, ease: EASE_OUT }}
          className="town-surface p-6 sm:p-8"
        >
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <p className="text-xs font-semibold tracking-wide text-[#244C3C]">
                Collaboration HQ
              </p>
              <h2
                id="oss-heading"
                className="mt-1 font-display font-bold text-3xl sm:text-4xl text-[#243E32]"
              >
                Selected Open Source Contributions
              </h2>
              <p className="mt-1.5 text-sm sm:text-base text-[#466155]">
                Upstream pull requests across OpenTelemetry collectors and SDKs.
              </p>
            </div>

            <div className="flex items-center gap-2 flex-wrap">
              {FILTERS.map((f) => {
                const active = statusFilter === f;
                return (
                  <button
                    key={f}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setStatusFilter(f)}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-semibold border capitalize transition-colors town-focus cursor-pointer min-h-[38px] ${
                      active
                        ? 'bg-[#244C3C] text-[#FBF8EE] border-[#244C3C]'
                        : 'bg-[#F6F1E2] text-[#243E32] border-[#243E32]/15 hover:border-[#243E32]/30'
                    }`}
                  >
                    {f}
                  </button>
                );
              })}
            </div>
          </div>

          {loading ? (
            <p className="mt-6 text-sm text-[#466155]">Loading contributions...</p>
          ) : filtered.length === 0 ? (
            <p className="mt-6 text-sm text-[#466155]">
              No open-source contributions match this filter.
            </p>
          ) : (
            <ol className="mt-6 relative pl-6 border-l-2 border-[#244C3C]/20 space-y-4">
              {filtered.map((item) => {
                const statusInfo = STATUS_META[item.status] || STATUS_META.open;
                const StatusIcon = statusInfo.Icon;
                const isExpanded = expandedId === item.id;
                return (
                  <li
                    key={item.id}
                    className="relative rounded-2xl bg-[#F2F7EC]/75 border border-[#244C3C]/14 p-4 sm:p-5"
                  >
                    <span
                      aria-hidden="true"
                      className="absolute -left-[31px] top-6 w-3 h-3 rounded-full bg-[#FBF8EE] border-2 border-[#244C3C]"
                    />
                    <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-2 text-xs">
                          <span
                            className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full border font-semibold ${statusInfo.badgeClass}`}
                          >
                            <StatusIcon className="w-3 h-3" aria-hidden="true" />
                            <span>{statusInfo.label}</span>
                          </span>
                          <span className="font-mono text-[#466155]">
                            {item.org ? `${item.org}/${item.repo}` : item.repo}
                          </span>
                          {item.prNumber ? (
                            <span className="font-mono text-[#4164AD] font-semibold">
                              #{item.prNumber}
                            </span>
                          ) : null}
                          {item.language ? (
                            <span className="text-[#466155] font-medium">· {item.language}</span>
                          ) : null}
                        </div>

                        <h3 className="mt-1.5 font-display font-bold text-base sm:text-lg text-[#243E32]">
                          {item.title}
                        </h3>
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        {item.description ? (
                          <button
                            type="button"
                            aria-expanded={isExpanded}
                            onClick={() => setExpandedId(isExpanded ? null : item.id)}
                            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full border border-[#243E32]/15 bg-[#FBF8EE] text-xs font-semibold text-[#243E32] hover:bg-[#243E32]/6 town-focus min-h-[38px] cursor-pointer"
                          >
                            <span>Summary</span>
                            <ChevronDown
                              className={`w-3.5 h-3.5 transition-transform ${isExpanded ? 'rotate-180' : ''}`}
                              aria-hidden="true"
                            />
                          </button>
                        ) : null}
                        {item.prUrl ? (
                          <a
                            href={item.prUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1 px-3.5 py-1.5 rounded-full border border-[#243E32]/18 bg-[#244C3C] text-xs font-semibold text-[#FBF8EE] hover:bg-[#1a382c] town-focus min-h-[38px]"
                          >
                            <span>View PR</span>
                            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                          </a>
                        ) : null}
                      </div>
                    </div>

                    <AnimatePresence initial={false}>
                      {isExpanded && item.description ? (
                        <motion.p
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.2, ease: EASE_OUT }}
                          className="mt-3 pt-3 border-t border-[#243E32]/10 text-sm text-[#466155] leading-relaxed overflow-hidden"
                        >
                          {item.description}
                        </motion.p>
                      ) : null}
                    </AnimatePresence>
                  </li>
                );
              })}
            </ol>
          )}
        </motion.div>
      </div>
    </section>
  );
}
