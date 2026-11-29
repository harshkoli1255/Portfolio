import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  BookOpen,
  CheckCircle2,
  AlertCircle,
  ExternalLink,
  GitMerge,
  GitPullRequest,
  Mail,
  Send,
} from 'lucide-react';
import { GitHubIcon, LinkedInIcon } from '../BrandIcons';
import {
  deriveProjectCategories,
  normalizeBlogs,
  normalizeOpenSource,
  normalizeProjectCategory,
  normalizeSkills,
} from '../../utils/dataNormalizers';
import { postContactMessage } from '../../services/api';
import { BUTTON_SPRING, FILTER_LAYOUT_SPRING } from '../../experience/motionTokens';

export function AboutInterface({ profile, publicContent, projectCount = 0, ossCount = 0 }) {
  const education = Array.isArray(publicContent?.education) ? publicContent.education : [];
  const experiences = Array.isArray(publicContent?.experiences) ? publicContent.experiences : [];

  return (
    <div className="w-[420px] bg-[#FBF8EE] text-[#243E32] p-5 rounded-xl border border-[#243E32]/15 shadow-sm select-text">
      <p className="text-[11px] font-semibold uppercase tracking-wider text-[#D45A45]">
        Biography Wall
      </p>
      <h2 className="mt-1 font-display font-bold text-2xl text-[#243E32]">
        {profile?.name || 'Harsh Koli'}
      </h2>
      <p className="mt-2 text-xs leading-relaxed text-[#243E32]/85">
        Software developer building full-stack web applications, retrieval-augmented AI systems,
        and open-source observability tooling.
      </p>

      <div className="mt-3 pt-3 border-t border-[#243E32]/12 grid grid-cols-2 gap-3 text-xs">
        <div>
          <span className="text-[#466155]">Selected Projects:</span>{' '}
          <strong className="text-[#243E32]">{projectCount}</strong>
        </div>
        <div>
          <span className="text-[#466155]">Open Source PRs:</span>{' '}
          <strong className="text-[#243E32]">{ossCount}</strong>
        </div>
      </div>

      {education.length > 0 && (
        <div className="mt-3 pt-2.5 border-t border-[#243E32]/10 text-xs">
          <p className="font-semibold text-[#244C3C]">Education</p>
          <p className="text-[#466155] mt-0.5">
            {String(education[0].degree || education[0].title || '').replace(/^\[Sample\]\s*/i, '')} —{' '}
            {education[0].institution}
          </p>
        </div>
      )}

      {experiences.length > 0 && (
        <div className="mt-2.5 text-xs">
          <p className="font-semibold text-[#244C3C]">Recent Focus</p>
          <p className="text-[#466155] mt-0.5">
            {experiences[0].role || experiences[0].title} — {experiences[0].company}
          </p>
        </div>
      )}
    </div>
  );
}

