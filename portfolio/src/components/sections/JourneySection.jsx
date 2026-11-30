import React, { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Compass,
  Trophy,
  Award,
  Calendar,
  ArrowUpRight,
  ExternalLink,
} from 'lucide-react';
import {
  JOURNEY_CATEGORIES,
  VERIFIED_TIMELINE_MILESTONES,
} from '../../data/journeyData';
import { EASE_OUT, FILTER_LAYOUT_SPRING } from '../../experience/motionTokens';

const CATEGORY_ICONS = {
  timeline: Compass,
  hackathons: Calendar,
  awards: Trophy,
  certifications: Award,
};

export default function JourneySection({
  publicContent,
  darkTheme = false,
  embedded = false,
}) {
  const [activeCat, setActiveCat] = useState('timeline');
  const [selectedId, setSelectedId] = useState(VERIFIED_TIMELINE_MILESTONES[0].id);

  // Only include non-demo, non-sample admin achievements/certifications
  const verifiedAdminRecords = useMemo(() => {
    const raw = Array.isArray(publicContent?.achievements)
      ? publicContent.achievements
      : [];
    return raw.filter(
      (a) => a && !a.is_demo && !/^\[sample\]/i.test(String(a.title || ''))
    );
  }, [publicContent]);

  const hackathons = useMemo(() => {
    const rawHacks = Array.isArray(publicContent?.hackathons)
      ? publicContent.hackathons.filter(
          (h) => h && !h.is_demo && !/^\[sample\]/i.test(String(h.project_name || h.hackathon || ''))
        )
      : [];
    const normalizedHacks = rawHacks.map((h) => ({
      id: `hack-${h.id}`,
      title: h.project_name || h.hackathon,
      organization: h.hackathon,
      date: h.date,
      description: [h.award, h.description].filter(Boolean).join(' — '),
      proof_url: h.link || '',
      category: 'Hackathons',
    }));
    const fromAchievements = verifiedAdminRecords.filter((r) =>
      /hackathon|event|sprint/i.test(`${r.category || ''} ${r.title || ''} ${r.organization || ''}`)
    );
    return [...normalizedHacks, ...fromAchievements];
  }, [publicContent, verifiedAdminRecords]);

  const certifications = useMemo(() => {
    const rawCerts = Array.isArray(publicContent?.certifications)
      ? publicContent.certifications.filter(
          (c) => c && !c.is_demo && !/^\[sample\]/i.test(String(c.name || ''))
        )
      : [];
    const normalizedCerts = rawCerts.map((c) => ({
      id: `cert-${c.id}`,
      title: c.name,
      organization: c.issuer,
      date: c.issue_date,
      description: c.credential_id ? `Credential ID: ${c.credential_id}` : '',
      proof_url:
        c.credential_url ||
        (c.credential_id === 'DvnHg9CpbHPZg76Go'
          ? '/certificates/deloitte-cyber-job-simulation.pdf'
          : ''),
      category: 'Certifications',
    }));
    const fromAchievements = verifiedAdminRecords.filter((r) =>
      /cert|credential|course/i.test(`${r.category || ''} ${r.title || ''} ${r.organization || ''}`)
    );
    return [...normalizedCerts, ...fromAchievements];
  }, [publicContent, verifiedAdminRecords]);

  const awards = useMemo(
    () =>
      verifiedAdminRecords.filter(
        (r) => !hackathons.includes(r) && !certifications.includes(r)
      ),
    [verifiedAdminRecords, hackathons, certifications]
  );

  const selectedMilestone = useMemo(
    () =>
      VERIFIED_TIMELINE_MILESTONES.find((m) => m.id === selectedId) ||
      VERIFIED_TIMELINE_MILESTONES[0],
    [selectedId]
  );

  const activeIdx = VERIFIED_TIMELINE_MILESTONES.findIndex(
    (m) => m.id === selectedMilestone.id
  );
  const progressPct = Math.round(
    ((activeIdx + 1) / VERIFIED_TIMELINE_MILESTONES.length) * 100
  );

  const wrapperClass = embedded
    ? 'w-full'
    : 'relative z-10 py-24 sm:py-32 px-5 sm:px-8 lg:px-12 scroll-mt-24';

  const cardSurface = darkTheme
    ? 'bg-[var(--qv-surface)] border-[var(--qv-border)] text-[var(--qv-text)]'
    : 'bg-[#FBF8EE] border-[#243E32]/12 text-[#243E32]';

  const mutedText = darkTheme ? 'text-[var(--qv-muted)]' : 'text-[#466155]';

  const content = (
    <div className={embedded ? 'w-full' : 'max-w-7xl mx-auto w-full town-surface p-6 sm:p-8'}>
      {/* Heading */}
      <div className="space-y-1.5">
        <p className="text-xs font-semibold uppercase tracking-wider text-[#B45309]">
          Hall of Milestones · My Journey
        </p>
        <h2
          id="journey-heading"
          className={`font-display font-bold text-3xl sm:text-4xl ${
            darkTheme ? 'text-[var(--qv-text)]' : 'text-[#243E32]'
          }`}
        >
          Every step builds a story.
        </h2>
        <p className={`text-sm sm:text-base max-w-2xl ${mutedText}`}>
          A journey through programming, software engineering, hands-on projects and
          open-source collaboration.
        </p>
      </div>

      {/* Interactive Category Tabs */}
      <div
        role="tablist"
        aria-label="My Journey categories"
        className="mt-5 pb-4 border-b border-current/10 flex flex-wrap gap-2"
      >
        {JOURNEY_CATEGORIES.map(({ id, label }) => {
          const Icon = CATEGORY_ICONS[id] || Compass;
          const active = activeCat === id;
          return (
            <button
              key={id}
              role="tab"
              type="button"
              aria-selected={active}
              onClick={() => setActiveCat(id)}
              style={active ? { color: '#FBF8EE' } : undefined}
              className={`relative inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-semibold transition-colors town-focus cursor-pointer min-h-[38px] ${
                active
                  ? 'text-[#FBF8EE]'
                  : darkTheme
                    ? 'bg-[var(--qv-surface)] border border-[var(--qv-border)] text-[var(--qv-text)] hover:border-[var(--qv-accent)]'
                    : 'bg-[#F6F1E2] border border-[#243E32]/14 text-[#243E32] hover:border-[#B45309]/40'
              }`}
            >
              {active && (
                <motion.span
                  layoutId={darkTheme ? 'qv-journey-tab' : 'town-journey-tab'}
                  transition={FILTER_LAYOUT_SPRING}
                  className="absolute inset-0 rounded-full bg-[#B45309] z-0"
                />
              )}
              <Icon className="w-3.5 h-3.5 relative z-10" aria-hidden="true" />
              <span className="relative z-10">{label}</span>
            </button>
          );
        })}
      </div>

      {/* Category Panels */}
      <div className="mt-6">
        <AnimatePresence mode="wait">
          {activeCat === 'timeline' && (
            <motion.div
              key="timeline"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.22, ease: EASE_OUT }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start"
            >
              {/* Left Interactive Timeline */}
              <div className="lg:col-span-6 space-y-2.5">
                <div className="flex items-center justify-between text-xs mb-2">
                  <span className={`font-semibold ${mutedText}`}>
                    Timeline Progression
                  </span>
                  <span className="font-mono font-bold text-[#B45309]">
                    {activeIdx + 1} / {VERIFIED_TIMELINE_MILESTONES.length}
                  </span>
                </div>
                <div className="w-full h-1.5 rounded-full bg-current/10 overflow-hidden mb-3">
                  <motion.div
                    className="h-full rounded-full bg-[#B45309]"
                    animate={{ width: `${progressPct}%` }}
                    transition={{ duration: 0.25, ease: EASE_OUT }}
                  />
                </div>

                {VERIFIED_TIMELINE_MILESTONES.map((m) => {
                  const isSel = m.id === selectedMilestone.id;
                  return (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => setSelectedId(m.id)}
                      style={isSel ? { color: '#FBF8EE' } : undefined}
                      className={`w-full text-left rounded-xl p-3.5 border transition-colors town-focus cursor-pointer ${
                        isSel
                          ? 'bg-[var(--qv-pill-active,#244C3C)] border-[var(--qv-pill-active,#244C3C)] text-[var(--qv-pill-active-text,#FBF8EE)] shadow-sm'
                          : `${cardSurface} hover:border-[#B45309]/45`
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2 text-[11px]">
                        <span
                          className={`font-mono font-semibold ${
                            isSel ? 'text-[#FBE1A0]' : 'text-[#B45309]'
                          }`}
                        >
                          {m.date}
                        </span>
                      </div>
                      <p className="mt-1 font-display font-bold text-sm leading-snug">
                        {m.title}
                      </p>
                    </button>
                  );
                })}
              </div>

              {/* Right Milestone Detail Card */}
              <div className="lg:col-span-6">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={selectedMilestone.id}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.2, ease: EASE_OUT }}
                    data-selected-milestone={selectedMilestone.id}
                    className={`rounded-2xl border p-5 sm:p-6 space-y-4 ${cardSurface}`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="px-3 py-1 rounded-full bg-[#B45309]/12 text-[#B45309] text-xs font-mono font-bold">
                        {selectedMilestone.date}
                      </span>
                      <Award className="w-4 h-4 text-[#244C3C]" aria-hidden="true" />
                    </div>

                    <h3 className="font-display font-bold text-xl sm:text-2xl">
                      {selectedMilestone.title}
                    </h3>

                    <p className={`text-sm leading-relaxed ${mutedText}`}>
                      {selectedMilestone.summary}
                    </p>

                    <div className="flex flex-wrap gap-1.5">
                      {selectedMilestone.tech.map((t) => (
                        <span
                          key={t}
                          className={`px-2.5 py-0.5 rounded-full text-[11px] font-medium border ${
                            darkTheme
                              ? 'bg-[var(--qv-bg)] border-[var(--qv-border)]'
                              : 'bg-[#F6F1E2] border-[#243E32]/12'
                          }`}
                        >
                          {t}
                        </span>
                      ))}
                    </div>

                    <div className="pt-3 border-t border-current/10">
                      <a
                        href={selectedMilestone.linkAnchor}
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#B45309] text-[#FBF8EE] text-xs font-semibold hover:opacity-90 transition-opacity town-focus"
                      >
                        <span>{selectedMilestone.linkLabel}</span>
                        <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </a>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </motion.div>
          )}

          {activeCat !== 'timeline' && (() => {
            const list =
              activeCat === 'hackathons'
                ? hackathons
                : activeCat === 'awards'
                  ? awards
                  : certifications;

            if (list.length === 0) {
              return (
                <motion.div
                  key={`empty-${activeCat}`}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className={`rounded-2xl border p-6 text-center space-y-2 ${cardSurface}`}
                >
                  <p className="font-display font-bold text-base">
                    No verified entries published in this category yet.
                  </p>
                  <p className={`text-xs sm:text-sm max-w-md mx-auto ${mutedText}`}>
                    Verified hackathons, awards, and certificates added via the Admin Dashboard
                    appear here automatically.
                  </p>
                </motion.div>
              );
            }

            return (
              <motion.div
                key={`list-${activeCat}`}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="grid grid-cols-1 md:grid-cols-2 gap-4"
              >
                {list.map((item) => (
                  <div key={item.id || item.title} className={`rounded-2xl border p-5 space-y-2 ${cardSurface}`}>
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className="font-semibold text-[#B45309]">{item.organization || 'Verified'}</span>
                      <span className={mutedText}>{item.date}</span>
                    </div>
                    <h3 className="font-display font-bold text-lg">{item.title}</h3>
                    {item.description && (
                      <p className={`text-xs sm:text-sm ${mutedText}`}>{item.description}</p>
                    )}
                    {item.proof_url && (
                      <a
                        href={item.proof_url}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-semibold text-[#4164AD] hover:underline pt-1"
                      >
                        <span>View Credential</span>
                        <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                ))}
              </motion.div>
            );
          })()}
        </AnimatePresence>
      </div>
    </div>
  );

  if (embedded) return content;

  return (
    <section
      id="journey"
      data-chapter="journey"
      aria-labelledby="journey-heading"
      className={wrapperClass}
    >
      {content}
    </section>
  );
}
