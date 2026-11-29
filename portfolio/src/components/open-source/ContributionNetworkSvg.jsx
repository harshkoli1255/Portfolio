import React from 'react';
import { motion } from 'framer-motion';
import { EASE_OUT } from '../../experience/motionTokens';

export default function ContributionNetworkSvg({ items = [] }) {
  if (!Array.isArray(items) || items.length === 0) return null;

  const nodes = items.slice(0, 4);

  return (
    <div
      aria-hidden="true"
      className="mb-8 rounded-3xl bg-[#FFFCF6]/70 border border-[#27271F]/10 p-5 sm:p-6 overflow-hidden"
    >
      <svg
        viewBox="0 0 640 110"
        className="w-full h-24 sm:h-28"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Central contributor hub */}
        <circle cx="80" cy="55" r="18" fill="#27271F" />
        <text
          x="80"
          y="59"
          textAnchor="middle"
          fill="#FFFCF6"
          fontSize="10"
          fontWeight="700"
          fontFamily="DM Sans, sans-serif"
        >
          HK
        </text>

        {nodes.map((item, idx) => {
          const targetX = 220 + idx * 125;
          const targetY = idx % 2 === 0 ? 32 : 78;
          const color =
            item.status === 'merged'
              ? '#253D80'
              : item.status === 'open'
                ? '#91C943'
                : '#595B52';

          return (
            <g key={item.id || idx}>
              <motion.path
                d={`M 98 55 C 145 55, ${targetX - 55} ${targetY}, ${targetX - 16} ${targetY}`}
                stroke={color}
                strokeWidth="2"
                strokeLinecap="round"
                initial={{ pathLength: 0, opacity: 0.3 }}
                whileInView={{ pathLength: 1, opacity: 0.9 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.55, delay: idx * 0.08, ease: EASE_OUT }}
              />
              <circle cx={targetX} cy={targetY} r="14" fill={color} />
              <text
                x={targetX}
                y={targetY + 3.5}
                textAnchor="middle"
                fill={item.status === 'open' ? '#27271F' : '#FFFCF6'}
                fontSize="8.5"
                fontWeight="700"
                fontFamily="IBM Plex Mono, monospace"
              >
                {item.prNumber ? `#${String(item.prNumber).slice(-4)}` : 'PR'}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}
