import React, { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion';
import {
  ArrowUp,
  ArrowUpRight,
  Check,
  CheckCircle2,
  ChevronDown,
  CircleX,
  Code2,
  Compass,
  Copy,
  Cpu,
  ExternalLink,
  FileText,
  GitBranch,
  GitMerge,
  GitPullRequest,
  Layers,
  Mail,
  Send,
  Server,
  AlertCircle,
  Clock,
} from 'lucide-react';
import { GitHubIcon, LinkedInIcon } from '../BrandIcons';
import {
  deriveProjectCategories,
  filterVerifiedEducation,
  filterVerifiedExperiences,
  normalizeBlogs,
  normalizeOpenSource,
  normalizeProjectCategory,
  normalizeSkills,
  sanitizePublicProfile,
} from '../../utils/dataNormalizers';
import { postContactMessage } from '../../services/api';
import { EASE_OUT, FILTER_LAYOUT_SPRING } from '../../experience/motionTokens';
import {
  JournalBookIllustration,
  LetterEnvelopeIllustration,
  ProjectSvgPlaceholder,
  TinyTownIllustration,
} from './QuickViewIllustrations';
import AtmosphereLayer from './environment/AtmosphereLayer';
import ProjectSkeletonGrid from '../common/ProjectSkeleton';
import ProjectMediaFrame from '../projects/ProjectMediaFrame';
import {
  CollaborationBridge,
  EngineeringDistrict,
  GardenEnvironment,
  HeroEnvironment,
  LibraryGarden,
  ProjectDistrict,
  SunsetEnvironment,
} from './environment/SectionEnvironments';

function ProjectImageFrame({ src, title, project }) {
  const [failed, setFailed] = useState(false);

  const interactive = getInteractiveProjectPreview(project);
  if (interactive) {
    return interactive;
  }

  if (!src || failed) {
    return <ProjectSvgPlaceholder title={title} />;
  }

  return (
    <img
      src={src}
      alt={`${title} application preview`}
      loading="lazy"
      width={640}
      height={400}
      onError={() => setFailed(true)}
      className="w-full h-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
    />
  );
}

function getCategoryIcon(category) {
  const lower = String(category || '').toLowerCase();
  if (lower.includes('front') || lower.includes('creative')) return Code2;
  if (lower.includes('back') || lower.includes('system')) return Server;
  if (lower.includes('ai') || lower.includes('arch')) return Cpu;
  return Layers;
}

const OSS_STATUS_META = {
  merged: {
    label: 'Merged',
    Icon: GitMerge,
    badgeClass: 'bg-[#E4EBDD] text-[#244C3C] border-[#244C3C]/20',
  },
  open: {
    label: 'Open',
    Icon: GitPullRequest,
    badgeClass: 'bg-[#DCE8F4] text-[#4164AD] border-[#4164AD]/20',
  },
  closed: {
    label: 'Closed',
    Icon: CircleX,
    badgeClass: 'bg-[#F2B8A6]/45 text-[#D45A45] border-[#D45A45]/20',
  },
};

export default function QuickViewPortfolio({
  profile: rawProfile,
  publicContent,
  projects = [],
  skills = [],
  openSource = [],
  loading = false,
  theme = 'day',
  reducedMotion = false,
  selectedSkill = null,
  onSelectSkill,
  onSelectProject,
  onExploreTown,
  onMailSent,
}) {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedMilestoneIdx, setSelectedMilestoneIdx] = useState(0);
  const [ossStatusFilter, setOssStatusFilter] = useState('all');
  const [ossRepoFilter, setOssRepoFilter] = useState('all');
  const [expandedOssId, setExpandedOssId] = useState(null);
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [contactStatus, setContactStatus] = useState({ type: 'idle', text: '' });
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [contactCooldown, setContactCooldown] = useState(0);

  useEffect(() => {
    if (contactCooldown <= 0) return;
    const timer = setInterval(() => {
      setContactCooldown((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, [contactCooldown]);

  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, { stiffness: 260, damping: 32, restDelta: 0.001 });

  const profile = useMemo(() => sanitizePublicProfile(rawProfile), [rawProfile]);
  const experiences = useMemo(
    () => filterVerifiedExperiences(publicContent?.experiences),
    [publicContent]
  );
  const education = useMemo(
    () => filterVerifiedEducation(publicContent?.education),
    [publicContent]
  );
  const categories = useMemo(() => deriveProjectCategories(projects), [projects]);
  const groupedSkills = useMemo(() => normalizeSkills(skills), [skills]);
  const contributions = useMemo(() => normalizeOpenSource(openSource), [openSource]);
  const blogs = useMemo(() => normalizeBlogs(publicContent), [publicContent]);

  // Verified dated milestones derived directly from genuine contributions & projects
  const verifiedMilestones = useMemo(() => {
    const items = [];
    for (const c of contributions) {
      if (c.date) {
        items.push({
          id: `pr-${c.id}`,
          date: c.date,
          title: `${c.repo} #${c.prNumber}`,
          summary: c.description || c.title,
          url: c.prUrl,
          kind: c.status === 'merged' ? 'Merged PR' : 'Open PR',
        });
      }
    }
    if (projects.length > 0) {
      items.push({
        id: 'projects-synced',
        date: 'Selected Work',
        title: `${projects.length} Featured Engineering Projects`,
        summary: projects.slice(0, 3).map((p) => p.title).join(', '),
        kind: 'Portfolio',
      });
    }
    return items;
  }, [contributions, projects]);

  const featuredProject = useMemo(() => {
    if (selectedCategory !== 'All' || projects.length === 0) return null;
    return projects.find((p) => p.featured) || projects[0];
  }, [projects, selectedCategory]);

  const gridProjects = useMemo(() => {
    const base =
      selectedCategory === 'All'
        ? projects
        : projects.filter((p) => normalizeProjectCategory(p) === selectedCategory);
    if (!featuredProject) return base;
    return base.filter((p) => (p.id ?? p.slug) !== (featuredProject.id ?? featuredProject.slug));
  }, [projects, selectedCategory, featuredProject]);

  const relatedProjects = useMemo(() => {
    if (!selectedSkill || !Array.isArray(projects)) return [];
    const tokens = selectedSkill.name
      .toLowerCase()
      .split(/[\s/&,+]+/)
      .filter((t) => t.length >= 2);
    return projects.filter((p) => {
      const hay = `${p.title || ''} ${p.category || ''} ${(p.tags || []).join(' ')} ${p.description || ''}`.toLowerCase();
      return tokens.some((t) => hay.includes(t));
    });
  }, [selectedSkill, projects]);

  const relatedContributions = useMemo(() => {
    if (!selectedSkill) return [];
    const tokens = selectedSkill.name
      .toLowerCase()
      .split(/[\s/&,+]+/)
      .filter((t) => t.length >= 2);
    return contributions.filter((c) => {
      const hay = `${c.language || ''} ${c.repo || ''} ${c.title || ''} ${c.description || ''}`.toLowerCase();
      return tokens.some((t) => hay.includes(t));
    });
  }, [selectedSkill, contributions]);

  const ossRepos = useMemo(() => {
    const set = new Set();
    contributions.forEach((c) => {
      if (c.repo) set.add(c.repo);
    });
    return ['all', ...Array.from(set)];
  }, [contributions]);

  const filteredContributions = useMemo(() => {
    return contributions.filter((c) => {
      if (ossStatusFilter !== 'all' && c.status !== ossStatusFilter) return false;
      if (ossRepoFilter !== 'all' && c.repo !== ossRepoFilter) return false;
      return true;
    });
  }, [contributions, ossStatusFilter, ossRepoFilter]);

  const email = profile.email || 'harsh@mirai.dev';
  const github = profile.github || 'https://github.com/harshkoli1255';
  const linkedin = profile.linkedin || 'https://www.linkedin.com/in/koliharsh/';

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard?.writeText(email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 1800);
    } catch {
      // Clipboard unavailable
    }
  };

  const handleContactSubmit = async (e) => {
    e.preventDefault();
    if (contactCooldown > 0 || contactStatus.type === 'submitting') return;

    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setContactStatus({
        type: 'error',
        text: 'Please fill out your name, email, and message.',
      });
      return;
    }
    setContactStatus({ type: 'submitting', text: '' });
    try {
      await postContactMessage(form);
      setContactStatus({
        type: 'success',
        text: 'Message delivered. Thank you for reaching out!',
      });
      setForm({ name: '', email: '', message: '' });
      setContactCooldown(30);
      onMailSent?.();
    } catch (err) {
      setContactStatus({
        type: 'error',
        text: err.message || 'Unable to send message right now. Please try email directly.',
      });
    }
  };

  const themeClass = theme === 'night' ? 'qv-theme-night' : 'qv-theme-day';

  return (
    <div
      className={`${themeClass} relative text-[var(--qv-text)] min-h-screen transition-colors duration-300`}
    >
      <AtmosphereLayer
        scrollProgress={smoothProgress}
        theme={theme}
        reducedMotion={reducedMotion}
      />

      {/* Subtle scroll progress indicator */}
      <motion.div
        style={{ scaleX: smoothProgress, transformOrigin: '0% 50%' }}
        className="fixed top-0 left-0 right-0 h-[3px] bg-[var(--qv-accent)] z-50 pointer-events-none"
        aria-hidden="true"
      />

      <div className="relative z-10">

      {/* 1. Interactive Quick View Hero */}
      <section
        id="hero"
        aria-labelledby="qv-hero-heading"
        className="max-w-[1260px] mx-auto px-5 sm:px-8 lg:px-10 pt-28 pb-12 md:pt-32 md:pb-16"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease: EASE_OUT }}
            className="lg:col-span-7 space-y-5"
          >
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[var(--qv-surface)] border border-[var(--qv-border)] text-xs font-semibold text-[var(--qv-text)] shadow-xs">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#4E9B6F] opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#2E7D32]"></span>
              </span>
              <span>Open to Full-Time Engineering Roles</span>
            </div>

            <p className="text-sm font-semibold text-[var(--qv-accent)]">
              Software Developer &amp; Open Source Contributor
            </p>
            <h1
              id="qv-hero-heading"
              className="font-display font-extrabold text-[var(--qv-text)] tracking-tight leading-[1.04]"
              style={{ fontSize: 'clamp(2.75rem, 5.5vw, 4.75rem)' }}
            >
              Hi, I&apos;m {profile.name || 'Harsh Koli'}.
            </h1>
            <p className="text-base sm:text-lg text-[var(--qv-muted)] leading-relaxed max-w-2xl">
              I build full-stack web applications, retrieval-augmented AI pipelines, and
              open-source observability tools with a focus on clean architecture and usable design.
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href="#work"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[var(--qv-accent)] text-[#FFFDF6] text-sm font-semibold hover:opacity-90 transition-opacity town-focus min-h-[44px]"
              >
                <span>View My Work</span>
                <span aria-hidden="true">↓</span>
              </a>
              <a
                href={github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[var(--qv-surface)] border border-[var(--qv-border)] text-[var(--qv-text)] text-sm font-semibold hover:border-[var(--qv-accent)] transition-colors town-focus min-h-[44px]"
              >
                <GitHubIcon className="w-4 h-4" />
                <span>GitHub</span>
              </a>
              {profile.resume_url && (
                <a
                  href={profile.resume_url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[var(--qv-surface)] border border-[var(--qv-border)] text-[var(--qv-text)] text-sm font-semibold hover:border-[var(--qv-accent)] transition-colors town-focus min-h-[44px]"
                >
                  <FileText className="w-4 h-4 text-[var(--qv-accent)]" aria-hidden="true" />
                  <span>Resume</span>
                </a>
              )}
              <a
                href={linkedin}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-3 text-sm font-semibold text-[var(--qv-muted)] hover:text-[var(--qv-text)] town-focus rounded-full min-h-[44px]"
              >
                <LinkedInIcon className="w-4 h-4" />
                <span>LinkedIn</span>
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4, ease: EASE_OUT }}
            className="lg:col-span-5"
          >
            <TinyTownIllustration />
          </motion.div>
        </div>
        <HeroEnvironment />
      </section>

      {/* 2. Interactive About & Verified Journey */}
      <section
        id="about"
        aria-labelledby="qv-about-heading"
        className="max-w-[1260px] mx-auto px-5 sm:px-8 lg:px-10 py-12 md:py-16 border-t border-[var(--qv-border)]"
      >
        <GardenEnvironment />
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-6 space-y-4">
            <p className="text-xs font-semibold tracking-wide text-[var(--qv-accent)]">About</p>
            <h2
              id="qv-about-heading"
              className="font-display font-bold text-[var(--qv-text)]"
              style={{ fontSize: 'clamp(2rem, 3.6vw, 2.75rem)' }}
            >
              Engineering systems that stay readable and reliable.
            </h2>
            <p className="text-base text-[var(--qv-muted)] leading-relaxed">
              My work spans full-stack TypeScript and Next.js applications, LangChain vector
              retrieval architectures, developer CLI utilities, and upstream OpenTelemetry
              contributions across Go and JavaScript SDKs.
            </p>
            {education.length > 0 && (
              <div className="pt-2">
                <p className="text-xs font-semibold text-[var(--qv-text)] mb-1">Education</p>
                <ul className="space-y-1 text-sm text-[var(--qv-muted)]">
                  {education.map((edu) => (
                    <li key={edu.id || edu.institution}>
                      <strong className="text-[var(--qv-text)]">{edu.degree || edu.title}</strong>
                      {edu.institution ? ` — ${edu.institution}` : ''}
                    </li>
                  ))}
                </ul>
              </div>
            )}
            {experiences.length > 0 && (
              <div className="pt-2">
                <p className="text-xs font-semibold text-[var(--qv-text)] mb-1">Experience</p>
                <ul className="space-y-1 text-sm text-[var(--qv-muted)]">
                  {experiences.map((exp) => (
                    <li key={exp.id || exp.company}>
                      <strong className="text-[var(--qv-text)]">{exp.role || exp.title}</strong>
                      {exp.company ? ` — ${exp.company}` : ''}
                    </li>
                  ))}
                </ul>
              </div>
            )}
            <dl className="grid grid-cols-2 gap-4 pt-4 border-t border-[var(--qv-border)]">
              <div>
                <dt className="text-xs text-[var(--qv-muted)]">Featured Projects</dt>
                <dd className="font-display font-bold text-2xl text-[var(--qv-text)] mt-0.5">
                  {projects.length}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-[var(--qv-muted)]">Selected Open Source PRs</dt>
                <dd className="font-display font-bold text-2xl text-[var(--qv-text)] mt-0.5">
                  {contributions.length}
                </dd>
              </div>
            </dl>
          </div>

          <div className="lg:col-span-6 rounded-2xl bg-[var(--qv-surface)] border border-[var(--qv-border)] p-6 space-y-4">
            <p className="text-xs font-semibold text-[var(--qv-accent)]">Verified Engineering Timeline</p>
            {verifiedMilestones.length > 0 && (
              <>
                <div className="flex flex-wrap gap-2" role="tablist" aria-label="Engineering milestones">
                  {verifiedMilestones.map((m, idx) => {
                    const active = idx === selectedMilestoneIdx;
                    return (
                      <button
                        key={m.id}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => setSelectedMilestoneIdx(idx)}
                        className={`px-3 py-1.5 rounded-full text-xs font-semibold border transition-colors cursor-pointer town-focus ${
                          active
                            ? 'bg-[var(--qv-accent)] text-[#FFFDF6] border-[var(--qv-accent)]'
                            : 'bg-[var(--qv-bg)] text-[var(--qv-text)] border-[var(--qv-border)] hover:border-[var(--qv-accent)]'
                        }`}
                      >
                        {m.date}
                      </button>
                    );
                  })}
                </div>
                <AnimatePresence mode="wait">
                  {verifiedMilestones[selectedMilestoneIdx] && (
                    <motion.div
                      key={verifiedMilestones[selectedMilestoneIdx].id}
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -4 }}
                      transition={{ duration: 0.2, ease: EASE_OUT }}
                      className="rounded-xl bg-[var(--qv-bg)] border border-[var(--qv-border)] p-4 space-y-2"
                    >
                      <span className="text-[11px] font-mono font-semibold text-[var(--qv-accent)]">
                        {verifiedMilestones[selectedMilestoneIdx].kind}
                      </span>
                      <h3 className="font-display font-bold text-base text-[var(--qv-text)]">
                        {verifiedMilestones[selectedMilestoneIdx].title}
                      </h3>
                      <p className="text-sm text-[var(--qv-muted)] leading-relaxed">
                        {verifiedMilestones[selectedMilestoneIdx].summary}
                      </p>
                      {verifiedMilestones[selectedMilestoneIdx].url && (
                        <a
                          href={verifiedMilestones[selectedMilestoneIdx].url}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--qv-accent)] hover:underline"
                        >
                          <span>Inspect PR on GitHub</span>
                          <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                        </a>
                      )}
                    </motion.div>
                  )}
                </AnimatePresence>
              </>
            )}
          </div>
        </div>
      </section>

      {/* 3. Selected Work */}
      <section
        id="work"
        aria-labelledby="qv-work-heading"
        className="max-w-[1260px] mx-auto px-5 sm:px-8 lg:px-10 py-12 md:py-16 border-t border-[var(--qv-border)]"
      >
        <ProjectDistrict />
        <div className="space-y-2">
          <p className="text-xs font-semibold tracking-wide text-[var(--qv-link)]">Selected Work</p>
          <h2
            id="qv-work-heading"
            className="font-display font-bold text-[var(--qv-text)]"
            style={{ fontSize: 'clamp(2rem, 3.6vw, 2.75rem)' }}
          >
            Selected work.
          </h2>
          <p className="text-sm sm:text-base text-[var(--qv-muted)] max-w-2xl">
            Production web platforms, AI voice examination, authentication systems, and developer tools.
          </p>
        </div>

        {categories.length > 1 && (
          <div
            role="group"
            aria-label="Filter projects by category"
            className="mt-5 pb-4 border-b border-[var(--qv-border)] flex flex-wrap gap-2 isolate"
          >
            {categories.map((cat) => {
              const active = cat === selectedCategory;
              const label = cat === 'All' ? 'All Projects' : cat;
              return (
                <button
                  key={cat}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setSelectedCategory(cat)}
                  className={`relative px-3.5 py-1.5 rounded-full text-xs font-semibold border transition-colors town-focus cursor-pointer min-h-[38px] ${
                    active
                      ? 'text-[#FFFDF6] border-transparent'
                      : 'bg-[var(--qv-surface)] text-[var(--qv-text)] border-[var(--qv-border)] hover:border-[var(--qv-accent)]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="qv-work-filter-pill"
                      transition={FILTER_LAYOUT_SPRING}
                      className="absolute inset-0 rounded-full bg-[#244C3C] z-0"
                    />
                  )}
                  <span className="relative z-10">{label}</span>
                </button>
              );
            })}
          </div>
        )}

        {loading ? (
          <ProjectSkeletonGrid />
        ) : !featuredProject && gridProjects.length === 0 ? (
          <p className="mt-8 text-sm text-[var(--qv-muted)]">No published projects match this filter.</p>
        ) : (
          <div className="mt-8 space-y-8">
            {featuredProject && (
              <motion.article
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                whileHover={{ y: -2 }}
                transition={{ duration: 0.24, ease: EASE_OUT }}
                className="group rounded-2xl bg-[var(--qv-surface)] border border-[var(--qv-border)] hover:border-[var(--qv-link)] overflow-hidden grid grid-cols-1 lg:grid-cols-12 shadow-sm hover:shadow-md transition-all"
              >
                <div className="lg:col-span-6">
                  <ProjectMediaFrame
                    project={featuredProject}
                    aspectClass="aspect-[16/10] lg:aspect-auto lg:h-full min-h-[260px]"
                    darkTheme={theme === 'night'}
                    onInspect={onSelectProject}
                  />
                </div>
                <div className="lg:col-span-6 p-6 sm:p-8 flex flex-col justify-between gap-5">
                  <div>
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className="font-semibold text-[var(--qv-link)]">Featured Project</span>
                      <span className="text-[var(--qv-muted)]">
                        {normalizeProjectCategory(featuredProject)}
                      </span>
                    </div>
                    <h3 className="mt-2 font-display font-bold text-2xl sm:text-3xl text-[var(--qv-text)]">
                      {featuredProject.title}
                    </h3>
                    <p className="mt-2.5 text-sm sm:text-base text-[var(--qv-muted)] leading-relaxed">
                      {featuredProject.description}
                    </p>
                    {Array.isArray(featuredProject.tags) && featuredProject.tags.length > 0 && (
                      <div className="mt-4 flex flex-wrap gap-1.5">
                        {featuredProject.tags.slice(0, 5).map((tag) => (
                          <span
                            key={tag}
                            className="px-2.5 py-0.5 rounded-full bg-[var(--qv-bg)] border border-[var(--qv-border)] text-xs font-medium text-[var(--qv-text)]"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                  <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-[var(--qv-border)]">
                    <div className="flex items-center gap-4">
                      {featuredProject.github_url && (
                        <a
                          href={featuredProject.github_url}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--qv-text)] hover:text-[var(--qv-accent)] town-focus rounded py-1"
                        >
                          <GitHubIcon className="w-4 h-4" />
                          <span>Source</span>
                        </a>
                      )}
                      {featuredProject.live_url && (
                        <a
                          href={featuredProject.live_url}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--qv-link)] hover:underline town-focus rounded py-1"
                        >
                          <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Live Demo</span>
                        </a>
                      )}
                    </div>
                    <button
                      type="button"
                      onClick={() => onSelectProject?.(featuredProject)}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#244C3C] text-[#FFFDF6] text-xs font-semibold hover:bg-[#1a382c] transition-colors town-focus cursor-pointer"
                    >
                      <span>View Case Study</span>
                      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </motion.article>
            )}

            {gridProjects.length > 0 && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <AnimatePresence mode="popLayout">
                  {gridProjects.map((project, idx) => {
                    const isOddOrphan =
                      gridProjects.length % 2 !== 0 && idx === gridProjects.length - 1;
                    return (
                      <motion.article
                        key={project.id ?? project.slug ?? idx}
                        layout
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.96 }}
                        whileHover={{ y: -3 }}
                        transition={{ duration: 0.24, ease: EASE_OUT }}
                        className={`group rounded-2xl bg-[var(--qv-surface)] border border-[var(--qv-border)] hover:border-[var(--qv-link)] overflow-hidden shadow-sm hover:shadow-md transition-all ${
                          isOddOrphan
                            ? 'md:col-span-2 grid grid-cols-1 md:grid-cols-12'
                            : 'flex flex-col justify-between'
                        }`}
                      >
                        <div className={isOddOrphan ? 'md:col-span-6' : ''}>
                          <ProjectMediaFrame
                            project={project}
                            aspectClass={
                              isOddOrphan
                                ? 'aspect-[16/10] md:aspect-auto md:h-full min-h-[220px]'
                                : 'aspect-[16/10]'
                            }
                            darkTheme={theme === 'night'}
                            onInspect={onSelectProject}
                          />
                        </div>
                        <div
                          className={`p-5 sm:p-6 flex flex-col justify-between flex-1 ${
                            isOddOrphan ? 'md:col-span-6' : ''
                          }`}
                        >
                          <div>
                            <div className="flex items-center justify-between gap-2 text-xs text-[var(--qv-muted)]">
                              <span>{normalizeProjectCategory(project)}</span>
                            </div>
                            <h3 className="mt-1.5 font-display font-bold text-xl text-[var(--qv-text)]">
                              {project.title}
                            </h3>
                            <p className="mt-2 text-sm text-[var(--qv-muted)] leading-relaxed line-clamp-3">
                              {project.description}
                            </p>
                            {Array.isArray(project.tags) && project.tags.length > 0 && (
                              <div className="mt-3 flex flex-wrap gap-1.5">
                                {project.tags.slice(0, 4).map((tag) => (
                                  <span
                                    key={tag}
                                    className="px-2.5 py-0.5 rounded-full bg-[var(--qv-bg)] border border-[var(--qv-border)] text-[11px] font-medium text-[var(--qv-text)]"
                                  >
                                    {tag}
                                  </span>
                                ))}
                              </div>
                            )}
                          </div>

                          <div className="mt-5 pt-4 border-t border-[var(--qv-border)] flex items-center justify-between gap-3">
                            <div className="flex items-center gap-3">
                              {project.github_url && (
                                <a
                                  href={project.github_url}
                                  target="_blank"
                                  rel="noreferrer"
                                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--qv-text)] hover:text-[var(--qv-accent)] town-focus rounded py-1"
                                >
                                  <GitHubIcon className="w-3.5 h-3.5" />
                                  <span>Source</span>
                                </a>
                              )}
                              {project.live_url && (
                                <a
                                  href={project.live_url}
                                  target="_blank"
                                  rel="noreferrer"
                                  className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--qv-link)] hover:underline town-focus rounded py-1"
                                >
                                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                                  <span>Live</span>
                                </a>
                              )}
                            </div>
                            <button
                              type="button"
                              onClick={() => onSelectProject?.(project)}
                              className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--qv-link)] hover:underline town-focus rounded py-1 cursor-pointer"
                            >
                              <span>Case Study</span>
                              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                            </button>
                          </div>
                        </div>
                      </motion.article>
                    );
                  })}
                </AnimatePresence>
              </div>
            )}
          </div>
        )}
      </section>

      {/* 4. Interactive Technology Explorer (Skills) */}
      <section
        id="skills"
        aria-labelledby="qv-skills-heading"
        className="max-w-[1260px] mx-auto px-5 sm:px-8 lg:px-10 py-12 md:py-16 border-t border-[var(--qv-border)]"
      >
        <EngineeringDistrict reducedMotion={reducedMotion} />
        <p className="text-xs font-semibold tracking-wide text-[var(--qv-accent)]">Engineering Toolkit</p>
        <h2
          id="qv-skills-heading"
          className="mt-1 font-display font-bold text-[var(--qv-text)]"
          style={{ fontSize: 'clamp(2rem, 3.6vw, 2.75rem)' }}
        >
          Technologies &amp; systems.
        </h2>
        <p className="mt-1.5 text-sm sm:text-base text-[var(--qv-muted)]">
          Select any technology to inspect related projects and open-source contributions.
        </p>

        {groupedSkills.length === 0 ? (
          <p className="mt-6 text-sm text-[var(--qv-muted)]">Skills directory unavailable.</p>
        ) : (
          <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-5">
            {groupedSkills.map((group) => {
              const Icon = getCategoryIcon(group.category);
              return (
                <div
                  key={group.category}
                  className="rounded-2xl bg-[var(--qv-surface)] border border-[var(--qv-border)] p-5"
                >
                  <div className="flex items-center gap-2 pb-3 border-b border-[var(--qv-border)]">
                    <Icon className="w-4 h-4 text-[var(--qv-accent)]" aria-hidden="true" />
                    <h3 className="font-display font-bold text-sm text-[var(--qv-text)]">
                      {group.category}
                    </h3>
                  </div>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {group.items.map((skill) => {
                      const active = selectedSkill?.id === skill.id;
                      return (
                        <button
                          key={skill.id}
                          type="button"
                          aria-pressed={active}
                          onClick={() =>
                            onSelectSkill?.(
                              active ? null : { ...skill, category: group.category }
                            )
                          }
                          className={`px-3 py-1.5 rounded-full text-xs font-semibold border transition-colors town-focus cursor-pointer ${
                            active
                              ? 'bg-[#244C3C] text-[#FFFDF6] border-[#244C3C]'
                              : 'bg-[var(--qv-sage)] text-[var(--qv-text)] border-[var(--qv-border)] hover:border-[var(--qv-accent)]'
                          }`}
                        >
                          {skill.name}
                        </button>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        )}

        <AnimatePresence>
          {selectedSkill && (
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 6 }}
              transition={{ duration: 0.2, ease: EASE_OUT }}
              className="mt-5 rounded-2xl bg-[var(--qv-sage)] border border-[var(--qv-border)] p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
            >
              <div>
                <p className="text-xs font-semibold text-[var(--qv-accent)]">{selectedSkill.category}</p>
                <p className="font-display font-bold text-lg text-[var(--qv-text)]">
                  {selectedSkill.name}
                </p>
                <p className="text-xs text-[var(--qv-muted)] mt-0.5">
                  {relatedProjects.length > 0 || relatedContributions.length > 0
                    ? `Matched ${relatedProjects.length} ${relatedProjects.length === 1 ? 'project' : 'projects'} and ${relatedContributions.length} open-source ${relatedContributions.length === 1 ? 'PR' : 'PRs'}:`
                    : 'Core capability across portfolio systems.'}
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                {relatedProjects.map((proj) => (
                  <button
                    key={proj.id}
                    type="button"
                    onClick={() => onSelectProject?.(proj)}
                    className="inline-flex items-center gap-1 px-3.5 py-1.5 rounded-full bg-[#244C3C] text-[#FFFDF6] text-xs font-semibold hover:bg-[#1a382c] transition-colors cursor-pointer town-focus"
                  >
                    <span>{proj.title}</span>
                    <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
                  </button>
                ))}
                {relatedContributions.map((pr) => (
                  <a
                    key={pr.id}
                    href={pr.prUrl || '#open-source'}
                    target={pr.prUrl ? '_blank' : undefined}
                    rel={pr.prUrl ? 'noreferrer' : undefined}
                    className="inline-flex items-center gap-1 px-3.5 py-1.5 rounded-full bg-[var(--qv-surface)] border border-[var(--qv-border)] text-[var(--qv-text)] text-xs font-semibold hover:border-[var(--qv-accent)] transition-colors town-focus"
                  >
                    <GitPullRequest className="w-3 h-3 text-[var(--qv-accent)]" aria-hidden="true" />
                    <span>PR #{pr.prNumber}</span>
                  </a>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </section>

      {/* 5. Interactive Open Source Explorer */}
      <section
        id="open-source"
        aria-labelledby="qv-oss-heading"
        className="max-w-[1260px] mx-auto px-5 sm:px-8 lg:px-10 py-12 md:py-16 border-t border-[var(--qv-border)]"
      >
        <CollaborationBridge reducedMotion={reducedMotion} />
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div>
            <p className="text-xs font-semibold tracking-wide text-[var(--qv-accent)]">Open Source</p>
            <h2
              id="qv-oss-heading"
              className="mt-1 font-display font-bold text-[var(--qv-text)]"
              style={{ fontSize: 'clamp(2rem, 3.6vw, 2.75rem)' }}
            >
              Building in the open.
            </h2>
            <p className="mt-1.5 text-sm sm:text-base text-[var(--qv-muted)]">
              Selected upstream pull requests across OpenTelemetry collectors and SDKs.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {['all', 'merged', 'open'].map((f) => {
              const active = ossStatusFilter === f;
              return (
                <button
                  key={f}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setOssStatusFilter(f)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-semibold border capitalize transition-colors town-focus cursor-pointer min-h-[38px] ${
                    active
                      ? 'bg-[#244C3C] text-[#FFFDF6] border-[#244C3C]'
                      : 'bg-[var(--qv-surface)] text-[var(--qv-text)] border-[var(--qv-border)] hover:border-[var(--qv-accent)]'
                  }`}
                >
                  {f}
                </button>
              );
            })}
          </div>
        </div>

        {/* Repository filter + illustrative Git branch visualizer */}
        {ossRepos.length > 2 && (
          <div className="mt-6 rounded-2xl bg-[var(--qv-surface)] border border-[var(--qv-border)] p-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex items-center gap-2 flex-wrap">
              <GitBranch className="w-4 h-4 text-[var(--qv-accent)] shrink-0" aria-hidden="true" />
              {ossRepos.map((repo) => {
                const active = ossRepoFilter === repo;
                return (
                  <button
                    key={repo}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setOssRepoFilter(repo)}
                    className={`px-3 py-1 rounded-full text-xs font-mono font-medium border transition-colors cursor-pointer town-focus ${
                      active
                        ? 'bg-[var(--qv-accent)] text-[#FFFDF6] border-[var(--qv-accent)]'
                        : 'bg-[var(--qv-bg)] text-[var(--qv-text)] border-[var(--qv-border)]'
                    }`}
                  >
                    {repo === 'all' ? 'All Repositories' : repo}
                  </button>
                );
              })}
            </div>
            <svg viewBox="0 0 180 34" className="w-40 h-8 shrink-0" aria-hidden="true">
              <line x1="12" y1="17" x2="168" y2="17" stroke="var(--qv-border)" strokeWidth="3" strokeLinecap="round" />
              <path d="M44 17 Q60 6 76 6 L132 6" fill="none" stroke={ossRepoFilter.includes('contrib') || ossRepoFilter === 'all' ? '#244C3C' : 'var(--qv-border)'} strokeWidth="2.5" />
              <path d="M74 17 Q90 28 106 28 L152 28" fill="none" stroke={ossRepoFilter.includes('js') || ossRepoFilter === 'all' ? '#4164AD' : 'var(--qv-border)'} strokeWidth="2.5" />
              <circle cx="44" cy="17" r="4.5" fill="#D45A45" />
              <circle cx="132" cy="6" r="4.5" fill="#9CCB81" />
              <circle cx="152" cy="28" r="4.5" fill="#4164AD" />
            </svg>
          </div>
        )}

        <ol className="mt-6 relative pl-6 border-l-2 border-[var(--qv-border)] space-y-4">
          {filteredContributions.map((item) => {
            const meta = OSS_STATUS_META[item.status] || OSS_STATUS_META.open;
            const StatusIcon = meta.Icon;
            const expanded = expandedOssId === item.id;
            return (
              <li
                key={item.id}
                className="relative rounded-2xl bg-[var(--qv-surface)] border border-[var(--qv-border)] p-5"
              >
                <span
                  aria-hidden="true"
                  className="absolute -left-[31px] top-6 w-3 h-3 rounded-full bg-[var(--qv-bg)] border-2 border-[#244C3C]"
                />
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2 text-xs">
                      <span
                        className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full border font-semibold ${meta.badgeClass}`}
                      >
                        <StatusIcon className="w-3 h-3" aria-hidden="true" />
                        <span>{meta.label}</span>
                      </span>
                      <span className="font-mono text-[var(--qv-muted)]">
                        {item.org ? `${item.org}/${item.repo}` : item.repo}
                      </span>
                      {item.prNumber ? (
                        <span className="font-mono text-[#4164AD] font-semibold">
                          #{item.prNumber}
                        </span>
                      ) : null}
                      {item.language ? (
                        <span className="text-[var(--qv-muted)]">· {item.language}</span>
                      ) : null}
                    </div>
                    <h3 className="mt-2 font-display font-bold text-base sm:text-lg text-[var(--qv-text)]">
                      {item.title}
                    </h3>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    {item.description && (
                      <button
                        type="button"
                        aria-expanded={expanded}
                        onClick={() => setExpandedOssId(expanded ? null : item.id)}
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-[var(--qv-bg)] border border-[var(--qv-border)] text-xs font-semibold text-[var(--qv-text)] hover:border-[var(--qv-accent)] town-focus cursor-pointer min-h-[38px]"
                      >
                        <span>Summary</span>
                        <ChevronDown
                          className={`w-3.5 h-3.5 transition-transform ${expanded ? 'rotate-180' : ''}`}
                          aria-hidden="true"
                        />
                      </button>
                    )}
                    {item.prUrl && (
                      <a
                        href={item.prUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 px-3.5 py-1.5 rounded-full bg-[#244C3C] text-[#FFFDF6] text-xs font-semibold hover:bg-[#1a382c] town-focus min-h-[38px]"
                      >
                        <span>View PR</span>
                        <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </div>

                <AnimatePresence initial={false}>
                  {expanded && item.description && (
                    <motion.p
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.2, ease: EASE_OUT }}
                      className="mt-3 pt-3 border-t border-[var(--qv-border)] text-sm text-[var(--qv-muted)] leading-relaxed overflow-hidden"
                    >
                      {item.description}
                    </motion.p>
                  )}
                </AnimatePresence>
              </li>
            );
          })}
        </ol>
      </section>

      {/* 6. Developer Journal (Blog) */}
      <section
        id="blog"
        aria-labelledby="qv-blog-heading"
        className="max-w-[1260px] mx-auto px-5 sm:px-8 lg:px-10 py-12 md:py-16 border-t border-[var(--qv-border)]"
      >
        <LibraryGarden />
        <p className="text-xs font-semibold tracking-wide text-[var(--qv-accent)]">Developer Journal</p>
        <h2
          id="qv-blog-heading"
          className="mt-1 font-display font-bold text-[var(--qv-text)]"
          style={{ fontSize: 'clamp(2rem, 3.6vw, 2.75rem)' }}
        >
          Developer journal.
        </h2>

        {blogs.length === 0 ? (
          <div className="mt-6 rounded-2xl bg-[var(--qv-surface)] border border-[var(--qv-border)] p-6 flex flex-col sm:flex-row items-start sm:items-center gap-5">
            <JournalBookIllustration />
            <div className="space-y-2">
              <h3 className="font-display font-bold text-lg text-[var(--qv-text)]">
                I&apos;m preparing my next engineering notes.
              </h3>
              <p className="text-sm text-[var(--qv-muted)] max-w-xl">
                Write-ups on observability, vector retrieval, and web systems will appear here once
                published.
              </p>
              <a
                href={github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--qv-accent)] hover:underline town-focus rounded py-1"
              >
                <GitHubIcon className="w-3.5 h-3.5" />
                <span>Explore code on GitHub</span>
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        ) : (
          <div className="mt-6 divide-y divide-[var(--qv-border)] rounded-2xl bg-[var(--qv-surface)] border border-[var(--qv-border)] px-6">
            {blogs.map((post) => (
              <article key={post.id || post.slug || post.title} className="py-5">
                {post.published_at && (
                  <p className="text-xs font-mono text-[var(--qv-muted)]">{post.published_at}</p>
                )}
                <h3 className="mt-1 font-display font-bold text-xl text-[var(--qv-text)]">{post.title}</h3>
                {(post.excerpt || post.description) && (
                  <p className="mt-1.5 text-sm text-[var(--qv-muted)] leading-relaxed">
                    {post.excerpt || post.description}
                  </p>
                )}
              </article>
            ))}
          </div>
        )}
      </section>

      {/* 7. Balanced Two-Column Contact */}
      <section
        id="contact"
        aria-labelledby="qv-contact-heading"
        className="max-w-[1260px] mx-auto px-5 sm:px-8 lg:px-10 py-12 md:py-16 border-t border-[var(--qv-border)]"
      >
        <SunsetEnvironment />
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5 space-y-5">
            <p className="text-xs font-semibold tracking-wide text-[var(--qv-accent)]">Contact</p>
            <h2
              id="qv-contact-heading"
              className="font-display font-bold text-[var(--qv-text)]"
              style={{ fontSize: 'clamp(2rem, 3.6vw, 2.75rem)' }}
            >
              Let&apos;s build something together.
            </h2>
            <p className="text-base text-[var(--qv-muted)] leading-relaxed">
              Reach out for software engineering roles, full-stack collaboration, or open-source
              work.
            </p>
            <div className="flex flex-wrap items-center gap-2.5">
              <a
                href={`mailto:${email}`}
                className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--qv-text)] hover:text-[var(--qv-accent)] town-focus rounded py-1"
              >
                <Mail className="w-4 h-4 text-[var(--qv-accent)]" aria-hidden="true" />
                <span>{email}</span>
              </a>
              <button
                type="button"
                onClick={handleCopyEmail}
                aria-label="Copy email address"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[var(--qv-surface)] border border-[var(--qv-border)] text-xs font-semibold text-[var(--qv-text)] hover:border-[var(--qv-accent)] town-focus cursor-pointer min-h-[36px]"
              >
                {copiedEmail ? (
                  <Check className="w-3.5 h-3.5 text-[#9CCB81]" />
                ) : (
                  <Copy className="w-3.5 h-3.5" />
                )}
                <span>{copiedEmail ? 'Copied' : 'Copy'}</span>
              </button>
            </div>
            <div className="flex items-center gap-2.5">
              <a
                href={github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[var(--qv-surface)] border border-[var(--qv-border)] text-xs font-semibold text-[var(--qv-text)] hover:border-[var(--qv-accent)] town-focus min-h-[40px]"
              >
                <GitHubIcon className="w-3.5 h-3.5" />
                <span>GitHub</span>
              </a>
              <a
                href={linkedin}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[var(--qv-surface)] border border-[var(--qv-border)] text-xs font-semibold text-[var(--qv-text)] hover:border-[var(--qv-accent)] town-focus min-h-[40px]"
              >
                <LinkedInIcon className="w-3.5 h-3.5" />
                <span>LinkedIn</span>
              </a>
            </div>
            <LetterEnvelopeIllustration sent={contactStatus.type === 'success'} />
          </div>

          <form
            onSubmit={handleContactSubmit}
            noValidate
            className="lg:col-span-7 rounded-2xl bg-[var(--qv-surface)] border border-[var(--qv-border)] p-6 sm:p-8 space-y-4"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="qv-name" className="block text-sm font-semibold text-[var(--qv-text)] mb-1.5">
                  Name
                </label>
                <input
                  id="qv-name"
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                  placeholder="Your name"
                  className="w-full rounded-xl bg-[var(--qv-bg)] border border-[var(--qv-border)] px-4 py-2.5 text-sm text-[var(--qv-text)] placeholder:text-[var(--qv-muted)]/60 town-focus"
                />
              </div>
              <div>
                <label htmlFor="qv-email" className="block text-sm font-semibold text-[var(--qv-text)] mb-1.5">
                  Email
                </label>
                <input
                  id="qv-email"
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                  placeholder="you@example.com"
                  className="w-full rounded-xl bg-[var(--qv-bg)] border border-[var(--qv-border)] px-4 py-2.5 text-sm text-[var(--qv-text)] placeholder:text-[var(--qv-muted)]/60 town-focus"
                />
              </div>
            </div>
            <div>
              <label htmlFor="qv-message" className="block text-sm font-semibold text-[var(--qv-text)] mb-1.5">
                Message
              </label>
              <textarea
                id="qv-message"
                rows={4}
                required
                value={form.message}
                onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
                placeholder="Tell me about your project or role..."
                className="w-full rounded-xl bg-[var(--qv-bg)] border border-[var(--qv-border)] px-4 py-2.5 text-sm text-[var(--qv-text)] placeholder:text-[var(--qv-muted)]/60 town-focus resize-y"
              />
            </div>

            {contactStatus.type === 'error' && (
              <p role="alert" className="text-sm text-[var(--qv-accent)] flex items-center gap-2 font-medium">
                <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{contactStatus.text}</span>
              </p>
            )}
            {contactStatus.type === 'success' && (
              <p role="status" className="text-sm text-[#9CCB81] flex items-center gap-2 font-medium">
                <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{contactStatus.text}</span>
              </p>
            )}

            <button
              type="submit"
              disabled={contactStatus.type === 'submitting' || contactCooldown > 0}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[var(--qv-accent)] text-[#FFFDF6] text-sm font-semibold hover:opacity-90 disabled:opacity-60 disabled:cursor-not-allowed transition-opacity town-focus cursor-pointer min-h-[44px]"
            >
              {contactCooldown > 0 ? (
                <>
                  <Clock className="w-4 h-4 animate-spin" aria-hidden="true" />
                  <span>Sent! Resend in {contactCooldown}s</span>
                </>
              ) : (
                <>
                  <Send className="w-4 h-4" aria-hidden="true" />
                  <span>{contactStatus.type === 'submitting' ? 'Sending...' : 'Send message'}</span>
                </>
              )}
            </button>
          </form>
        </div>
      </section>

      {/* 8. Editorial Footer */}
      <footer className="max-w-[1260px] mx-auto px-5 sm:px-8 lg:px-10 py-10 border-t border-[var(--qv-border)]">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <p className="font-display font-bold text-base text-[var(--qv-text)]">harsh.world</p>
            <p className="text-xs text-[var(--qv-muted)] mt-0.5">
              Software Developer &amp; Open Source Contributor.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-4 text-xs font-semibold text-[var(--qv-text)]">
            <a href={github} target="_blank" rel="noreferrer" className="hover:text-[var(--qv-accent)] town-focus rounded py-1">
              GitHub
            </a>
            <a href={linkedin} target="_blank" rel="noreferrer" className="hover:text-[var(--qv-accent)] town-focus rounded py-1">
              LinkedIn
            </a>
            {profile.resume_url && (
              <a href={profile.resume_url} target="_blank" rel="noreferrer" className="hover:text-[var(--qv-accent)] town-focus rounded py-1">
                Resume
              </a>
            )}
            <button
              type="button"
              onClick={onExploreTown}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#244C3C] text-[#FFFDF6] hover:bg-[#1a382c] transition-colors cursor-pointer town-focus"
            >
              <Compass className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Explore Town</span>
            </button>
            <a
              href="#hero"
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-[var(--qv-surface)] border border-[var(--qv-border)] hover:border-[var(--qv-accent)] town-focus"
            >
              <span>Back to Top</span>
              <ArrowUp className="w-3 h-3" aria-hidden="true" />
            </a>
          </div>
        </div>
        <p className="mt-6 text-xs text-[var(--qv-muted)]">© {new Date().getFullYear()} Harsh Koli.</p>
      </footer>
      </div>
    </div>
  );
}
