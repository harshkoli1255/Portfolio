import React, { useState } from 'react';
import { HelpCircle, CheckCircle2, XCircle } from 'lucide-react';

const OPTIONS = ['O(1)', 'O(log n)', 'O(n)'];

export default function QuizAppPreview() {
  const [picked, setPicked] = useState(null);

  return (
    <div className="w-full h-full min-h-[220px] bg-[#161B2E] text-white p-4 flex flex-col justify-between font-sans select-none border-b border-white/10">
      <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
        <div className="flex items-center gap-2">
          <HelpCircle className="w-4 h-4 text-[#FBBF24]" />
          <span className="text-xs font-semibold">Quiz-APP Interactive</span>
        </div>
        <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-white/10 text-white/60">
          Sample Question
        </span>
      </div>

      <div className="py-2 space-y-2">
        <p className="text-xs font-medium text-white/90">
          Average lookup complexity in a hash table?
        </p>
        <div className="grid grid-cols-3 gap-1.5">
          {OPTIONS.map((opt) => {
            const isCorrect = opt === 'O(1)';
            const isSelected = picked === opt;
            return (
              <button
                key={opt}
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setPicked(opt);
                }}
                className={`px-2 py-1.5 rounded-lg text-xs font-mono transition-all cursor-pointer flex items-center justify-center gap-1 ${
                  isSelected
                    ? isCorrect
                      ? 'bg-[#10B981] text-[#052E16] font-bold'
                      : 'bg-[#EF4444] text-white font-bold'
                    : 'bg-white/5 text-white/80 hover:bg-white/15'
                }`}
              >
                <span>{opt}</span>
                {isSelected && (isCorrect ? <CheckCircle2 className="w-3 h-3" /> : <XCircle className="w-3 h-3" />)}
              </button>
            );
          })}
        </div>
      </div>

      <div className="flex items-center justify-between text-[11px] text-white/60 pt-2 border-t border-white/10">
        <span>Express.js · EJS · JavaScript</span>
        <span className="font-mono text-[#FBBF24]">
          {picked === 'O(1)' ? 'Score: +10 pts' : picked ? 'Try again!' : 'Select an answer'}
        </span>
      </div>
    </div>
  );
}
