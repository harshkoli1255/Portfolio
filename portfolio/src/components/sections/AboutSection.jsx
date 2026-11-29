import React, { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowUpRight,
  FileText,
  Terminal,
  BookOpen,
  GitPullRequest,
  GraduationCap,
  Sparkles,
} from 'lucide-react';
import { GitHubIcon, LinkedInIcon } from '../BrandIcons';
import { EASE_OUT } from '../../experience/motionTokens';
import { VERIFIED_PROFILE } from '../../data/profileData';
import {
  normalizeOpenSource,
  sanitizePublicProfile,
} from '../../utils/dataNormalizers';

const FOCUS_TABS = [
  { id: 'overview', label: 'Engineering Focus', Icon: Terminal },
  { id: 'interests', label: 'Systems & Interests', Icon: BookOpen },
  { id: 'opensource', label: 'Open Source Journey', Icon: GitPullRequest },
];

export default function AboutSection({
  profile: rawProfile,
  projects = [],
  openSource = [],
  projectCount,
}) {
  const [activeTab, setActiveTab] = useState('overview');

  const profile = useMemo(() => sanitizePublicProfile(rawProfile), [rawProfile]);
  const contributions = useMemo(() => normalizeOpenSource(openSource), [openSource]);

  const collectorStats = useMemo(() => {
    const s = openSource?.stats?.collectorContrib;
    if (s) return s;
    const rows = contributions.filter(
      (c) => c.repo.toLowerCase() === 'open-telemetry/opentelemetry-collector-contrib'
    );
    return {
      merged: rows.filter((c) => c.status === 'merged').length,
      open: rows.filter((c) => c.status === 'open' || c.status === 'draft').length,
    };
  }, [openSource, contributions]);

  const featuredCount = useMemo(() => {
    if (Array.isArray(projects) && projects.length > 0) {
      const feat = projects.filter((p) => p.featured).length;
      return feat > 0 ? feat : projects.length;
    }
    return projectCount ?? 0;
  }, [projects, projectCount]);

  const mergedTimeline = useMemo(() => {
    return contributions
      .filter((c) => c.status === 'merged')
      .slice(0, 5);
  }, [contributions]);

  return (
    <section
      id="about"
      data-chapter="about"
      aria-labelledby="about-heading"
      className="relative z-10 py-24 sm:py-32 px-5 sm:px-8 lg:px-12 scroll-mt-24"
    >
      <div className="max-w-7xl mx-auto w-full town-surface p-6 sm:p-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          {/* Left Identity & Biography Column */}
          <div className="md:col-span-6 flex flex-col gap-4">
            <div className="flex items-center gap-4">
              <div
                aria-hidden="true"
                className="w-14 h-14 rounded-2xl bg-[#D45A45] text-[#FBF8EE] flex items-center justify-center font-display font-extrabold text-xl shadow-sm shrink-0"
              >
                HK
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#D45A45]">
                  Developer Cottage · About Me
                </p>
                <h2
                  id="about-heading"
                  className="font-display font-bold text-2xl sm:text-3xl text-[#243E32] leading-tight"
                >
                  {VERIFIED_PROFILE.heading}
                </h2>
                <p className="text-sm font-medium text-[#4164AD] mt-0.5">
                  {VERIFIED_PROFILE.title}
                </p>
              </div>
            </div>

            <div className="space-y-2.5 text-sm text-[#243E32]/90 leading-relaxed">
              {VERIFIED_PROFILE.paragraphs.map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>

            <blockquote className="pl-3.5 border-l-2 border-[#D45A45] text-xs sm:text-sm font-medium italic text-[#466155]">
              &ldquo;{VERIFIED_PROFILE.statement}&rdquo;
            </blockquote>

            {/* Links */}
            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              <a
                href={profile.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#244C3C] text-[#FBF8EE] text-xs font-semibold hover:bg-[#1a382c] transition-colors town-focus min-h-[38px]"
              >
                <GitHubIcon className="w-3.5 h-3.5" />
                <span>GitHub</span>
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#F6F1E2] border border-[#243E32]/15 text-[#243E32] text-xs font-semibold hover:border-[#4164AD] transition-colors town-focus min-h-[38px]"
              >
                <LinkedInIcon className="w-3.5 h-3.5 text-[#4164AD]" />
                <span>LinkedIn</span>
              </a>
              {profile.resume_url && (
                <a
                  href={profile.resume_url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#F2B8A6]/35 border border-[#D45A45]/25 text-[#243E32] text-xs font-semibold hover:bg-[#F2B8A6]/55 transition-colors town-focus min-h-[38px]"
                >
                  <FileText className="w-3.5 h-3.5 text-[#D45A45]" aria-hidden="true" />
                  <span>Resume</span>
                </a>
              )}
            </div>

            {/* Dynamic Verified Statistics */}
            <div className="grid grid-cols-3 gap-2.5 pt-3 border-t border-[#243E32]/10">
              <div className="rounded-xl bg-[#F6F1E2] border border-[#243E32]/10 p-3">
                <p className="text-[11px] font-medium text-[#466155]">Featured Projects</p>
                <p className="mt-0.5 font-display font-bold text-xl text-[#243E32]" data-about-stat="featured">
                  {featuredCount}
                </p>
              </div>
              <div className="rounded-xl bg-[#F6F1E2] border border-[#243E32]/10 p-3">
                <p className="text-[11px] font-medium text-[#466155]">Merged Collector PRs</p>
                <p className="mt-0.5 font-display font-bold text-xl text-purple-700" data-about-stat="merged">
                  {collectorStats.merged}
                </p>
              </div>
              <div className="rounded-xl bg-[#F6F1E2] border border-[#243E32]/10 p-3">
                <p className="text-[11px] font-medium text-[#466155]">Open Collector PRs</p>
                <p className="mt-0.5 font-display font-bold text-xl text-emerald-700" data-about-stat="open">
                  {collectorStats.open}
                </p>
              </div>
            </div>
          </div>

          {/* Right Interactive Tabs & Education Column */}
          <div className="md:col-span-6 flex flex-col gap-4">
            {/* Tab Bar */}
            <div role="tablist" aria-label="Engineering biography tabs" className="flex flex-wrap gap-2">
              {FOCUS_TABS.map(({ id, label, Icon }) => {
                const isActive = activeTab === id;
                return (
                  <button
                    key={id}
                    role="tab"
                    type="button"
                    aria-selected={isActive}
                    onClick={() => setActiveTab(id)}
                    className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-semibold transition-colors town-focus cursor-pointer min-h-[38px] ${
                      isActive
                        ? 'bg-[#D45A45] text-white shadow-xs'
                        : 'bg-[#F6F1E2] border border-[#243E32]/12 text-[#243E32] hover:border-[#D45A45]/40'
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{label}</span>
                  </button>
                );
              })}
            </div>

            {/* Tab Panel */}
            <div className="rounded-2xl bg-[#F6F1E2]/70 border border-[#243E32]/12 p-4 sm:p-5 min-h-[250px]">
              <AnimatePresence mode="wait">
                {activeTab === 'overview' && (
                  <motion.div
                    key="overview"
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.2, ease: EASE_OUT }}
                    className="space-y-3"
                  >
                    {VERIFIED_PROFILE.engineeringFocus.map((item) => (
                      <div
                        key={item.area}
                        className="rounded-xl bg-[#FBF8EE] border border-[#243E32]/10 p-3"
                      >
                        <p className="font-display font-bold text-sm text-[#243E32]">
                          {item.area}
                        </p>
                        <p className="mt-1 text-xs text-[#466155] leading-relaxed">
                          {item.summary}
                        </p>
                      </div>
                    ))}
                  </motion.div>
                )}

                {activeTab === 'interests' && (
                  <motion.div
                    key="interests"
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.2, ease: EASE_OUT }}
                    className="space-y-4"
                  >
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wider text-[#244C3C] mb-2">
                        Established Practical Experience
                      </p>
                      <ul className="space-y-1.5">
                        {VERIFIED_PROFILE.systemsAndInterests.established.map((item) => (
                          <li
                            key={item}
                            className="text-xs text-[#243E32] bg-[#FBF8EE] border border-[#243E32]/10 rounded-lg px-3 py-2"
                          >
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wider text-[#4164AD] mb-2 flex items-center gap-1.5">
                        <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Currently Exploring &amp; Learning</span>
                      </p>
                      <div className="flex flex-wrap gap-1.5">
                        {VERIFIED_PROFILE.systemsAndInterests.exploring.map((item) => (
                          <span
                            key={item}
                            className="px-3 py-1.5 rounded-full bg-[#DCE8F4]/70 border border-[#4164AD]/20 text-xs font-medium text-[#243E32]"
                          >
                            {item}
                          </span>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                )}

                {activeTab === 'opensource' && (
                  <motion.div
                    key="opensource"
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.2, ease: EASE_OUT }}
                    className="space-y-2.5"
                  >
                    <p className="text-xs font-semibold text-[#466155]">
                      Recent verified merged milestones in upstream repositories:
                    </p>
                    {mergedTimeline.length === 0 ? (
                      <p className="text-xs text-[#466155]">
                        Upstream OpenTelemetry pull requests load dynamically from GitHub.
                      </p>
                    ) : (
                      <ul className="space-y-2">
                        {mergedTimeline.map((pr) => (
                          <li
                            key={pr.id}
                            className="rounded-xl bg-[#FBF8EE] border border-[#243E32]/10 p-3 flex items-start justify-between gap-2"
                          >
                            <div className="min-w-0">
                              <div className="flex items-center gap-2 text-[11px]">
                                <span className="font-mono font-semibold text-purple-700">
                                  #{pr.prNumber}
                                </span>
                                <span className="font-mono text-[#466155] truncate">
                                  {pr.repo}
                                </span>
                              </div>
                              <p className="mt-0.5 text-xs font-semibold text-[#243E32] line-clamp-1">
                                {pr.title}
                              </p>
                            </div>
                            {pr.prUrl && (
                              <a
                                href={pr.prUrl}
                                target="_blank"
                                rel="noreferrer"
                                className="text-xs font-semibold text-[#4164AD] hover:underline shrink-0"
                              >
                                PR ↗
                              </a>
                            )}
                          </li>
                        ))}
                      </ul>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Compact Verified Education Card */}
            <div className="rounded-2xl bg-[#F6F1E2] border border-[#243E32]/12 p-4 flex items-start gap-3">
              <div className="w-9 h-9 rounded-xl bg-[#244C3C] text-[#FBF8EE] flex items-center justify-center shrink-0">
                <GraduationCap className="w-4 h-4" aria-hidden="true" />
              </div>
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-wider text-[#466155]">
                  Education · {VERIFIED_PROFILE.education.period}
                </p>
                <p className="font-display font-bold text-sm text-[#243E32]">
                  {VERIFIED_PROFILE.education.institution}
                </p>
                <p className="text-xs text-[#466155]">
                  {VERIFIED_PROFILE.education.degree}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
