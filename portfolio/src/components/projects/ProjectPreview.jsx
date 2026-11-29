import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { IMAGE_CROSSFADE } from '../../experience/motionTokens';

/**
 * Renders real GitHub project cover_image with pre-decode opacity/scale crossfade,
 * reserved 16:10 aspect ratio, and a clean typographic fallback if an image fails.
 */
export default function ProjectPreview({ src, alt, title, category }) {
  const [readySrc, setReadySrc] = useState(null);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    if (!src) {
      setHasError(true);
      setReadySrc(null);
      return;
    }

    let cancelled = false;
    setHasError(false);

    const img = new Image();
    img.src = src;
    const finish = () => {
      if (!cancelled) setReadySrc(src);
    };

    if (typeof img.decode === 'function') {
      img
        .decode()
        .then(finish)
        .catch(() => {
          if (!cancelled) setHasError(true);
        });
    } else {
      img.onload = finish;
      img.onerror = () => {
        if (!cancelled) setHasError(true);
      };
    }

    return () => {
      cancelled = true;
    };
  }, [src]);

  const showFallback = !src || hasError;

  return (
    <div className="relative w-full aspect-[16/10] overflow-hidden bg-[#1B243B] border-b border-white/10">
      {showFallback ? (
        <div className="w-full h-full flex flex-col items-start justify-between p-5 bg-gradient-to-br from-[#253D80] to-[#141B2E] text-[#F8FAFC]">
          <span className="text-xs font-mono uppercase tracking-wider text-[#38BDF8]">
            {category || 'Project'}
          </span>
          <span className="font-display font-bold text-2xl leading-tight">
            {title || 'Untitled Project'}
          </span>
        </div>
      ) : (
        <>
          <div aria-hidden="true" className="absolute inset-0 bg-[#1B243B]" />
          <AnimatePresence mode="sync">
            {readySrc && (
              <motion.img
                key={readySrc}
                src={readySrc}
                alt={alt || `${title} preview`}
                initial={{ opacity: 0, scale: 0.985 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={IMAGE_CROSSFADE}
                className="relative z-10 w-full h-full object-cover"
              />
            )}
          </AnimatePresence>
          {/* Subtle dark vignette blending bright photos into the #161B2E card */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-20"
            style={{
              background:
                'linear-gradient(180deg, rgba(22,27,46,0.08) 0%, rgba(22,27,46,0.22) 55%, rgba(22,27,46,0.86) 100%)',
            }}
          />
        </>
      )}
    </div>
  );
}
