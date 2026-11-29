import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { IMAGE_CROSSFADE } from '../../experience/motionTokens';

export default function ProjectImage({ src, alt, title, category }) {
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
    <div className="relative w-full aspect-[16/10] overflow-hidden bg-[#E8E2FA] border-b border-[#27271F]/8">
      {showFallback ? (
        <div className="w-full h-full flex flex-col items-start justify-between p-5 bg-[#253D80] text-[#FFFCF6]">
          <span className="text-xs font-mono uppercase tracking-wider text-[#9BC9E1]">
            {category || 'Project'}
          </span>
          <span className="font-display font-bold text-2xl leading-tight">
            {title || 'Untitled Project'}
          </span>
        </div>
      ) : (
        <>
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[#DDD4F5]"
          />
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
        </>
      )}
    </div>
  );
}
