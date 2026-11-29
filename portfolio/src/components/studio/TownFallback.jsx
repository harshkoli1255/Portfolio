import React from 'react';

export default function TownFallback() {
  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 z-0 pointer-events-none overflow-hidden bg-gradient-to-b from-[#D6EBFA] via-[#F6F1E2] to-[#F2B8A6]/40"
    >
      <svg
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMax slice"
        className="w-full h-full opacity-90"
      >
        {/* Distant hills */}
        <path
          d="M0 720 Q360 610 720 690 T1440 650 L1440 900 L0 900 Z"
          fill="#9CCB81"
          fillOpacity="0.45"
        />
        {/* Island meadow */}
        <ellipse cx="720" cy="760" rx="540" ry="120" fill="#9CCB81" />
        {/* Winding path */}
        <path
          d="M360 775 Q580 710 740 740 T1080 760"
          fill="none"
          stroke="#F6F1E2"
          strokeWidth="24"
          strokeLinecap="round"
        />
        {/* Cozy stylized cottages */}
        <g transform="translate(460, 620)">
          <rect x="0" y="34" width="68" height="48" rx="6" fill="#F6F1E2" />
          <polygon points="-8,36 34,0 76,36" fill="#D45A45" />
          <rect x="26" y="54" width="16" height="28" rx="3" fill="#244C3C" />
        </g>
        <g transform="translate(680, 595)">
          <rect x="0" y="42" width="84" height="62" rx="6" fill="#FBF8EE" />
          <polygon points="-8,44 42,4 92,44" fill="#4164AD" />
          <rect x="16" y="60" width="18" height="18" rx="3" fill="#FBE1A0" />
          <rect x="50" y="60" width="18" height="18" rx="3" fill="#FBE1A0" />
        </g>
        <g transform="translate(880, 632)">
          <rect x="0" y="32" width="64" height="46" rx="6" fill="#F6F1E2" />
          <polygon points="-6,34 32,2 70,34" fill="#244C3C" />
        </g>
        {/* Soft clouds */}
        <g fill="#FFFFFF" fillOpacity="0.75">
          <ellipse cx="260" cy="190" rx="65" ry="22" />
          <ellipse cx="295" cy="180" rx="42" ry="20" />
          <ellipse cx="1160" cy="230" rx="74" ry="24" />
          <ellipse cx="1120" cy="220" rx="44" ry="20" />
        </g>
      </svg>
    </div>
  );
}
