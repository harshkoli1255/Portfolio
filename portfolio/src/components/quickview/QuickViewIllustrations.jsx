import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Lightbulb, Terminal } from 'lucide-react';
import { EASE_OUT } from '../../experience/motionTokens';

export function TinyTownIllustration() {
  const [lampOn, setLampOn] = useState(true);
  const [screenActive, setScreenActive] = useState(false);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const handlePointerMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 6;
    const ny = ((e.clientY - rect.top) / rect.height - 0.5) * -6;
    setTilt({ x: nx, y: ny });
  };

  return (
    <motion.div
      onPointerMove={handlePointerMove}
      onPointerLeave={() => {
        setTilt({ x: 0, y: 0 });
        setScreenActive(false);
      }}
      onPointerEnter={() => setScreenActive(true)}
      animate={{ rotateY: tilt.x, rotateX: tilt.y }}
      transition={{ type: 'spring', stiffness: 180, damping: 22 }}
      style={{ transformPerspective: 900 }}
      className="relative rounded-3xl bg-[var(--qv-pastel-blue,#DCE8F4)] border border-[var(--qv-border,#DCE1D5)] p-5 sm:p-6 overflow-hidden"
    >
      <div className="flex items-center justify-between gap-2 mb-3">
        <span className="inline-flex items-center gap-1.5 text-xs font-mono font-medium text-[#244C3C]">
          <Terminal className="w-3.5 h-3.5 text-[#D45A45]" aria-hidden="true" />
          <span>workstation.tsx</span>
        </span>
        <button
          type="button"
          onClick={() => setLampOn((v) => !v)}
          aria-pressed={lampOn}
          aria-label={lampOn ? 'Turn desk lamp off' : 'Turn desk lamp on'}
          className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold border transition-colors cursor-pointer town-focus ${
            lampOn
              ? 'bg-[#FBE1A0] text-[#244C3C] border-[#D45A45]/25'
              : 'bg-[#FFFDF6] text-[#52675B] border-[#DCE1D5]'
          }`}
        >
          <Lightbulb className="w-3.5 h-3.5" aria-hidden="true" />
          <span>{lampOn ? 'Lamp On' : 'Lamp Off'}</span>
        </button>
      </div>

      <svg
        viewBox="0 0 460 290"
        className="w-full h-auto"
        role="img"
        aria-label="Interactive miniature developer workstation with monitor, desk lamp, plant, and books"
      >
        <defs>
          <radialGradient id="lampGlow" cx="50%" cy="35%" r="60%">
            <stop offset="0%" stopColor="#FBE1A0" stopOpacity={lampOn ? '0.65' : '0'} />
            <stop offset="100%" stopColor="#FBE1A0" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Warm lamp light cone */}
        <circle cx="110" cy="145" r="135" fill="url(#lampGlow)" />

        {/* Window overlooking Tiny Tech Town */}
        <rect x="275" y="18" width="150" height="104" rx="10" fill="#FFFDF6" stroke="#244C3C" strokeOpacity="0.16" strokeWidth="2" />
        <rect x="283" y="26" width="134" height="88" rx="6" fill={lampOn ? '#D6EBFA' : '#244C3C'} />
        <path d="M283 88 Q330 74 417 86 L417 114 L283 114 Z" fill="#9CCB81" />
        <g transform="translate(314, 58)">
          <rect x="4" y="16" width="30" height="22" rx="2" fill="#FFFDF6" />
          <polygon points="0,17 19,2 38,17" fill="#D45A45" />
          <rect x="15" y="25" width="8" height="13" fill="#244C3C" />
        </g>

        {/* Wooden desk surface */}
        <rect x="22" y="218" width="416" height="16" rx="6" fill="#D3B184" />
        <rect x="48" y="234" width="14" height="44" rx="3" fill="#9E6E46" />
        <rect x="398" y="234" width="14" height="44" rx="3" fill="#9E6E46" />

        {/* Desk Lamp */}
        <g>
          <rect x="64" y="208" width="42" height="10" rx="4" fill="#244C3C" />
          <path d="M85 208 L85 130 L114 114" fill="none" stroke="#244C3C" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
          <polygon points="98,118 134,104 140,126 106,134" fill="#D45A45" />
          {lampOn && <circle cx="122" cy="128" r="7" fill="#FBE1A0" />}
        </g>

        {/* Developer Monitor */}
        <g>
          <rect x="218" y="196" width="24" height="22" rx="2" fill="#243E32" />
          <rect x="196" y="212" width="68" height="6" rx="3" fill="#243E32" />
          <rect
            x="136"
            y="78"
            width="188"
            height="120"
            rx="10"
            fill="#1D352B"
            stroke={screenActive ? '#D45A45' : '#244C3C'}
            strokeWidth="3"
          />
          <rect x="145" y="87" width="170" height="102" rx="6" fill="#13251E" />

          {/* Animated code lines inside monitor */}
          <circle cx="157" cy="98" r="3" fill="#D45A45" />
          <circle cx="167" cy="98" r="3" fill="#FBE1A0" />
          <circle cx="177" cy="98" r="3" fill="#9CCB81" />
          <rect x="156" y="112" width="74" height="6" rx="3" fill="#9CCB81" fillOpacity="0.9" />
          <rect x="166" y="126" width="112" height="5" rx="2.5" fill="#DCE8F4" fillOpacity="0.7" />
          <rect x="166" y="138" width="90" height="5" rx="2.5" fill="#FBE1A0" fillOpacity="0.75" />
          <rect x="166" y="150" width="128" height="5" rx="2.5" fill="#DCE8F4" fillOpacity="0.55" />
          <rect x="156" y="166" width="54" height="6" rx="3" fill="#D45A45" fillOpacity="0.9" />
        </g>

        {/* Mechanical Keyboard */}
        <rect x="172" y="206" width="116" height="12" rx="4" fill="#FFFDF6" stroke="#244C3C" strokeOpacity="0.2" strokeWidth="1.5" />

        {/* Potted Plant */}
        <g transform="translate(346, 166)">
          <polygon points="8,24 38,24 34,52 12,52" fill="#D45A45" />
          <circle cx="23" cy="18" r="13" fill="#244C3C" />
          <circle cx="14" cy="22" r="9" fill="#9CCB81" />
          <circle cx="32" cy="22" r="9" fill="#244C3C" />
        </g>

        {/* Stacked Books */}
        <g transform="translate(384, 184)">
          <rect x="0" y="22" width="38" height="12" rx="2" fill="#4164AD" />
          <rect x="3" y="10" width="34" height="12" rx="2" fill="#FBE1A0" />
          <rect x="6" y="0" width="30" height="10" rx="2" fill="#244C3C" />
        </g>
      </svg>
    </motion.div>
  );
}

export function ProjectSvgPlaceholder({ title }) {
  return (
    <div className="w-full h-full bg-[#DCE8F4]/70 flex flex-col items-center justify-center p-6 gap-3">
      <svg viewBox="0 0 112 72" className="w-24 h-16 text-[#244C3C]" aria-hidden="true">
        <rect x="6" y="6" width="100" height="60" rx="8" fill="#FFFDF6" stroke="#DCE1D5" strokeWidth="2" />
        <circle cx="18" cy="17" r="3" fill="#D45A45" />
        <circle cx="28" cy="17" r="3" fill="#FBE1A0" />
        <circle cx="38" cy="17" r="3" fill="#9CCB81" />
        <rect x="16" y="28" width="44" height="8" rx="4" fill="#4164AD" fillOpacity="0.28" />
        <rect x="16" y="42" width="76" height="5" rx="2.5" fill="#244C3C" fillOpacity="0.18" />
        <rect x="16" y="51" width="54" height="5" rx="2.5" fill="#244C3C" fillOpacity="0.14" />
      </svg>
      <span className="font-display font-bold text-sm text-[#244C3C] text-center">
        {title}
      </span>
    </div>
  );
}

export function JournalBookIllustration() {
  return (
    <svg viewBox="0 0 120 88" className="w-24 h-18 shrink-0" aria-hidden="true">
      <rect x="10" y="14" width="46" height="60" rx="5" fill="#FFFDF6" stroke="#DCE1D5" strokeWidth="2.5" />
      <rect x="64" y="14" width="46" height="60" rx="5" fill="#FFFDF6" stroke="#DCE1D5" strokeWidth="2.5" />
      <rect x="56" y="18" width="8" height="52" rx="2" fill="#D3B184" />
      <line x1="18" y1="30" x2="46" y2="30" stroke="#D45A45" strokeWidth="3" strokeLinecap="round" />
      <line x1="18" y1="41" x2="42" y2="41" stroke="#52675B" strokeOpacity="0.35" strokeWidth="2.5" strokeLinecap="round" />
      <line x1="18" y1="50" x2="38" y2="50" stroke="#52675B" strokeOpacity="0.35" strokeWidth="2.5" strokeLinecap="round" />
      <line x1="72" y1="30" x2="100" y2="30" stroke="#4164AD" strokeWidth="3" strokeLinecap="round" />
      <line x1="72" y1="41" x2="96" y2="41" stroke="#52675B" strokeOpacity="0.35" strokeWidth="2.5" strokeLinecap="round" />
      <line x1="72" y1="50" x2="92" y2="50" stroke="#52675B" strokeOpacity="0.35" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  );
}

export function LetterEnvelopeIllustration({ sent = false }) {
  return (
    <motion.svg
      viewBox="0 0 120 80"
      className="w-24 h-16"
      aria-hidden="true"
      animate={sent ? { y: [-2, -8, -2], scale: [1, 1.04, 1] } : { y: 0, scale: 1 }}
      transition={{ duration: 0.45, ease: EASE_OUT }}
    >
      <rect x="8" y="14" width="104" height="56" rx="8" fill="#FFFDF6" stroke="#DCE1D5" strokeWidth="2.5" />
      <path d="M10 18 L60 48 L110 18" fill="none" stroke="#D45A45" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="92" cy="52" r="7" fill={sent ? '#9CCB81' : '#FBE1A0'} />
    </motion.svg>
  );
}
