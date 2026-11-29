import React, { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ImageOff, Play, Image as ImageIcon } from 'lucide-react';
import {
  getInteractiveProjectPreview,
  hasInteractiveDemo,
} from '../quickview/previews/ProjectPreviewRegistry';
import { IMAGE_CROSSFADE } from '../../experience/motionTokens';

/**
 * Genuine-first project media frame:
 * 1. Displays the real application screenshot (with pre-decode crossfade & optional gallery).
 * 2. Shows an honest "Preview unavailable" state when no genuine screenshot exists.
 * 3. Allows toggling to an optional secondary interactive demo when supported.
 */
export default function ProjectMediaFrame({
  project,
  aspectClass = 'aspect-[16/10]',
  darkTheme = false,
  onInspect,
}) {
  const [mode, setMode] = useState('screenshot'); // 'screenshot' | 'demo'
  const [galleryIdx, setGalleryIdx] = useState(0);
  const [readySrc, setReadySrc] = useState(null);
  const [hasError, setHasError] = useState(false);

  const gallery = useMemo(() => {
    const items = [];
    if (project?.cover_image) {
      items.push({ label: 'Primary', src: project.cover_image });
    }
    const slug = String(project?.slug || '').toLowerCase();
    if (slug.includes('viva')) {
      items[0] = { label: 'Student', src: project?.cover_image || '/projects/viva-ai.png' };
      items.push({ label: 'Faculty', src: '/projects/viva-ai-faculty.png' });
    }
    return items;
  }, [project?.cover_image, project?.slug]);

  const activeShot = gallery[galleryIdx] || gallery[0] || null;
  const activeSrc = activeShot?.src || '';
  const demoAvailable = hasInteractiveDemo(project);
  const isVisualization =
    project?.metrics?.preview_type === 'visualization' ||
    /\/(jiofibercli|glorax-logistics)\.webp$/i.test(activeSrc);

  useEffect(() => {
    setMode('screenshot');
    setGalleryIdx(0);
  }, [project?.id, project?.slug]);

  useEffect(() => {
    if (!activeSrc) {
      setReadySrc(null);
      setHasError(true);
      return;
    }

    let cancelled = false;
    setHasError(false);

    const img = new Image();
    img.src = activeSrc;
    const done = () => {
      if (!cancelled) setReadySrc(activeSrc);
    };

    if (typeof img.decode === 'function') {
      img
        .decode()
        .then(done)
        .catch(() => {
          if (!cancelled) setHasError(true);
        });
    } else {
      img.onload = done;
      img.onerror = () => {
        if (!cancelled) setHasError(true);
      };
    }

    return () => {
      cancelled = true;
    };
  }, [activeSrc]);

  const showUnavailable = !activeSrc || hasError;

  return (
    <div
      className={`relative w-full ${aspectClass} overflow-hidden flex flex-col ${
        darkTheme
          ? 'bg-[#0F141C] border-b border-[var(--qv-border)]'
          : 'bg-[#EEF3F8] border-b border-[#243E32]/12'
      }`}
    >
      {/* Subtle Browser Mockup Chrome + Demo / Gallery Toggle */}
      <div
        className={`px-3.5 py-2 flex items-center justify-between gap-2 shrink-0 border-b ${
          darkTheme
            ? 'bg-[var(--qv-surface)] border-[var(--qv-border)]'
            : 'bg-[#F6F1E2] border-[#243E32]/10'
        }`}
      >
        <div className="flex items-center gap-1.5 min-w-0">
          <span className="w-2 h-2 rounded-full bg-[#D45A45]" aria-hidden="true" />
          <span className="w-2 h-2 rounded-full bg-[#FBE1A0]" aria-hidden="true" />
          <span className="w-2 h-2 rounded-full bg-[#9CCB81]" aria-hidden="true" />
          <span
            className={`ml-1.5 text-[11px] font-mono truncate ${
              darkTheme ? 'text-[var(--qv-muted)]' : 'text-[#466155]'
            }`}
          >
            {project?.live_url
              ? project.live_url.replace(/^https?:\/\//, '')
              : project?.github_url?.replace(/^https?:\/\//, '') || project?.slug}
          </span>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          {mode === 'screenshot' && !showUnavailable && isVisualization && (
            <span
              className={`px-2 py-0.5 rounded-full text-[10px] font-semibold tracking-wide ${
                darkTheme
                  ? 'bg-white/10 text-[var(--qv-muted)] border border-white/10'
                  : 'bg-[#243E32]/8 text-[#466155] border border-[#243E32]/12'
              }`}
            >
              Project Visualization
            </span>
          )}
          {mode === 'screenshot' && gallery.length > 1 && (
            <div className="flex items-center gap-1 rounded-full bg-black/5 dark:bg-white/10 p-0.5">
              {gallery.map((g, i) => (
                <button
                  key={g.label}
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setGalleryIdx(i);
                  }}
                  className={`px-2 py-0.5 rounded-full text-[10px] font-semibold transition-colors cursor-pointer ${
                    galleryIdx === i
                      ? 'bg-[#244C3C] text-[#FBF8EE]'
                      : darkTheme
                        ? 'text-[var(--qv-muted)] hover:text-[var(--qv-text)]'
                        : 'text-[#466155] hover:text-[#243E32]'
                  }`}
                >
                  {g.label}
                </button>
              ))}
            </div>
          )}

          {demoAvailable && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setMode((m) => (m === 'screenshot' ? 'demo' : 'screenshot'));
              }}
              className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-semibold transition-colors cursor-pointer town-focus ${
                mode === 'demo'
                  ? 'bg-[#D45A45] text-white'
                  : darkTheme
                    ? 'bg-[var(--qv-bg)] text-[var(--qv-text)] border border-[var(--qv-border)] hover:border-[var(--qv-accent)]'
                    : 'bg-white text-[#243E32] border border-[#243E32]/15 hover:border-[#4164AD]'
              }`}
            >
              {mode === 'demo' ? (
                <>
                  <ImageIcon className="w-3 h-3" aria-hidden="true" />
                  <span>Back to Screenshot</span>
                </>
              ) : (
                <>
                  <Play className="w-3 h-3" aria-hidden="true" />
                  <span>Try Interactive Demo</span>
                </>
              )}
            </button>
          )}
        </div>
      </div>

      {/* Main Content Area */}
      <div className="relative flex-1 overflow-hidden">
        <AnimatePresence mode="wait">
          {mode === 'demo' && demoAvailable ? (
            <motion.div
              key="interactive-demo"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={IMAGE_CROSSFADE}
              className="w-full h-full"
            >
              {getInteractiveProjectPreview(project)}
            </motion.div>
          ) : showUnavailable ? (
            <motion.div
              key="preview-unavailable"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={IMAGE_CROSSFADE}
              onClick={() => onInspect?.(project)}
              className={`w-full h-full flex flex-col items-center justify-center p-6 text-center gap-2 ${
                onInspect ? 'cursor-pointer' : ''
              } ${
                darkTheme
                  ? 'bg-[#131A24] text-[var(--qv-text)]'
                  : 'bg-[#F4F6F9] text-[#243E32]'
              }`}
            >
              <div
                className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                  darkTheme ? 'bg-white/10 text-[var(--qv-muted)]' : 'bg-[#243E32]/8 text-[#466155]'
                }`}
              >
                <ImageOff className="w-5 h-5" aria-hidden="true" />
              </div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#D45A45]">
                Preview unavailable
              </p>
              <p className="font-display font-bold text-lg">{project?.title}</p>
              <p
                className={`text-xs max-w-xs ${
                  darkTheme ? 'text-[var(--qv-muted)]' : 'text-[#466155]'
                }`}
              >
                {demoAvailable
                  ? 'No screenshot uploaded yet. Try the interactive demo above or view source.'
                  : 'No genuine screenshot uploaded for this repository yet.'}
              </p>
            </motion.div>
          ) : (
            <motion.div
              key={readySrc || activeSrc}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={IMAGE_CROSSFADE}
              onClick={() => onInspect?.(project)}
              className={`w-full h-full ${isVisualization ? 'bg-[#0B1218]' : ''} ${onInspect ? 'cursor-pointer' : ''}`}
            >
              <img
                src={readySrc || activeSrc}
                alt={
                  isVisualization
                    ? `${project?.title || 'Project'} project visualization`
                    : `${project?.title || 'Project'} live application screenshot`
                }
                loading="lazy"
                width={1280}
                height={800}
                onError={() => setHasError(true)}
                className={`w-full h-full transition-transform duration-300 ease-out group-hover:scale-[1.03] ${
                  isVisualization ? 'object-contain' : 'object-cover object-top'
                }`}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
