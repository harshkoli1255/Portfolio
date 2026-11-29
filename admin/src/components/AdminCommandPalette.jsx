import React, { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Search, Plus, FolderGit2, ArrowRight } from 'lucide-react';
import { NAV_GROUPS } from './Sidebar';

export default function AdminCommandPalette({
  open,
  onClose,
  onSelectTab,
  onNewProject,
  projects = [],
  onEditProject,
}) {
  const [query, setQuery] = useState('');
  const inputRef = useRef(null);

  useEffect(() => {
    if (open) {
      setQuery('');
      setTimeout(() => inputRef.current?.focus(), 20);
    }
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  const actions = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = [
      {
        id: 'act-new-project',
        label: 'New Project',
        group: 'Quick Actions',
        Icon: Plus,
        run: () => {
          onNewProject();
          onClose();
        },
      },
      {
        id: 'act-import-gh',
        label: 'Import GitHub Repository',
        group: 'Quick Actions',
        Icon: FolderGit2,
        run: () => {
          onSelectTab('github');
          onClose();
        },
      },
      ...NAV_GROUPS.flatMap((g) =>
        g.items.map((item) => ({
          id: `nav-${item.id}`,
          label: item.label,
          group: g.label,
          Icon: item.Icon,
          run: () => {
            onSelectTab(item.id);
            onClose();
          },
        }))
      ),
      ...projects.slice(0, 12).map((p) => ({
        id: `proj-${p.id}`,
        label: `Edit: ${p.title}`,
        group: 'Projects',
        Icon: ArrowRight,
        run: () => {
          onEditProject(p);
          onClose();
        },
      })),
    ];

    if (!q) return list.slice(0, 14);
    return list.filter(
      (item) => item.label.toLowerCase().includes(q) || item.group.toLowerCase().includes(q)
    );
  }, [query, projects, onNewProject, onSelectTab, onEditProject, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-50 flex items-start justify-center pt-[12vh] px-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-xs"
          />
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Studio command palette"
            initial={{ opacity: 0, scale: 0.97, y: -8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: -8 }}
            transition={{ duration: 0.16 }}
            className="relative z-10 w-full max-w-lg studio-card shadow-2xl overflow-hidden"
          >
            <div className="flex items-center gap-2.5 px-4 py-3 border-b" style={{ borderColor: 'var(--st-border)' }}>
              <Search className="w-4 h-4 shrink-0" style={{ color: 'var(--st-muted)' }} />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Jump to module, project, or action..."
                className="w-full bg-transparent text-sm focus:outline-none"
                style={{ color: 'var(--st-text)' }}
              />
              <kbd
                className="text-[10px] font-mono px-1.5 py-0.5 rounded"
                style={{ backgroundColor: 'var(--st-elevated)', color: 'var(--st-muted)' }}
              >
                ESC
              </kbd>
            </div>

            <div className="max-h-80 overflow-y-auto p-2 space-y-1">
              {actions.length === 0 ? (
                <p className="text-xs text-center py-8" style={{ color: 'var(--st-muted)' }}>
                  No matching commands or projects.
                </p>
              ) : (
                actions.map((item) => {
                  const Icon = item.Icon;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={item.run}
                      className="w-full flex items-center justify-between gap-2 px-3 py-2 rounded-lg text-sm hover:bg-white/5 transition-colors studio-focus cursor-pointer text-left"
                      style={{ color: 'var(--st-text)' }}
                    >
                      <span className="flex items-center gap-2.5 min-w-0">
                        <Icon className="w-4 h-4 shrink-0" style={{ color: 'var(--st-accent)' }} />
                        <span className="truncate">{item.label}</span>
                      </span>
                      <span className="text-[11px] shrink-0" style={{ color: 'var(--st-muted)' }}>
                        {item.group}
                      </span>
                    </button>
                  );
                })
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
