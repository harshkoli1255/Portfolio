import React, { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { EASE_OUT } from '../../experience/motionTokens';

export default function ScrollIndicator({ targetHref = '#about' }) {
  const [scrolledPastHero, setScrolledPastHero] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const onScroll = () => {
      const next = window.scrollY > 48;
      setScrolledPastHero((prev) => (prev === next ? prev : next));
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleClick = (e) => {
    const id = targetHref.replace(/^#/, '');
    const target = document.getElementById(id);
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: shouldReduceMotion ? 'auto' : 'smooth', block: 'start' });
    }
  };

  return (
    <motion.a
      href={targetHref}
      onClick={handleClick}
      aria-label="Scroll to explore Tiny Tech Town"
      initial={{ opacity: 0, y: 6 }}
      animate={{
        opacity: scrolledPastHero ? 0 : 1,
        y: scrolledPastHero ? 6 : 0,
      }}
      transition={{ duration: 0.24, ease: EASE_OUT }}
      style={{ pointerEvents: scrolledPastHero ? 'none' : 'auto' }}
      className="absolute bottom-[max(1.5rem,env(safe-area-inset-bottom))] sm:bottom-8 left-1/2 -translate-x-1/2 z-20 inline-flex flex-col items-center gap-1 text-[#243E32] hover:text-[#D45A45] transition-colors duration-150 town-focus rounded-full px-3 py-1.5 min-h-[44px] justify-center"
    >
      <span className="text-xs font-semibold tracking-wide text-[#243E32] whitespace-nowrap">
        Scroll to explore
      </span>
      <motion.span
        aria-hidden="true"
        animate={shouldReduceMotion ? undefined : { y: [0, 5, 0] }}
        transition={
          shouldReduceMotion
            ? undefined
            : { duration: 1.75, repeat: Infinity, ease: 'easeInOut' }
        }
        className="inline-flex items-center justify-center"
      >
        <svg
          width="18"
          height="18"
          viewBox="0 0 20 20"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M10 3.5V15.5M10 15.5L5.5 11M10 15.5L14.5 11"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </motion.span>
    </motion.a>
  );
}
