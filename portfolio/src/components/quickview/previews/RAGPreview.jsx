import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Database, Search, BookOpen, ChevronRight } from 'lucide-react';

const QUERIES = [
  {
    id: 'virtue',
    question: 'What is virtue according to Aristotle?',
    chunk: 'Nicomachean Ethics Bk II: Virtue is a disposition to behave in the right manner as a mean between extremes.',
    score: '0.942 similarity',
    synthesis: 'Aristotle defines moral virtue as the "Golden Mean"—the rational middle state between excess and deficiency.',
    source: 'Aristotle, 350 BCE',
  },
  {
    id: 'adversity',
    question: 'How did Marcus Aurelius handle adversity?',
    chunk: 'Meditations Bk IV: The impediment to action advances action. What stands in the way becomes the way.',
    score: '0.968 similarity',
    synthesis: 'Aurelius advocates viewing obstacles as material for practicing wisdom, patience, and character.',
    source: 'Meditations, 180 CE',
  },
  {
    id: 'cave',
    question: 'What is the Allegory of the Cave?',
    chunk: 'Republic Bk VII: The shadows on the cave wall represent the illusory world perceived through mere sensory experience.',
    score: '0.951 similarity',
    synthesis: 'Plato contrasts sensory appearance with true intelligible reality accessible only through philosophical ascent.',
    source: 'Plato, 375 BCE',
  },
];

export default function RAGPreview() {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const item = QUERIES[selectedIdx];

  return (
    <div className="w-full h-full min-h-[220px] bg-[#1E1B2E] text-[#F3F4F6] p-4 flex flex-col justify-between font-sans select-none border-b border-white/10">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
        <div className="flex items-center gap-2">
          <Database className="w-4 h-4 text-[#A78BFA]" />
          <span className="text-xs font-semibold text-white">Vector RAG Pipeline</span>
        </div>
        <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-white/10 text-white/60">
          Interactive Simulation
        </span>
      </div>

      {/* Query Selector Tabs */}
      <div className="flex gap-1.5 overflow-x-auto py-2 scrollbar-none">
        {QUERIES.map((q, idx) => (
          <button
            key={q.id}
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setSelectedIdx(idx);
            }}
            className={`px-2.5 py-1 rounded-full text-[11px] whitespace-nowrap transition-all cursor-pointer ${
              selectedIdx === idx
                ? 'bg-[#8B5CF6] text-white font-semibold shadow-xs'
                : 'bg-white/5 text-white/70 hover:bg-white/10 hover:text-white'
            }`}
          >
            {q.id.toUpperCase()}
          </button>
        ))}
      </div>

      {/* Pipeline Stage Visualization */}
      <AnimatePresence mode="wait">
        <motion.div
          key={item.id}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.2 }}
          className="space-y-2 py-1"
        >
          {/* Retrieved Chunk */}
          <div className="rounded-xl bg-white/5 border border-white/10 p-2.5 space-y-1">
            <div className="flex items-center justify-between text-[10px]">
              <span className="flex items-center gap-1 font-semibold text-[#A78BFA]">
                <Search className="w-3 h-3" /> Vector Match ({item.source})
              </span>
              <span className="font-mono text-[#34D399] font-medium">{item.score}</span>
            </div>
            <p className="text-[11px] text-white/80 italic leading-snug">
              &ldquo;{item.chunk}&rdquo;
            </p>
          </div>

          {/* Synthesized Output */}
          <div className="rounded-xl bg-[#8B5CF6]/15 border border-[#8B5CF6]/30 p-2.5 space-y-1">
            <div className="flex items-center gap-1 text-[10px] font-semibold text-[#C4B5FD]">
              <BookOpen className="w-3 h-3" aria-hidden="true" /> Synthesized Answer
            </div>
            <p className="text-xs text-white leading-relaxed font-medium">
              {item.synthesis}
            </p>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