export function ProjectExplorer({ projects = [], loading = false, onSelectProject }) {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const categories = useMemo(() => deriveProjectCategories(projects), [projects]);

  const filtered = useMemo(() => {
    if (selectedCategory === 'All') return projects;
    return projects.filter((p) => normalizeProjectCategory(p) === selectedCategory);
  }, [projects, selectedCategory]);

  return (
    <div className="w-[460px] h-[270px] bg-[#FBF8EE] text-[#243E32] rounded-lg overflow-hidden flex flex-col border border-[#243E32]/15">
      {/* Minimal monitor header */}
      <div className="px-3.5 py-2 bg-[#F6F1E2] border-b border-[#243E32]/10 flex items-center justify-between gap-2">
        <span className="font-display font-bold text-xs text-[#243E32]">
          Project Explorer
        </span>
        <div className="flex items-center gap-1 overflow-x-auto">
          {categories.slice(0, 4).map((cat) => {
            const active = cat === selectedCategory;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`relative px-2 py-0.5 rounded-full text-[10px] font-semibold whitespace-nowrap cursor-pointer ${
                  active ? 'bg-[#244C3C] text-[#FBF8EE]' : 'text-[#243E32]/75 hover:bg-[#243E32]/8'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </div>

      {/* Scrollable project list inside monitor */}
      <div className="flex-1 overflow-y-auto p-3 grid grid-cols-2 gap-2.5">
        {loading ? (
          <p className="col-span-2 text-xs text-[#466155]">Loading projects...</p>
        ) : filtered.length === 0 ? (
          <p className="col-span-2 text-xs text-[#466155]">No projects in this category.</p>
        ) : (
          filtered.map((project, idx) => (
            <div
              key={project.id ?? project.slug ?? idx}
              className="rounded-lg bg-[#F6F1E2]/80 border border-[#243E32]/10 p-2.5 flex flex-col justify-between"
            >
              <div>
                <p className="text-[10px] font-semibold text-[#4164AD]">
                  {normalizeProjectCategory(project)}
                </p>
                <h3 className="font-display font-bold text-xs text-[#243E32] truncate">
                  {project.title}
                </h3>
                <p className="mt-1 text-[10px] text-[#466155] line-clamp-2">
                  {project.description}
                </p>
              </div>
              <div className="mt-2 flex items-center justify-between gap-2 pt-1.5 border-t border-[#243E32]/8">
                <div className="flex items-center gap-2">
                  {project.github_url && (
                    <a
                      href={project.github_url}
                      target="_blank"
                      rel="noreferrer"
                      className="text-[10px] font-semibold text-[#243E32] hover:text-[#D45A45]"
                    >
                      GitHub
                    </a>
                  )}
                  {project.live_url && (
                    <a
                      href={project.live_url}
                      target="_blank"
                      rel="noreferrer"
                      className="text-[10px] font-semibold text-[#4164AD] hover:text-[#D45A45]"
                    >
                      Live
                    </a>
                  )}
                </div>
                <button
                  type="button"
                  onClick={() => onSelectProject?.(project)}
                  className="text-[10px] font-bold text-[#D45A45] hover:underline cursor-pointer"
                >
                  Open
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export function SkillsExplorer({ skills = [], activeCategory = null, onSelectCategory }) {
  const grouped = useMemo(() => normalizeSkills(skills), [skills]);

  return (
    <div className="w-[340px] h-[230px] bg-[#FBF8EE] text-[#243E32] rounded-lg overflow-hidden flex flex-col border border-[#243E32]/15">
      <div className="px-3 py-1.5 bg-[#F6F1E2] border-b border-[#243E32]/10 flex items-center justify-between">
        <span className="font-display font-bold text-xs text-[#243E32]">Skills Directory</span>
        <span className="text-[10px] text-[#4164AD] font-semibold">Workbench</span>
      </div>
      <div className="flex-1 overflow-y-auto p-2.5 space-y-2">
        {grouped.map((group) => {
          const active = activeCategory === group.category;
          return (
            <button
              key={group.category}
              type="button"
              onClick={() => onSelectCategory?.(active ? null : group.category)}
              className={`w-full text-left rounded-lg p-2 border transition-colors cursor-pointer ${
                active
                  ? 'bg-[#244C3C]/10 border-[#244C3C]'
                  : 'bg-[#F6F1E2]/75 border-[#243E32]/10 hover:border-[#243E32]/25'
              }`}
            >
              <p className="font-display font-bold text-[11px] text-[#244C3C]">{group.category}</p>
              <p className="mt-1 text-[10px] text-[#243E32]/85 leading-snug">
                {group.items.map((s) => s.name).join(' · ')}
              </p>
            </button>
          );
        })}
      </div>
    </div>
  );
}

export function ContributionExplorer({ openSource = [] }) {
  const items = useMemo(() => normalizeOpenSource(openSource), [openSource]);

  return (
    <div className="w-[430px] bg-[#FBF8EE] text-[#243E32] p-4 rounded-xl border border-[#243E32]/15 shadow-sm">
      <p className="text-[10px] font-semibold uppercase tracking-wider text-[#244C3C]">
        Contribution Noticeboard
      </p>
      <h2 className="mt-0.5 font-display font-bold text-lg text-[#243E32]">
        Open Source Pull Requests
      </h2>

      <div className="mt-3 space-y-2">
        {items.length === 0 ? (
          <p className="text-xs text-[#466155]">No published contributions yet.</p>
        ) : (
          items.map((item) => (
            <div
              key={item.id}
              className="rounded-lg bg-[#F6F1E2] border border-[#243E32]/12 p-2.5 flex items-start justify-between gap-2"
            >
              <div className="min-w-0">
                <div className="flex items-center gap-1.5 text-[10px]">
                  <span
                    className={`inline-flex items-center gap-1 px-1.5 py-0.5 rounded-full font-semibold ${
                      item.status === 'merged'
                        ? 'bg-[#244C3C]/15 text-[#244C3C]'
                        : 'bg-[#4164AD]/15 text-[#4164AD]'
                    }`}
                  >
                    {item.status === 'merged' ? (
                      <GitMerge className="w-2.5 h-2.5" />
                    ) : (
                      <GitPullRequest className="w-2.5 h-2.5" />
                    )}
                    {item.status}
                  </span>
                  <span className="font-mono text-[#466155] truncate">
                    {item.org}/{item.repo} #{item.prNumber}
                  </span>
                </div>
                <p className="mt-1 font-display font-bold text-xs text-[#243E32] line-clamp-1">
                  {item.title}
                </p>
              </div>
              {item.prUrl && (
                <a
                  href={item.prUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="shrink-0 text-[10px] font-bold text-[#D45A45] hover:underline inline-flex items-center gap-0.5"
                >
                  PR <ArrowUpRight className="w-3 h-3" />
                </a>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export function BlogReader({ publicContent }) {
  const blogs = useMemo(() => normalizeBlogs(publicContent), [publicContent]);

  return (
    <div className="w-[380px] bg-[#FBF8EE] text-[#243E32] p-4 rounded-xl border border-[#243E32]/15 shadow-sm">
      <p className="text-[10px] font-semibold uppercase tracking-wider text-[#D45A45]">
        Studio Bookshelf
      </p>
      <h2 className="mt-0.5 font-display font-bold text-lg text-[#243E32]">Technical Writing</h2>
      {blogs.length === 0 ? (
        <div className="mt-3 rounded-lg bg-[#F6F1E2] p-3 flex items-start gap-2.5 text-xs text-[#466155]">
          <BookOpen className="w-4 h-4 text-[#4164AD] shrink-0 mt-0.5" />
          <p>No published articles yet. New engineering notes will appear on the shelf.</p>
        </div>
      ) : (
        <div className="mt-3 space-y-2">
          {blogs.map((post) => (
            <div key={post.id || post.slug} className="rounded-lg bg-[#F6F1E2] p-2.5">
              <p className="font-display font-bold text-xs text-[#243E32]">{post.title}</p>
              <p className="mt-1 text-[10px] text-[#466155] line-clamp-2">
                {post.excerpt || post.description}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export function ContactInterface({ profile, onMailSent }) {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState({ type: 'idle', text: '' });

  const email =
    !profile?.email || profile.email === 'harsh@mirai.dev' || profile.email === 'contact@example.dev'
      ? 'harshkoli1255@gmail.com'
      : profile.email;
  const github = profile?.github || 'https://github.com/harshkoli1255';
  const linkedin = profile?.linkedin || 'https://www.linkedin.com/in/koliharsh/';

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setStatus({ type: 'error', text: 'Please fill out all fields.' });
      return;
    }
    setStatus({ type: 'submitting', text: '' });
    try {
      await postContactMessage(form);
      setStatus({ type: 'success', text: 'Message delivered!' });
      setForm({ name: '', email: '', message: '' });
      onMailSent?.();
    } catch (err) {
      setStatus({ type: 'error', text: err.message || 'Unable to send right now.' });
    }
  };

  return (
    <div className="w-[420px] bg-[#FBF8EE] text-[#243E32] p-4 rounded-xl border border-[#243E32]/15 shadow-sm">
      <div className="flex items-center justify-between gap-2">
        <div>
          <p className="text-[10px] font-semibold uppercase tracking-wider text-[#D45A45]">
            Letter-Writing Desk
          </p>
          <h2 className="font-display font-bold text-lg text-[#243E32]">Send a Note</h2>
        </div>
        <div className="flex items-center gap-2 text-xs">
          <a href={`mailto:${email}`} className="text-[#243E32] hover:text-[#D45A45]" aria-label="Email">
            <Mail className="w-4 h-4" />
          </a>
          <a href={github} target="_blank" rel="noreferrer" aria-label="GitHub">
            <GitHubIcon className="w-4 h-4" />
          </a>
          <a href={linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">
            <LinkedInIcon className="w-4 h-4" />
          </a>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="mt-3 space-y-2.5" noValidate>
        <div className="grid grid-cols-2 gap-2">
          <input
            type="text"
            aria-label="Name"
            placeholder="Name"
            value={form.name}
            onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
            className="rounded-lg bg-white border border-[#243E32]/18 px-2.5 py-1.5 text-xs text-[#243E32]"
          />
          <input
            type="email"
            aria-label="Email"
            placeholder="Email"
            value={form.email}
            onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
            className="rounded-lg bg-white border border-[#243E32]/18 px-2.5 py-1.5 text-xs text-[#243E32]"
          />
        </div>
        <textarea
          rows={2}
          aria-label="Message"
          placeholder="Your message..."
          value={form.message}
          onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
          className="w-full rounded-lg bg-white border border-[#243E32]/18 px-2.5 py-1.5 text-xs text-[#243E32]"
        />
        {status.type === 'success' && (
          <p className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#244C3C]">
            <CheckCircle2 className="w-3.5 h-3.5" /> {status.text}
          </p>
        )}
        {status.type === 'error' && (
          <p className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#D45A45]">
            <AlertCircle className="w-3.5 h-3.5" /> {status.text}
          </p>
        )}
        <motion.button
          type="submit"
          disabled={status.type === 'submitting'}
          whileTap={{ scale: 0.97 }}
          transition={BUTTON_SPRING}
          className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[#D45A45] text-white text-xs font-semibold hover:bg-[#B84734] cursor-pointer"
        >
          <Send className="w-3.5 h-3.5" />
          <span>{status.type === 'submitting' ? 'Sending...' : 'Send Note'}</span>
        </motion.button>
      </form>
    </div>
  );
}
