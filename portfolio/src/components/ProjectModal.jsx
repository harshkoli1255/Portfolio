import React, { useEffect } from 'react';
import { X, ExternalLink, Code2 } from 'lucide-react';
import { GithubIcon } from './Icons';
import { sound } from '../utils/audio';

export default function ProjectModal({ project, onClose }) {
  useEffect(() => {
    sound.playDing();
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        sound.playClick();
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  if (!project) return null;

  const handleClose = () => {
    sound.playClick();
    onClose();
  };

  const metrics = project.metrics || {};
  const tags = Array.isArray(project.tags) ? project.tags : [];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-project-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-md animate-in fade-in duration-200"
      onClick={handleClose}
    >
      <div
        className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto mc-panel p-6 sm:p-8 flex flex-col space-y-6 shadow-2xl animate-in zoom-in-95 duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Header */}
        <div className="flex items-center justify-between pb-2 border-b border-black">
          <div className="flex items-center gap-2">
            <span className="badge-tag bg-[#1E2030] text-[#00F0FF] border-[#00F0FF]/40 font-pixel">
              {project.category || 'Engineering'}
            </span>
            {project.featured && (
              <span className="badge-tag bg-[#3A2207] text-[#F59E0B] border-[#F59E0B]/50 font-pixel">
                ★ Legendary Artifact
              </span>
            )}
          </div>

          <button
            type="button"
            onClick={handleClose}
            className="w-8 h-8 mc-slot text-zinc-400 hover:text-white transition-colors cursor-pointer"
            aria-label="Close recipe modal"
          >
            <X size={16} aria-hidden="true" />
          </button>
        </div>

        {/* Project Cover Image */}
        {project.cover_image ? (
          <div className="relative h-60 sm:h-72 -mx-6 sm:-mx-8 overflow-hidden bg-black border-y-2 border-black">
            <img
              src={project.cover_image}
              alt={project.title}
              decoding="async"
              className="w-full h-full object-cover"
            />
          </div>
        ) : (
          <div className="h-44 -mx-6 sm:-mx-8 flex flex-col items-center justify-center bg-[#151724] border-y-2 border-black p-6 text-center">
            <Code2 size={36} className="text-[#00F0FF] mb-2 opacity-80" aria-hidden="true" />
            <span className="text-lg font-pixel font-bold text-white">{project.title}</span>
          </div>
        )}

        {/* Project Title & Description */}
        <div className="space-y-2">
          <h2 id="modal-project-title" className="text-xl sm:text-2xl font-bold font-pixel text-white">
            {project.title}
          </h2>
          <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed font-sans">
            {project.description}
          </p>
        </div>

        {/* Architecture Details */}
        {project.content && (
          <div className="space-y-2 p-4 bg-[#121420] border-2 border-black shadow-[inset_2px_2px_0px_#08090E]">
            <h4 className="text-xs font-pixel font-bold text-[#F59E0B] uppercase tracking-wider">
              ✦ System Architecture & Implementation Recipe
            </h4>
            <div className="text-xs text-zinc-300 leading-relaxed whitespace-pre-line font-mono">
              {project.content}
            </div>
          </div>
        )}

        {/* Metrics Grid */}
        {Object.keys(metrics).length > 0 && (
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {Object.entries(metrics).map(([key, value], mIdx) => (
              <div key={mIdx} className="mc-slot w-full h-auto py-2 px-3 text-center flex-col">
                <div className="text-base font-pixel font-bold text-[#00F0FF]">{String(value)}</div>
                <div className="text-[9px] uppercase font-pixel text-zinc-400 mt-0.5">
                  {key.replace(/_/g, ' ')}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Tech Stack Tags */}
        {tags.length > 0 && (
          <div className="space-y-2">
            <h4 className="text-xs font-pixel font-bold text-zinc-400 uppercase tracking-wider">
              Crafting Ingredients & Protocols
            </h4>
            <div className="flex flex-wrap gap-1.5">
              {tags.map((tag, tIdx) => (
                <span
                  key={tIdx}
                  className="badge-tag bg-[#161826] text-[#00F0FF] font-pixel text-xs"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Action Buttons */}
        <div className="flex flex-wrap items-center justify-end gap-3 pt-4 border-t-2 border-black">
          {project.repo_url && (
            <a
              href={project.repo_url}
              target="_blank"
              rel="noreferrer"
              className="mc-button text-xs"
            >
              <GithubIcon size={14} />
              <span>GitHub Repo</span>
            </a>
          )}
          {project.live_url && (
            <a
              href={project.live_url}
              target="_blank"
              rel="noreferrer"
              className="mc-button mc-button-primary text-xs"
            >
              <ExternalLink size={14} />
              <span>Launch Live System</span>
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
