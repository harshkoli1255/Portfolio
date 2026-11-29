import React from 'react';
import { motion } from 'framer-motion';

export function MovingCloud({ className = '', duration = 28, delay = 0, scale = 1, night = false }) {
  return (
    <motion.svg
      viewBox="0 0 140 56"
      className={`pointer-events-none ${className}`}
      style={{ transform: `scale(${scale})` }}
      animate={{ x: [0, 26, 0] }}
      transition={{ duration, delay, repeat: Infinity, ease: 'easeInOut' }}
      aria-hidden="true"
    >
      <g fill={night ? '#34465C' : '#FFFDF6'} fillOpacity={night ? '0.65' : '0.88'}>
        <ellipse cx="52" cy="34" rx="34" ry="15" />
        <ellipse cx="78" cy="24" rx="26" ry="15" />
        <ellipse cx="102" cy="35" rx="24" ry="13" />
      </g>
    </motion.svg>
  );
}

export function MiniatureHouse({
  roofColor = '#D45A45',
  wallColor = '#FFFDF6',
  doorColor = '#244C3C',
  windowGlow = false,
  className = '',
}) {
  return (
    <svg viewBox="0 0 110 96" className={className} aria-hidden="true">
      <rect x="14" y="40" width="82" height="50" rx="4" fill={wallColor} stroke="#244C3C" strokeOpacity="0.15" strokeWidth="2" />
      <polygon points="4,42 55,8 106,42" fill={roofColor} />
      <rect x="46" y="58" width="18" height="32" rx="2" fill={doorColor} />
      <rect
        x="24"
        y="52"
        width="14"
        height="14"
        rx="2"
        fill={windowGlow ? '#FBE1A0' : '#DCE8F4'}
      />
      <rect
        x="72"
        y="52"
        width="14"
        height="14"
        rx="2"
        fill={windowGlow ? '#FBE1A0' : '#DCE8F4'}
      />
    </svg>
  );
}

export function StylizedTree({ variant = 'round', className = '' }) {
  return (
    <svg viewBox="0 0 56 84" className={className} aria-hidden="true">
      <rect x="24" y="48" width="8" height="32" rx="3" fill="#9E6E46" />
      {variant === 'pine' ? (
        <>
          <polygon points="28,8 8,42 48,42" fill="#244C3C" />
          <polygon points="28,22 10,54 46,54" fill="#3B6E52" />
        </>
      ) : (
        <>
          <circle cx="28" cy="34" r="20" fill="#244C3C" />
          <circle cx="20" cy="38" r="12" fill="#9CCB81" fillOpacity="0.45" />
        </>
      )}
    </svg>
  );
}

export function StreetLamp({ lit = false, className = '' }) {
  return (
    <svg viewBox="0 0 44 108" className={className} aria-hidden="true">
      {lit && <circle cx="22" cy="24" r="20" fill="#FBE1A0" fillOpacity="0.55" />}
      <rect x="19" y="28" width="6" height="76" rx="3" fill="#243E32" />
      <rect x="13" y="98" width="18" height="6" rx="3" fill="#243E32" />
      <polygon points="12,26 32,26 28,14 16,14" fill="#243E32" />
      <circle cx="22" cy="24" r="5.5" fill={lit ? '#FBE1A0' : '#DCE8F4'} />
    </svg>
  );
}
