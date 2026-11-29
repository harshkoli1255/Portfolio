import React, { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Search,
  CornerDownLeft,
  Compass,
  Sun,
  Moon,
  FileText,
  FolderGit2,
  Cpu,
  GitPullRequest,
  Hash,
  X,
} from 'lucide-react';
import { EASE_OUT } from '../../experience/motionTokens';

export default function CommandPalette({
  open,
  onClose,
  projects = [],
  skills = [],
  openSource = [],
  profile,
  quickView = false,
  theme = 'day',
  onToggleTheme,
  onToggleMode,
  onSelectProject,
  onSelectSkill,
  onNavigateSection,
}) {
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef(null);
  const prevFocusRef = useRef(null);

  useEffect(() => {
    if (open) {
      prevFocusRef.current = document.activeElement;
      setQuery('');
      setActiveIndex(0);
      requestAnimationFrame(() => inputRef.current?.focus());
    } else if (prevFocusRef.current && typeof prevFocusRef.current.focus === 'function') {
      prevFocusRef.current.focus();
      prevFocusRef.current = null;
    }
  }, [open]);

  const commands = useMemo(() => {
    const list = [
      { id: 'nav-hero', group: 'Navigation', label: 'Go Home', Icon: Hash, run: () => onNavigateSection('hero') },
      { id: 'nav-about', group: 'Navigation', label: 'View About', Icon: Hash, run: () => onNavigateSection('about') },
      { id: 'nav-work', group: 'Navigation', label: 'Explore Work', Icon: Hash, run: () => onNavigateSection('work') },
      { id: 'nav-skills', group: 'Navigation', label: 'View Skills', Icon: Hash, run: () => onNavigateSection('skills') },
      { id: 'nav-oss', group: 'Navigation', label: 'Open Source', Icon: Hash, run: () => onNavigateSection('open-source') },
      { id: 'nav-journey', group: 'Navigation', label: 'My Journey / Hall of Milestones', Icon: Hash, run: () => onNavigateSection('journey') },
      { id: 'nav-contact', group: 'Navigation', label: 'Contact', Icon: Hash, run: () => onNavigateSection('contact') },
      {
        id: 'act-mode',
        group: 'Actions',
        label: quickView ? 'Switch to Explore Town (3D)' : 'Switch to Quick View',
        Icon: Compass,
        run: () => onToggleMode?.(),
      },
      {
        id: 'act-theme',
        group: 'Actions',
        label: `Switch to ${theme === 'day' ? 'Night' : 'Day'} Theme`,
        Icon: theme === 'day' ? Moon : Sun,
        run: () => onToggleTheme?.(),
      },
      {
        id: 'act-github',
        group: 'Actions',
        label: 'Open GitHub Profile',
        Icon: GitPullRequest,
        run: () => window.open(profile?.github || 'https://github.com/harshkoli1255', '_blank', 'noopener,noreferrer'),
      },
    ];

    if (profile?.resume_url) {
      list.push({
        id: 'act-resume',
        group: 'Actions',
        label: 'View Resume (PDF)',
        Icon: FileText,
        run: () => window.open(profile.resume_url, '_blank', 'noopener,noreferrer'),
      });
    }

    for (const p of projects) {
      list.push({
        id: `proj-${p.id || p.slug}`,
        group: 'Projects',
        label: p.title,
        subtitle: p.category || '',
        Icon: FolderGit2,
        run: () => onSelectProject?.(p),
      });
    }

    for (const s of skills) {
      if (!s?.name) continue;
      list.push({
        id: `skill-${s.id || s.name}`,
        group: 'Technologies',
        label: s.name,
        subtitle: s.category || '',
        Icon: Cpu,
        run: () => {
          onNavigateSection('skills');
          onSelectSkill?.(s);
        },
      });
    }

    const ossList = Array.isArray(openSource?.contributions)
      ? openSource.contributions
      : Array.isArray(openSource)
        ? openSource
        : [];
    for (const pr of ossList) {
      if (!pr?.title) continue;
      list.push({
        id: `oss-${pr.id || pr.pr_number}`,
        group: 'Open Source',
        label: `${pr.repo || 'OpenTelemetry'} #${pr.pr_number || ''}`,
        subtitle: pr.title,
        Icon: GitPullRequest,
        run: () => {
          if (pr.pr_url) window.open(pr.pr_url, '_blank', 'noopener,noreferrer');
          else onNavigateSection('open-source');
        },
      });
    }

    return list;
  }, [projects, skills, openSource, profile, quickView, theme, onToggleTheme, onToggleMode, onSelectProject, onSelectSkill, onNavigateSection]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return commands.slice(0, 14);
    return commands
      .filter(
        (c) =>
          c.label.toLowerCase().includes(q) ||
          c.group.toLowerCase().includes(q) ||
          (c.subtitle && c.subtitle.toLowerCase().includes(q))
      )
      .slice(0, 14);
  }, [commands, query]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  const executeItem = (item) => {
    if (!item) return;
    onClose?.();
    item.run?.();
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Escape') {
      e.preventDefault();
      onClose?.();
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActiveIndex((i) => (filtered.length ? (i + 1) % filtered.length : 0));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveIndex((i) => (filtered.length ? (i - 1 + filtered.length) % filtered.length : 0));
    } else if (e.key === 'Enter' && filtered[activeIndex]) {
      e.preventDefault();
      executeItem(filtered[activeIndex]);
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Command palette"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16, ease: EASE_OUT }}
          onClick={onClose}
          onKeyDown={handleKeyDown}
          className="fixed inset-0 z-50 bg-[#12261E]/55 backdrop-blur-sm flex items-start justify-center pt-[12vh] px-4"
        >
          <motion.div
            initial={{ opacity: 0, y: -12, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.2, ease: EASE_OUT }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-xl rounded-2xl bg-[#FFFDF6] border border-[#DCE1D5] shadow-[0_28px_72px_rgba(18,38,30,0.32)] overflow-hidden text-[#244C3C]"
          >
            <div className="flex items-center gap-3 px-4 py-3.5 border-b border-[#DCE1D5]">
              <Search className="w-4 h-4 text-[#52675B] shrink-0" aria-hidden="true" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search sections, projects, technologies, or actions..."
                aria-label="Search commands"
                className="flex-1 bg-transparent text-sm text-[#244C3C] placeholder:text-[#52675B]/70 focus:outline-none"
              />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close command palette"
                className="w-7 h-7 rounded-full inline-flex items-center justify-center text-[#52675B] hover:bg-[#244C3C]/8 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="max-h-[55vh] overflow-y-auto p-2">
              {filtered.length === 0 ? (
                <p className="py-8 text-center text-sm text-[#52675B]">
                  No matching commands for &ldquo;{query}&rdquo;.
                </p>
              ) : (
                <ul role="listbox" aria-label="Command results" className="space-y-0.5">
                  {filtered.map((item, idx) => {
                    const Icon = item.Icon;
                    const selected = idx === activeIndex;
                    return (
                      <li key={item.id}>
                        <button
                          type="button"
                          role="option"
                          aria-selected={selected}
                          onMouseEnter={() => setActiveIndex(idx)}
                          onClick={() => executeItem(item)}
                          className={`w-full text-left px-3 py-2.5 rounded-xl flex items-center justify-between gap-3 transition-colors cursor-pointer ${
                            selected ? 'bg-[#244C3C] text-[#FFFDF6]' : 'hover:bg-[#F8F7F0]'
                          }`}
                        >
                          <div className="flex items-center gap-3 min-w-0">
                            <Icon
                              className={`w-4 h-4 shrink-0 ${selected ? 'text-[#FBE1A0]' : 'text-[#D45A45]'}`}
                              aria-hidden="true"
                            />
                            <div className="min-w-0">
                              <p className="text-sm font-semibold truncate">{item.label}</p>
                              {item.subtitle && (
                                <p
                                  className={`text-xs truncate ${
                                    selected ? 'text-[#FFFDF6]/75' : 'text-[#52675B]'
                                  }`}
                                >
                                  {item.subtitle}
                                </p>
                              )}
                            </div>
                          </div>
                          <span
                            className={`text-[11px] font-medium shrink-0 inline-flex items-center gap-1 ${
                              selected ? 'text-[#FFFDF6]/80' : 'text-[#52675B]'
                            }`}
                          >
                            <span>{item.group}</span>
                            {selected && <CornerDownLeft className="w-3 h-3" aria-hidden="true" />}
                          </span>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
