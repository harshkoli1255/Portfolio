import React from 'react';
import { CHAPTERS } from '../experience/ChapterRegistry';

export default function ScrollChapterNav({ activeChapter = 0 }) {
  return (
    <aside
      aria-label="Chapter progress"
      className="hidden xl:flex fixed right-6 top-1/2 -translate-y-1/2 z-30 flex-col items-center gap-3 py-3 px-2 rounded-full bg-[#131A2D]/80 backdrop-blur-sm border border-white/12"
    >
      {CHAPTERS.map((chapter, idx) => {
        const isActive = idx === activeChapter;
        return (
          <a
            key={chapter.id}
            href={`#${chapter.anchor}`}
            title={chapter.label}
            aria-label={`Jump to ${chapter.label}`}
            className="p-1 studio-focus rounded-full"
          >
            <span
              className={`block rounded-full transition-[width,height,background-color] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] ${
                isActive
                  ? 'w-2.5 h-6 bg-[#FF8800]'
                  : 'w-2 h-2 bg-white/30 hover:bg-[#38BDF8]'
              }`}
            />
          </a>
        );
      })}
    </aside>
  );
}
