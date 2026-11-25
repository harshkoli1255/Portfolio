import React, { useEffect } from 'react';
import { X, ExternalLink, Star, Activity, Sparkles, Layers, CheckCircle2 } from 'lucide-react';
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
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/70 backdrop-blur-sm animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto surface-card p-6 sm:p-8 flex flex-col space-y-6 shadow-2xl animate-in zoom-in-95 duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Header: Category & Close Button */}
        <div className="flex items-center justify-between pb-2">
          <div className="flex items-center gap-2">
            <span className="badge-tag text-primary bg-primary/10 border-primary/20">
              {project.category || 'Engineering'}
            </span>
            {project.featured && (
              <span className="badge-tag text-amber-400 bg-amber-400/10 border-amber-400/20">
                Featured Case Study
              </span>
            )}
          </div>

          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 rounded-full flex items-center justify-center text-secondary hover:text-base-content hover:bg-base-content/10 transition-colors focus:outline-none cursor-pointer"
            aria-label="Close modal"
          >
            <X size={18} />
          </button>
        </div>

        {/* Project Cover Image */}
        {project.cover_image && (
          <div className="relative h-60 sm:h-72 -mx-6 sm:-mx-8 overflow-hidden bg-base-200 border-y border-base-content/10">
            <img
              src={project.cover_image}
              alt={project.title}
              className="w-full h-full object-cover"
            />
          </div>
        )}

        {/* Title & Core Overview */}
        <div className="space-y-3">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-base-content">
            {project.title}
          </h2>
          <p className="text-base text-secondary leading-relaxed">
            {project.description}
          </p>
        </div>

        {/* Technology Stack Tags */}
        <div className="space-y-2">
          <span className="text-xs font-semibold text-secondary uppercase tracking-wider font-mono block">
            Technologies Used
          </span>
          <div className="flex flex-wrap gap-1.5">
            {tags.map((tag, idx) => (
              <span key={idx} className="badge-tag font-mono text-xs">
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* Deep Dive / Architectural Content */}
        {project.content && (
          <div className="space-y-3 pt-2 border-t border-base-content/8">
            <span className="text-xs font-semibold text-secondary uppercase tracking-wider font-mono block">
              Architecture & Highlights
            </span>
            <div className="prose prose-sm dark:prose-invert max-w-none text-secondary text-sm leading-relaxed whitespace-pre-line">
              {project.content}
            </div>
          </div>
        )}

        {/* Project Performance Metrics */}
        {metrics && Object.keys(metrics).length > 0 && (
          <div className="p-4 rounded-xl bg-base-200 border border-base-content/8">
            <span className="text-xs font-semibold text-secondary uppercase tracking-wider font-mono block mb-3">
              Operational Metrics
            </span>
            <div className="grid grid-cols-3 gap-2 text-center">
              {metrics.stars !== undefined && (
                <div className="p-2 rounded-lg bg-base-300">
                  <span className="text-base font-bold text-base-content font-mono block">
                    {metrics.stars}
                  </span>
                  <span className="text-[11px] text-secondary">GitHub Stars</span>
                </div>
              )}
              {metrics.status && (
                <div className="p-2 rounded-lg bg-base-300">
                  <span className="text-base font-bold text-primary font-mono block">
                    {metrics.status}
                  </span>
                  <span className="text-[11px] text-secondary">Release Status</span>
                </div>
              )}
              {metrics.performance && (
                <div className="p-2 rounded-lg bg-base-300">
                  <span className="text-base font-bold text-emerald-400 font-mono block">
                    {metrics.performance}
                  </span>
                  <span className="text-[11px] text-secondary">Latency / Benchmark</span>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Modal Actions */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-base-content/10">
          <div className="flex items-center gap-3">
            {project.live_url && (
              <a
                href={project.live_url}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-primary text-primary-content font-medium text-xs sm:text-sm hover:opacity-90 active:scale-95 transition-all"
              >
                <span>Live Preview</span>
                <ExternalLink size={14} />
              </a>
            )}

            {project.github_url && (
              <a
                href={project.github_url}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-base-200 text-base-content border border-base-content/10 font-medium text-xs sm:text-sm hover:bg-base-100 transition-colors"
              >
                <GithubIcon size={15} />
                <span>Source Code</span>
              </a>
            )}
          </div>

          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-lg text-xs font-medium text-secondary hover:text-base-content transition-colors cursor-pointer"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
