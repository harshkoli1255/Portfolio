import React from 'react';
import { motion } from 'framer-motion';
import { EASE_OUT } from '../../experience/motionTokens';

export default function ChapterReveal({ children, delay = 0, className = '' }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.05 }}
      transition={{ duration: 0.28, delay, ease: EASE_OUT }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
