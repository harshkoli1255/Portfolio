import React, { useState } from 'react';
import { Dumbbell, Flame, CheckCircle, Circle, Trophy } from 'lucide-react';

const INITIAL_EXERCISES = [
  { id: 1, name: 'Barbell Deadlift', sets: '3 sets × 5 reps @ 140kg', done: true },
  { id: 2, name: 'Weighted Pull-ups', sets: '4 sets × 8 reps @ +15kg', done: true },
  { id: 3, name: 'Overhead Press', sets: '3 sets × 8 reps @ 60kg', done: false },
];

export default function FitnessPreview() {
  const [exercises, setExercises] = useState(INITIAL_EXERCISES);

  const toggleExercise = (id) => {
    setExercises((prev) =>
      prev.map((ex) => (ex.id === id ? { ...ex, done: !ex.done } : ex))
    );
  };

  const completedCount = exercises.filter((ex) => ex.done).length;
  const pct = Math.round((completedCount / exercises.length) * 100);

  return (
    <div className="w-full h-full min-h-[220px] bg-[#171A21] text-[#F3F4F6] p-4 flex flex-col justify-between font-sans select-none border-b border-white/10">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
        <div className="flex items-center gap-2">
          <Dumbbell className="w-4 h-4 text-[#F97316]" />
          <span className="text-xs font-semibold text-white">FitFuel Strength Tracker</span>
        </div>
        <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-white/10 text-white/60">
          Daily Log
        </span>
      </div>

      {/* Progress & Checklist */}
      <div className="py-2 flex items-center justify-between gap-4">
        {/* Interactive Checklist */}
        <div className="flex-1 space-y-1.5">
          {exercises.map((ex) => (
            <button
              key={ex.id}
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                toggleExercise(ex.id);
              }}
              className="w-full text-left bg-white/5 hover:bg-white/10 p-2 rounded-xl flex items-center gap-2.5 transition-colors cursor-pointer text-xs"
            >
              {ex.done ? (
                <CheckCircle className="w-4 h-4 text-[#10B981] shrink-0" />
              ) : (
                <Circle className="w-4 h-4 text-white/40 shrink-0" />
              )}
              <div className="min-w-0">
                <span className={`block font-semibold truncate ${ex.done ? 'line-through text-white/50' : 'text-white'}`}>
                  {ex.name}
                </span>
                <span className="block text-[10px] text-white/50 truncate">{ex.sets}</span>
              </div>
            </button>
          ))}
        </div>

        {/* Circular Progress Meter */}
        <div className="flex flex-col items-center justify-center p-2 bg-white/5 rounded-2xl w-28 text-center shrink-0">
          <div className="relative w-16 h-16 flex items-center justify-center">
            <svg className="w-full h-full transform -rotate-90" viewBox="0 0 36 36">
              <path
                className="text-white/10"
                strokeWidth="3.5"
                stroke="currentColor"
                fill="none"
                d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
              />
              <path
                className="text-[#F97316] transition-all duration-300"
                strokeDasharray={`${pct}, 100`}
                strokeWidth="3.5"
                strokeLinecap="round"
                stroke="currentColor"
                fill="none"
                d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
              />
            </svg>
            <span className="absolute font-mono font-bold text-sm text-white">{pct}%</span>
          </div>
          <span className="text-[10px] text-white/60 mt-1">Daily Volume</span>
        </div>
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between text-[11px] text-white/60 pt-2 border-t border-white/10">
        <span className="flex items-center gap-1">
          <Flame className="w-3.5 h-3.5 text-[#F97316]" /> 640 kcal burned
        </span>
        <span className="font-medium text-[#10B981]">{completedCount} of {exercises.length} logged</span>
      </div>
    </div>
  );
}
