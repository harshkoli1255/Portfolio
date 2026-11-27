import React, { useState, useEffect } from 'react';

const HOTBAR_ITEMS = [
  { id: 'hero', key: '1', name: 'Overworld (Home)', icon: '🌲', target: '#hero' },
  { id: 'about', key: '2', name: 'Lore (About)', icon: '📜', target: '#about' },
  { id: 'projects', key: '3', name: 'Crafted Works (Projects)', icon: '🛠️', target: '#projects' },
  { id: 'opensource', key: '4', name: 'CNCF Open Source (Diamond)', icon: '💎', target: '#opensource' },
  { id: 'skills', key: '5', name: 'Brewing Stand (Skills)', icon: '🧪', target: '#skills' },
  { id: 'experience', key: '6', name: 'Compass (Experience)', icon: '🧭', target: '#experience' },
  { id: 'achievements', key: '7', name: 'Advancements (Honors)', icon: '🏆', target: '#achievements' },
  { id: 'contact', key: '8', name: 'Redstone Mail (Contact)', icon: '✉️', target: '#contact' },
  { id: 'resume', key: '9', name: 'Enchanted Book (Resume)', icon: '📖', target: '#contact' },
];

export default function MinecraftHotbar({ activeChapter = 0, onSelectChapter }) {
  const [selectedSlot, setSelectedSlot] = useState(activeChapter);
  const [hoveredItem, setHoveredItem] = useState(null);

  useEffect(() => {
    setSelectedSlot(activeChapter);
  }, [activeChapter]);

  // Keyboard shortcut listener (keys 1 - 9)
  useEffect(() => {
    const handleKeyDown = (e) => {
      // Don't trigger if user is typing in an input or textarea
      if (['INPUT', 'TEXTAREA'].includes(document.activeElement?.tagName)) return;

      const num = parseInt(e.key, 10);
      if (num >= 1 && num <= 9) {
        const item = HOTBAR_ITEMS[num - 1];
        if (item) {
          setSelectedSlot(num - 1);
          if (onSelectChapter) onSelectChapter(num - 1);
          const el = document.querySelector(item.target);
          if (el) {
            el.scrollIntoView({ behavior: 'smooth' });
          }
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onSelectChapter]);

  const handleSlotClick = (index, item) => {
    setSelectedSlot(index);
    if (onSelectChapter) onSelectChapter(index);
    const el = document.querySelector(item.target);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const activeItem = hoveredItem || HOTBAR_ITEMS[selectedSlot] || HOTBAR_ITEMS[0];

  return (
    <nav 
      aria-label="Minecraft Hotbar"
      className="fixed bottom-4 left-1/2 -translate-x-1/2 z-50 flex flex-col items-center pointer-events-auto select-none"
    >
      
      {/* Tooltip hovering above the hotbar showing current selected item */}
      <div className="mb-2 transition-all duration-150">
        <div className="mc-tooltip flex items-center gap-2">
          <span className="text-base">{activeItem.icon}</span>
          <span className="text-xs font-bold font-pixel tracking-wider text-white">
            {activeItem.name}
          </span>
          <span className="text-[10px] font-mono text-[#FBBF24] bg-[#291F05] px-1 border border-[#FBBF24]/30">
            [{activeItem.key}]
          </span>
        </div>
      </div>

      {/* 9-Slot Hotbar Container */}
      <div className="bg-[#1C1E2A]/90 backdrop-blur-md p-1.5 border-2 border-black shadow-[0_8px_32px_rgba(0,0,0,0.8)] flex items-center gap-1 sm:gap-1.5">
        {HOTBAR_ITEMS.map((item, idx) => {
          const isSelected = selectedSlot === idx;

          return (
            <button
              key={item.id}
              type="button"
              onClick={() => handleSlotClick(idx, item)}
              onMouseEnter={() => setHoveredItem(item)}
              onMouseLeave={() => setHoveredItem(null)}
              className={`mc-slot ${isSelected ? 'mc-slot-active' : ''} cursor-pointer group`}
              title={`${item.name} (Press ${item.key})`}
            >
              {/* Item Icon */}
              <span className="text-sm sm:text-xl group-hover:scale-115 transition-transform">
                {item.icon}
              </span>

              {/* Slot Number Badge */}
              <span className="absolute bottom-0 right-0.5 sm:bottom-0.5 sm:right-1 text-[8px] sm:text-[9px] font-pixel text-zinc-400 font-bold">
                {item.key}
              </span>
            </button>
          );
        })}
      </div>

    </nav>
  );
}
