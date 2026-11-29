import React, { useState } from 'react';
import { Scan, Utensils, Zap, Flame, Check } from 'lucide-react';

const FOOD_ITEMS = [
  { id: 'salmon', name: 'Wild Salmon', cal: '240 kcal', protein: '34g', fat: '11g', carbs: '0g', x: '18%', y: '30%', color: '#FB923C' },
  { id: 'broccoli', name: 'Steamed Broccoli', cal: '55 kcal', protein: '4g', fat: '0.6g', carbs: '11g', x: '58%', y: '22%', color: '#4ADE80' },
  { id: 'rice', name: 'Brown Rice Quinoa', cal: '185 kcal', protein: '5g', fat: '1.8g', carbs: '38g', x: '45%', y: '60%', color: '#FBBF24' },
];

export default function SmartplatePreview() {
  const [selectedId, setSelectedId] = useState('salmon');
  const activeItem = FOOD_ITEMS.find((f) => f.id === selectedId) || FOOD_ITEMS[0];

  return (
    <div className="w-full h-full min-h-[220px] bg-[#1A181B] text-[#FDF2F8] p-4 flex flex-col justify-between font-sans select-none border-b border-white/10">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
        <div className="flex items-center gap-2">
          <Scan className="w-4 h-4 text-[#F43F5E]" />
          <span className="text-xs font-semibold text-white">Smartplate Vision AI</span>
        </div>
        <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-white/10 text-white/60">
          Neural Food Scanner
        </span>
      </div>

      {/* Plate Scanner View & Item Buttons */}
      <div className="py-2 flex items-center justify-between gap-4">
        {/* Interactive Food Buttons */}
        <div className="flex flex-col gap-1.5">
          {FOOD_ITEMS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setSelectedId(item.id);
              }}
              className={`px-3 py-1.5 rounded-xl text-left text-xs transition-all flex items-center justify-between gap-2 cursor-pointer ${
                selectedId === item.id
                  ? 'bg-[#F43F5E] text-white font-semibold shadow-xs'
                  : 'bg-white/5 text-white/70 hover:bg-white/10'
              }`}
            >
              <span>{item.name}</span>
              <span className="text-[10px] font-mono opacity-80">{item.cal}</span>
            </button>
          ))}
        </div>

        {/* Nutritional Breakdown Card */}
        <div className="flex-1 bg-white/5 rounded-2xl p-3 border border-white/10 space-y-2 text-xs">
          <div className="flex items-center justify-between">
            <span className="font-semibold text-white">{activeItem.name}</span>
            <span className="font-mono text-[#F43F5E] font-bold">{activeItem.cal}</span>
          </div>

          <div className="grid grid-cols-3 gap-1.5 pt-1 text-center text-[10px]">
            <div className="bg-white/5 rounded-lg py-1 px-1">
              <span className="text-white/50 block">Protein</span>
              <span className="font-bold text-[#38BDF8]">{activeItem.protein}</span>
            </div>
            <div className="bg-white/5 rounded-lg py-1 px-1">
              <span className="text-white/50 block">Carbs</span>
              <span className="font-bold text-[#FBBF24]">{activeItem.carbs}</span>
            </div>
            <div className="bg-white/5 rounded-lg py-1 px-1">
              <span className="text-white/50 block">Fats</span>
              <span className="font-bold text-[#F43F5E]">{activeItem.fat}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Summary Footer */}
      <div className="flex items-center justify-between text-[11px] text-white/60 pt-2 border-t border-white/10">
        <span>Target meal: 480 / 650 kcal</span>
        <span className="font-mono text-[#4ADE80]">Scan confidence: 99.2%</span>
      </div>
    </div>
  );
}
