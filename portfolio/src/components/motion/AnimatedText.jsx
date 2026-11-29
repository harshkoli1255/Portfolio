import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { EASE_OUT } from '../../experience/motionTokens';

/**
 * AnimatedText reveals headings word-by-word using masked line clips
 * while preserving crisp high-contrast visibility and reduced-motion support.
 */
export default function AnimatedText({
  text,
  as: Tag = 'h2',
  className = '',
  id,
  delay = 0,
}) {
  const shouldReduce = useReducedMotion();
  const words = String(text || '').split(' ');

  if (shouldReduce) {
    return (
      <Tag id={id} className={className}>
        {text}
      </Tag>
    );
  }

  return (
    <Tag id={id} className={className} aria-label={text}>
      {words.map((word, idx) => (
        <span key={`${word}-${idx}`} className="inline-block overflow-hidden align-bottom mr-[0.26em] last:mr-0">
          <motion.span
            className="inline-block"
            initial={{ y: '100%', opacity: 0 }}
            whileInView={{ y: '0%', opacity: 1 }}
            viewport={{ once: true, amount: 0.05 }}
            transition={{
              duration: 0.28,
              delay: delay + idx * 0.035,
              ease: EASE_OUT,
            }}
          >
            {word}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}
