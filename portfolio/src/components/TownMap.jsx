import React, { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';
import { CHAPTERS } from '../experience/ChapterRegistry';
import { EASE_OUT } from '../experience/motionTokens';

const MAP_NODES = [
  { id: 'hero', x: 130, y: 150, color: '#D45A45', label: 'Overview' },
  { id: 'about', x: 52, y: 126, color: '#244C3C', label: "Builder's Home" },
  { id: 'projects', x: 132, y: 92, color: '#4164AD', label: 'Project Ave' },
  { id: 'skills', x: 208, y: 112, color: '#4164AD', label: 'Workshop' },
  { id: 'open-source', x: 135, y: 58, color: '#244C3C', label: 'Bridge' },
  { id: 'journey', x: 58, y: 46, color: '#B45309', label: 'Milestones' },
  { id: 'contact', x: 132, y: 24, color: '#D45A45', label: 'Sunset Sq' },
];

export default function TownMap({ open, activeChapter = 0, arrivedChapter = null, onClose }) {
  const activeId = CHAPTERS[activeChapter]?.id || 'hero';
  const arrivedId = arrivedChapter != null ? CHAPTERS[arrivedChapter]?.id : null;

  useEffect(() => {
    if (!open) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose?.();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.aside
          aria-label="Tiny Tech Town Map"
          initial={{ opacity: 0, y: -12, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -10, scale: 0.96 }}
          transition={{ duration: 0.2, ease: EASE_OUT }}
          className="hidden md:block fixed top-20 right-6 lg:right-10 z-40 w-72 rounded-3xl bg-[#FBF8EE]/95 backdrop-blur-md border border-[#243E32]/15 p-4 shadow-[0_20px_48px_rgba(36,62,50,0.14)]"
        >
          <div className="flex items-center justify-between mb-2">
            <div>
              <p className="font-display font-bold text-sm text-[#243E32]">Town Map</p>
              <p className="text-xs text-[#466155]">Click a district to travel</p>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close town map"
              className="w-8 h-8 rounded-full inline-flex items-center justify-center text-[#243E32]/70 hover:text-[#243E32] hover:bg-[#243E32]/8 town-focus cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <svg viewBox="0 0 260 175" className="w-full h-auto rounded-2xl bg-[#D6EBFA]/65 border border-[#243E32]/10">
            {/* Island meadow */}
            <ellipse cx="130" cy="92" rx="112" ry="74" fill="#9CCB81" stroke="#244C3C" strokeWidth="1.5" strokeOpacity="0.2" />
            {/* River */}
            <path
              d="M 22 68 Q 85 52, 135 60 T 242 54"
              fill="none"
              stroke="#7EC4EC"
              strokeWidth="10"
              strokeLinecap="round"
            />
            {/* Winding roads */}
            <path
              d="M 130 150 Q 85 138, 52 126 Q 92 106, 132 92 L 208 112 M 132 92 L 135 58 L 132 24 M 135 58 Q 92 52, 58 46"
              fill="none"
              stroke="#F6F1E2"
              strokeWidth="4.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            {MAP_NODES.map((node) => {
              const chapter = CHAPTERS.find((c) => c.id === node.id);
              const isArrived = node.id === arrivedId || (arrivedId == null && node.id === 'hero' && activeId === 'hero');
              const isTravelingTarget = node.id === activeId && !isArrived;
              return (
                <a
                  key={node.id}
                  href={`#${chapter?.anchor || node.id}`}
                  onClick={onClose}
                  aria-label={`Jump to ${chapter?.district || node.label}`}
                  className="cursor-pointer group"
                >
                  <circle
                    cx={node.x}
                    cy={node.y}
                    r={isArrived ? 9 : isTravelingTarget ? 8 : 6}
                    fill={isArrived ? node.color : isTravelingTarget ? '#FBE1A0' : '#FBF8EE'}
                    stroke={node.color}
                    strokeWidth="2.5"
                  />
                  <text
                    x={node.x}
                    y={node.y - 11}
                    textAnchor="middle"
                    fontSize="8.5"
                    fontWeight={isArrived || isTravelingTarget ? '700' : '600'}
                    fill="#243E32"
                  >
                    {node.label}
                  </text>
                </a>
              );
            })}
          </svg>
        </motion.aside>
      )}
    </AnimatePresence>
  );
}
