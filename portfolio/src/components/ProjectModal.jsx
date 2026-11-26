import React, { useEffect } from 'react';
import { X, ExternalLink, Star, Layers, CheckCircle2, Code2 } from 'lucide-react';
import { GithubIcon } from './Icons';

export default function ProjectModal({ project, onClose }) {
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  if (!project) return null;

  const metrics = project.metrics || {};
  const tags = Array.isArray(project.tags) ? project.tags : [];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/60 backdrop-blur-md animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto surface-card p-6 sm:p-8 flex flex-col space-y-6 shadow-2xl animate-in zoom-in-95 duration-200 bg-white"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Header: Category & Close Button */}
        <div className="flex items-center justify-between pb-2">
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-mono font-bold bg-purple-50 text-purple-700 border border-purple-200">
              {project.category || 'Engineering'}
            </span>
            {project.featured && (
              <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-bold bg-amber-400 text-slate-950">
                <Star size={11} className="fill-slate-950" />
                <span>Featured Case Study</span>
              </span>
            )}
          </div>

          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 rounded-full flex items-center justify-center text-slate-500 hover:text-slate-950 hover:bg-slate-100 transition-colors focus:outline-none cursor-pointer"
            aria-label="Close modal"
          >
            <X size={18} />
          </button>
        </div>

        {/* Project Cover Image */}
        {project.cover_image ? (
          <div className="relative h-60 sm:h-72 -mx-6 sm:-mx-8 overflow-hidden bg-slate-100 border-y border-slate-200">
            <img
              src={project.cover_image}
              alt={project.title}
              className="w-full h-full object-cover"
            />
          </div>
        ) : (
          <div className="h-44 -mx-6 sm:-mx-8 flex flex-col items-center justify-center bg-gradient-to-br from-purple-100 to-indigo-100 p-6 text-center">
            <Code2 size={36} className="text-purple-600 mb-2" />
            <span className="text-xl font-bold text-slate-900">{project.title}</span>
          </div>
        )}

        {/* Project Title & Description */}
        <div className="space-y-3">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
            {project.title}
          </h2>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            {project.description}
          </p>
        </div>

        {/* Architecture Details / Content */}
        {project.content && (
          <div className="space-y-2 p-4 rounded-xl bg-slate-50 border border-slate-200/80">
            <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider font-mono">
              System Architecture & Implementation
            </h4>
            <div className="text-xs sm:text-sm text-slate-700 leading-relaxed whitespace-pre-line font-mono">
              {project.content}
            </div>
          </div>
        )}

        {/* Metrics Grid */}
        {Object.keys(metrics).length > 0 && (
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {Object.entries(metrics).map(([key, value], mIdx) => (
              <div key={mIdx} className="p-3 rounded-xl bg-purple-50/60 border border-purple-200/60 text-center">
                <div className="text-lg font-bold text-purple-700 font-mono">{String(value)}</div>
                <div className="text-[10px] uppercase font-bold text-slate-500 tracking-wider font-mono mt-0.5">
                  {key.replace(/_/g, ' ')}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Tech Stack Tags */}
        {tags.length > 0 && (
          <div className="space-y-2">
            <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider font-mono">
              Stack & Protocols
            </h4>
            <div className="flex flex-wrap gap-2">
              {tags.map((tag, tIdx) => (
                <span
                  key={tIdx}
                  className="text-xs font-mono font-bold px-3 py-1 rounded-lg bg-slate-100 text-slate-800 border border-slate-200"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Action Buttons */}
        <div className="flex flex-wrap items-center justify-end gap-3 pt-4 border-t border-slate-200">
          {project.repo_url && (
            <a
              href={project.repo_url}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-900 font-bold text-xs transition-colors"
            >
              <GithubIcon size={15} />
              <span>GitHub Repo</span>
            </a>
          )}
          {project.live_url && (
            <a
              href={project.live_url}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-700 text-white font-bold text-xs shadow-md transition-all active:scale-95"
            >
              <ExternalLink size={15} />
              <span>Launch Live System</span>
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
