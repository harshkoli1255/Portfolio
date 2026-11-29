import React, { useState, useRef, useEffect } from 'react';
import { X, Terminal } from 'lucide-react';
import useModal from '../hooks/useModal';
import { sound } from '../utils/audio';

export default function TerminalConsole({
  open,
  onClose,
  profile,
  projects = [],
  skills = [],
  openSourceData,
}) {
  const [input, setInput] = useState('');
  const [history, setHistory] = useState([
    { type: 'system', text: 'COMMITCRAFT Developer Console — Type "help" for available commands.' },
  ]);
  const inputRef = useRef(null);
  const bottomRef = useRef(null);

  const dialogRef = useModal(open);
  useEffect(() => {
    if (bottomRef.current) bottomRef.current.scrollIntoView({ block: 'nearest' });
  }, [history]);

  if (!open) return null;

  const runCommand = (rawCmd) => {
    const cmd = rawCmd.trim().toLowerCase();
    if (!cmd) return;
    sound.playClick();

    const next = [...history, { type: 'input', text: `$ ${cmd}` }];

    if (cmd === 'clear') {
      setHistory([{ type: 'system', text: 'Console cleared. Type "help" for commands.' }]);
      setInput('');
      return;
    }

    if (cmd === 'help') {
      next.push({
        type: 'output',
        text: 'Available commands: help | about | projects | skills | github | contact | clear',
      });
    } else if (cmd === 'about') {
      next.push({
        type: 'output',
        text: `${profile?.name || 'Harsh Koli'} — ${profile?.title || 'Developer portfolio'}\n${profile?.bio || ''}`,
      });
    } else if (cmd === 'projects') {
      const published = projects.filter((p) => p.published);
      if (published.length === 0) {
        next.push({ type: 'output', text: 'No published projects found.' });
      } else {
        next.push({
          type: 'output',
          text: published
            .map((p, i) => `${i + 1}. ${p.title} [${p.category || 'Engineering'}] — ${p.repo_url || p.github_url || 'No repository link'}`)
            .join('\n'),
        });
      }
    } else if (cmd === 'skills') {
      const list = skills.length > 0 ? skills.map((s) => s.name || s).join(', ') : 'No skills published yet.';
      next.push({ type: 'output', text: `Published skills: ${list}` });
    } else if (cmd === 'github') {
      const prs = openSourceData?.contributions || [];
      next.push({
        type: 'output',
        text:
          `GitHub: ${profile?.github || 'Not published'}\nUpstream PRs (${prs.length}):\n` +
          prs.map((pr) => `• [${pr.status || 'PR'}] ${pr.title} (${pr.repo || pr.org})`).join('\n'),
      });
    } else if (cmd === 'duck') {
      next.push({
        type: 'output',
        text: 'Rubber duck debugging protocol active: explain the invariant clearly and the bug reveals itself.',
      });
    } else if (cmd === 'contact') {
      next.push({
        type: 'output',
        text: `Email: ${profile?.email || 'Not published'}\nLocation: ${profile?.location || 'Not published'}`,
      });
      const el = document.getElementById('contact');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    } else {
      next.push({
        type: 'error',
        text: `Unknown command "${cmd}". Type "help" for safe predefined commands.`,
      });
    }

    setHistory(next);
    setInput('');
  };

  return (
    <dialog
      ref={dialogRef}
      onCancel={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Developer Terminal"
      className="craft-dialog"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl bg-[#101113] border border-[#272A2D] rounded-md shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-4 py-3 bg-[#151719] border-b border-[#272A2D] flex items-center justify-between">
          <div className="flex items-center gap-2 text-xs font-mono text-[#9ACB8C]">
            <Terminal size={14} aria-hidden="true" />
            <span>commitcraft@world:~</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 rounded text-[#A1A1AA] hover:text-[#F4F4F5] flex items-center justify-center cursor-pointer"
            aria-label="Close terminal"
          >
            <X size={15} aria-hidden="true" />
          </button>
        </div>

        <div role="log" aria-live="polite" className="p-4 h-72 overflow-y-auto font-mono text-xs space-y-2.5 bg-[#09090B]">
          {history.map((entry, idx) => (
            <div
              key={idx}
              className={`whitespace-pre-wrap leading-relaxed ${
                entry.type === 'input'
                  ? 'text-[#9ACB8C] font-medium'
                  : entry.type === 'error'
                  ? 'text-rose-400'
                  : entry.type === 'system'
                  ? 'text-[#D5B783]'
                  : 'text-[#A1A1AA]'
              }`}
            >
              {entry.text}
            </div>
          ))}
          <div ref={bottomRef} />
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            runCommand(input);
          }}
          className="px-4 py-3 bg-[#151719] border-t border-[#272A2D] flex items-center gap-2.5"
        >
          <span className="font-mono text-xs text-[#9ACB8C] font-semibold">$</span>
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="help, projects, skills, github, contact…"
            aria-label="Terminal command input"
            autoComplete="off"
            spellCheck={false}
            className="flex-1 bg-transparent text-[#F4F4F5] font-mono text-xs focus:outline-none placeholder:text-[#85858E]"
          />
          <button type="submit" className="btn-secondary text-xs py-1.5 px-3 min-h-[34px]">
            Run
          </button>
        </form>
      </div>
    </dialog>
  );
}
