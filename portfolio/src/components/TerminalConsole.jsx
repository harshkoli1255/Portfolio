import React, { useState, useRef, useEffect } from 'react';
import { X, Terminal } from 'lucide-react';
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
    { type: 'system', text: 'COMMITCRAFT Developer Terminal v1.0 — Type "help" for available commands.' },
  ]);
  const inputRef = useRef(null);
  const bottomRef = useRef(null);

  useEffect(() => {
    if (open) {
      setTimeout(() => inputRef.current?.focus(), 60);
    }
  }, [open]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [history]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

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
        text: `${profile?.name || 'Harsh Koli'} — ${profile?.title || 'Systems Architect'}\n${profile?.bio || ''}`,
      });
    } else if (cmd === 'projects') {
      const published = projects.filter((p) => p.published);
      if (published.length === 0) {
        next.push({ type: 'output', text: 'No published projects found.' });
      } else {
        next.push({
          type: 'output',
          text: published
            .map((p, i) => `${i + 1}. ${p.title} [${p.category || 'Engineering'}] — ${p.repo_url || 'Private'}`)
            .join('\n'),
        });
      }
    } else if (cmd === 'skills') {
      const list = skills.length > 0 ? skills.map((s) => s.name || s).join(', ') : 'Go, TypeScript, React, Node.js, Three.js, OpenTelemetry';
      next.push({ type: 'output', text: `Verified Tech Stack: ${list}` });
    } else if (cmd === 'github') {
      const prs = openSourceData?.contributions || [];
      next.push({
        type: 'output',
        text: `GitHub: ${profile?.github || 'https://github.com/harshkoli1255'}\nUpstream PRs (${prs.length}):\n` +
          prs.map((pr) => `• [${pr.status || 'PR'}] ${pr.title} (${pr.repo || pr.org})`).join('\n'),
      });
    } else if (cmd === 'contact') {
      next.push({
        type: 'output',
        text: `Email: ${profile?.email || 'harsh@mirai.dev'}\nLocation: ${profile?.location || 'San Francisco & Mumbai'}`,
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
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Developer Terminal"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl mc-panel bg-[#0C0E14] border-2 border-[#00F0FF] shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-4 py-2.5 bg-[#151824] border-b-2 border-black flex items-center justify-between">
          <div className="flex items-center gap-2 text-xs font-pixel text-[#84CC16]">
            <Terminal size={14} aria-hidden="true" />
            <span>commitcraft@realm:~</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="text-zinc-400 hover:text-white p-1 cursor-pointer"
            aria-label="Close terminal"
          >
            <X size={15} aria-hidden="true" />
          </button>
        </div>

        <div className="p-4 h-72 overflow-y-auto font-mono text-xs space-y-2.5 bg-[#0A0C10]">
          {history.map((entry, idx) => (
            <div
              key={idx}
              className={`whitespace-pre-wrap leading-relaxed ${
                entry.type === 'input'
                  ? 'text-[#00F0FF] font-bold'
                  : entry.type === 'error'
                  ? 'text-rose-400'
                  : entry.type === 'system'
                  ? 'text-[#F59E0B]'
                  : 'text-zinc-200'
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
          className="px-4 py-2.5 bg-[#12141E] border-t-2 border-black flex items-center gap-2"
        >
          <span className="font-mono text-xs text-[#84CC16] font-bold">$</span>
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Type help, projects, skills, github, contact…"
            aria-label="Terminal command input"
            autoComplete="off"
            spellCheck={false}
            className="flex-1 bg-transparent text-white font-mono text-xs focus:outline-none"
          />
          <button type="submit" className="mc-button mc-button-primary py-1 px-3 text-xs">
            Run
          </button>
        </form>
      </div>
    </div>
  );
}
