import React, { useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X, ExternalLink } from 'lucide-react';
import { GitHubIcon } from '../BrandIcons';
import { getStructureArchetype } from '../../utils/projectWorld';
import { MODAL_TRANSITION } from '../../experience/motionTokens';

export default function ProjectModal({ project, onClose }) {
  const closeBtnRef = useRef(null);

  useEffect(() => {
    if (!project) return;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose?.();
    };
    window.addEventListener('keydown', onKey);
    closeBtnRef.current?.focus();
    return () => window.removeEventListener('keydown', onKey);
  }, [project, onClose]);

  const archetype = project ? getStructureArchetype(project) : null;
  const tags = Array.isArray(project?.tags) ? project.tags : [];

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={MODAL_TRANSITION}
          onClick={onClose}
          className="fixed inset-0 z-50 bg-[#243E32]/45 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
        >
          <motion.div
            initial={{ opacity: 0, y: 14, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.98 }}
            transition={MODAL_TRANSITION}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl rounded-3xl bg-[#FBF8EE] border border-[#243E32]/15 shadow-[0_28px_64px_rgba(36,62,50,0.22)] overflow-hidden"
          >
            {project.cover_image ? (
              <div className="aspect-[16/9] w-full bg-[#D6EBFA]/40 overflow-hidden">
                <img
                  src={project.cover_image}
                  alt={`${project.title} preview`}
                  className="w-full h-full object-cover"
                />
              </div>
            ) : null}

            <div className="p-6 sm:p-8">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-xs font-semibold text-[#4164AD]">
                    {archetype?.type} · {project.category || 'Project'}
                  </p>
                  <h3
                    id="project-modal-title"
                    className="mt-1 font-display font-bold text-2xl sm:text-3xl text-[#243E32]"
                  >
                    {project.title}
                  </h3>
                </div>

                <button
                  ref={closeBtnRef}
                  type="button"
                  onClick={onClose}
                  aria-label="Close project details"
                  className="w-10 h-10 rounded-full inline-flex items-center justify-center bg-[#243E32]/8 text-[#243E32] hover:bg-[#D45A45] hover:text-white transition-colors town-focus shrink-0 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <p className="mt-4 text-base text-[#243E32]/85 leading-relaxed">
                {project.description}
              </p>

              {tags.length > 0 && (
                <div className="mt-5 flex flex-wrap gap-2">
                  {tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 rounded-full bg-[#F6F1E2] border border-[#243E32]/12 text-xs font-medium text-[#243E32]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              )}

              <div className="mt-7 pt-5 border-t border-[#243E32]/12 flex flex-wrap items-center gap-3">
                {project.github_url ? (
                  <a
                    href={project.github_url}
                    target="_blank"
                    rel="noreferrer"
                    className="town-press inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#244C3C] text-white text-sm font-semibold hover:bg-[#243E32] town-focus min-h-[44px]"
                  >
                    <GitHubIcon className="w-4 h-4" />
                    <span>View on GitHub</span>
                  </a>
                ) : null}

                {project.live_url ? (
                  <a
                    href={project.live_url}
                    target="_blank"
                    rel="noreferrer"
                    className="town-press inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#D45A45] text-white text-sm font-semibold hover:bg-[#B84734] town-focus min-h-[44px]"
                  >
                    <ExternalLink className="w-4 h-4" aria-hidden="true" />
                    <span>Live Demo</span>
                  </a>
                ) : null}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
