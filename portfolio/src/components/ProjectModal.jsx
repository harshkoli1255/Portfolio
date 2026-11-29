import React, { useState } from 'react';
import { X, ExternalLink } from 'lucide-react';
import { GithubIcon } from './Icons';
import useModal from '../hooks/useModal';

export default function ProjectModal({ project, onClose }) {
  const dialogRef = useModal(!!project);
  const [imageError, setImageError] = useState(false);

  if (!project) return null;

  const metrics = project.metrics || {};
  const tags = Array.isArray(project.tags) ? project.tags : [];
  const repoUrl = project.repo_url || project.github_url;

  return (
    <dialog
      ref={dialogRef}
      onCancel={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-project-title"
      className="craft-dialog"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-[#161917] border border-[#292E2A] rounded-lg p-6 sm:p-8 flex flex-col space-y-6 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between pb-4 border-b border-[#292E2A]">
          <span className="text-xs font-mono text-[#A8C5AD]">
            {project.category || 'Software Engineering'}
          </span>

          <button
            type="button"
            onClick={onClose}
            className="w-10 h-10 rounded-md border border-[#292E2A] bg-[#111411] text-[#A1AAA3] hover:text-[#F4F5F2] flex items-center justify-center transition-colors cursor-pointer"
            aria-label="Close project details"
          >
            <X size={16} aria-hidden="true" />
          </button>
        </div>

        <div className="aspect-[16/10] overflow-hidden rounded-md bg-[#111411] border border-[#292E2A]">
          {project.cover_image && !imageError ? (
            <img
              src={project.cover_image}
              alt={project.title}
              decoding="async"
              onError={() => setImageError(true)}
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center">
              <span className="text-xs font-mono text-[#7D877F]">{project.category || 'Engineering'}</span>
              <span className="text-lg font-display font-semibold text-[#F4F5F2] mt-1">{project.title}</span>
            </div>
          )}
        </div>

        <div className="space-y-2">
          <h2 id="modal-project-title" className="text-2xl font-semibold text-[#F4F5F2]">
            {project.title}
          </h2>
          <p className="text-sm text-[#A1AAA3] leading-relaxed">
            {project.description}
          </p>
        </div>

        {project.content && (
          <div className="space-y-2 p-4 rounded-md bg-[#111411] border border-[#292E2A]">
            <h3 className="text-xs font-mono text-[#D1BA96]">
              Architecture &amp; Implementation
            </h3>
            <div className="text-xs text-[#A1AAA3] leading-relaxed whitespace-pre-line font-mono">
              {project.content}
            </div>
          </div>
        )}

        {Object.keys(metrics).length > 0 && (
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {Object.entries(metrics).map(([key, value], mIdx) => (
              <div key={mIdx} className="p-3 rounded-md bg-[#111411] border border-[#292E2A] text-center">
                <span className="block font-mono text-base font-semibold text-[#F4F5F2]">{value}</span>
                <span className="block text-[11px] text-[#7D877F] mt-0.5">{key}</span>
              </div>
            ))}
          </div>
        )}

        {tags.length > 0 && (
          <div className="space-y-2">
            <h3 className="text-xs font-mono text-[#7D877F]">Technologies</h3>
            <div className="flex flex-wrap gap-1.5">
              {tags.map((tag, idx) => (
                <span
                  key={idx}
                  className="text-xs font-mono px-2.5 py-1 rounded bg-[#111411] text-[#A1AAA3] border border-[#292E2A]"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        )}

        <div className="pt-4 border-t border-[#292E2A] flex flex-wrap gap-3">
          {repoUrl && (
            <a href={repoUrl} target="_blank" rel="noreferrer" className="btn-secondary">
              <GithubIcon size={15} />
              <span>View Source</span>
            </a>
          )}
          {project.live_url && (
            <a href={project.live_url} target="_blank" rel="noreferrer" className="btn-primary">
              <ExternalLink size={15} />
              <span>Launch Live Demo</span>
            </a>
          )}
        </div>
      </div>
    </dialog>
  );
}
