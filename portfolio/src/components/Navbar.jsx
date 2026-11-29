import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X, ArrowUpRight, Map as MapIcon, LayoutList, Compass, Search, Sun, Moon } from 'lucide-react';
import { CHAPTERS } from '../experience/ChapterRegistry';
import { BUTTON_SPRING, NAV_SPRING } from '../experience/motionTokens';

export default function Navbar({
  activeChapter = 0,
  resumeUrl = '',
  mapOpen = false,
  onToggleMap,
  quickView = false,
  onToggleQuickView,
  theme = 'day',
  onToggleTheme,
  onOpenCommandPalette,
  onNavigateAnchor,
}) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const activeId = CHAPTERS[activeChapter]?.id || 'hero';
  const isNightQv = quickView && theme === 'night';

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  const handleLinkClick = () => setMobileOpen(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-40 px-4 sm:px-6 lg:px-10 pt-[max(0.75rem,env(safe-area-inset-top))] sm:pt-4 pointer-events-none">
      <div
        className={`max-w-7xl mx-auto w-full flex items-center justify-between gap-2 sm:gap-4 pointer-events-auto rounded-full backdrop-blur-md border px-3.5 sm:px-5 py-2 transition-colors duration-200 ${
          isNightQv
            ? 'bg-[#131A24]/92 border-[#344153] shadow-[0_10px_28px_rgba(5,10,18,0.45)]'
            : 'bg-[#FBF8EE]/88 border-[#243E32]/12 shadow-[0_10px_28px_rgba(36,62,50,0.08)]'
        }`}
      >
        <motion.a
          href="#hero"
          onClick={(e) => {
            setMobileOpen(false);
            if (quickView && onNavigateAnchor) onNavigateAnchor('hero', e);
          }}
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.96 }}
          transition={BUTTON_SPRING}
          className={`flex items-center gap-2 sm:gap-2.5 min-w-0 font-display font-bold text-sm sm:text-base tracking-tight town-focus rounded-full pr-1.5 ${
            isNightQv ? 'text-[#F1F5F9]' : 'text-[#243E32]'
          }`}
        >
          <img
            src="/brand-logo.png"
            alt="Tiny Tech Town cottage logo"
            width={32}
            height={32}
            className="w-8 h-8 shrink-0 rounded-lg object-contain select-none"
          />
          <span className="truncate whitespace-nowrap">harsh.world</span>
        </motion.a>

        <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-0.5 isolate">
          {CHAPTERS.map((item) => {
            const isActive = item.id === activeId;
            return (
              <a
                key={item.id}
                href={`#${item.anchor}`}
                onClick={(e) => {
                  if (quickView && onNavigateAnchor) onNavigateAnchor(item.anchor, e);
                }}
                aria-current={isActive ? 'location' : undefined}
                className={`relative px-3 py-1.5 rounded-full text-sm font-medium transition-colors duration-150 town-focus whitespace-nowrap ${
                  isActive
                    ? 'text-[#F1F5F9]'
                    : isNightQv
                      ? 'text-[#B6C2D0] hover:text-[#F1F5F9]'
                      : 'text-[#243E32]/85 hover:text-[#243E32]'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="town-nav-active-pill"
                    transition={NAV_SPRING}
                    className={`absolute inset-0 rounded-full z-0 ${
                      isNightQv ? 'bg-[#2D4A7C]' : 'bg-[#244C3C]'
                    }`}
                  />
                )}
                <span className="relative z-10">{item.label}</span>
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          {onOpenCommandPalette ? (
            <button
              type="button"
              onClick={onOpenCommandPalette}
              aria-label="Open command palette"
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-xs font-semibold transition-colors duration-150 town-focus min-h-[38px] cursor-pointer ${
                isNightQv
                  ? 'border-[#344153] text-[#F1F5F9] hover:bg-[#202A38]'
                  : 'border-[#243E32]/15 text-[#243E32] hover:bg-[#243E32]/6'
              }`}
            >
              <Search className="w-3.5 h-3.5" aria-hidden="true" />
              <span className="hidden xl:inline">Search</span>
              <kbd
                className={`hidden xl:inline text-[10px] font-mono px-1.5 py-0.5 rounded ${
                  isNightQv ? 'bg-[#202A38] text-[#B6C2D0]' : 'bg-[#243E32]/8 text-[#243E32]/75'
                }`}
              >
                ⌘K
              </kbd>
            </button>
          ) : null}

          {quickView && onToggleTheme ? (
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={theme === 'day' ? 'Switch to Night theme' : 'Switch to Day theme'}
              className={`hidden sm:inline-flex items-center justify-center w-9 h-9 rounded-full border transition-colors duration-150 town-focus cursor-pointer ${
                isNightQv
                  ? 'border-[#344153] text-[#F1F5F9] hover:bg-[#202A38]'
                  : 'border-[#243E32]/15 text-[#243E32] hover:bg-[#243E32]/6'
              }`}
            >
              {theme === 'day' ? (
                <Moon className="w-4 h-4" aria-hidden="true" />
              ) : (
                <Sun className="w-4 h-4 text-[#EAC580]" aria-hidden="true" />
              )}
            </button>
          ) : null}

          {onToggleQuickView ? (
            <button
              type="button"
              onClick={onToggleQuickView}
              aria-pressed={quickView}
              aria-label={quickView ? 'Switch to Explore Town 3D mode' : 'Switch to Quick View mode'}
              className={`hidden lg:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-xs font-semibold transition-colors duration-150 town-focus min-h-[38px] cursor-pointer ${
                isNightQv
                  ? 'bg-[#2D4A7C] border-[#2D4A7C] text-[#F1F5F9]'
                  : quickView
                    ? 'bg-[#244C3C] border-[#244C3C] text-[#FBF8EE]'
                    : 'border-[#243E32]/15 text-[#243E32] hover:bg-[#243E32]/6'
              }`}
            >
              {quickView ? (
                <Compass className="w-3.5 h-3.5" aria-hidden="true" />
              ) : (
                <LayoutList className="w-3.5 h-3.5" aria-hidden="true" />
              )}
              <span>{quickView ? 'Explore Town' : 'Quick View'}</span>
            </button>
          ) : null}

          {onToggleMap && !quickView ? (
            <button
              type="button"
              onClick={onToggleMap}
              aria-expanded={mapOpen}
              aria-label="Toggle town map"
              className={`hidden md:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-xs font-semibold transition-colors duration-150 town-focus min-h-[38px] cursor-pointer ${mapOpen
                ? 'bg-[#4164AD] border-[#4164AD] text-white'
                : 'border-[#243E32]/15 text-[#243E32] hover:bg-[#243E32]/6'
                }`}
            >
              <MapIcon className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Map</span>
            </button>
          ) : null}

          {resumeUrl ? (
            <motion.a
              href={resumeUrl}
              target="_blank"
              rel="noreferrer"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              transition={BUTTON_SPRING}
              className={`hidden sm:inline-flex items-center gap-1 px-4 py-1.5 rounded-full border text-sm font-semibold transition-colors duration-150 town-focus min-h-[38px] ${
                isNightQv
                  ? 'border-[#344153] text-[#F1F5F9] hover:bg-[#F08A70] hover:border-[#F08A70] hover:text-[#0F141C]'
                  : 'border-[#243E32]/20 text-[#243E32] hover:bg-[#D45A45] hover:border-[#D45A45] hover:text-white'
              }`}
            >
              <span>Resume</span>
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </motion.a>
          ) : null}

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-town-nav"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-full bg-[#243E32]/6 text-[#243E32] hover:bg-[#D45A45]/15 transition-colors town-focus cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            id="mobile-town-nav"
            aria-label="Mobile navigation"
            initial={{ opacity: 0, y: -10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.2, ease: [0.23, 1, 0.32, 1] }}
            className="lg:hidden pointer-events-auto mt-2 mx-auto max-w-7xl rounded-3xl bg-[#FBF8EE]/96 backdrop-blur-lg border border-[#243E32]/12 p-4 shadow-[0_18px_40px_rgba(36,62,50,0.14)]"
          >
            <div className="flex flex-col gap-1">
              {CHAPTERS.map((item) => {
                const isActive = item.id === activeId;
                return (
                  <a
                    key={item.id}
                    href={`#${item.anchor}`}
                    onClick={(e) => {
                      handleLinkClick();
                      if (quickView && onNavigateAnchor) onNavigateAnchor(item.anchor, e);
                    }}
                    aria-current={isActive ? 'location' : undefined}
                    className={`px-4 py-3 rounded-2xl text-base font-medium transition-colors min-h-[44px] flex items-center justify-between ${isActive
                      ? 'bg-[#244C3C] text-[#FBF8EE]'
                      : 'text-[#243E32] hover:bg-[#243E32]/6'
                      }`}
                  >
                    <span>{item.label}</span>
                    <span className={`text-xs ${isActive ? 'text-[#FBE1A0]' : 'text-[#466155]'}`}>
                      {item.district}
                    </span>
                  </a>
                );
              })}
              {resumeUrl ? (
                <a
                  href={resumeUrl}
                  target="_blank"
                  rel="noreferrer"
                  onClick={handleLinkClick}
                  className="mt-2 px-4 py-3 rounded-2xl bg-[#D45A45] text-white text-base font-semibold flex items-center justify-between min-h-[44px]"
                >
                  <span>Resume</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </a>
              ) : null}
              {onToggleQuickView ? (
                <button
                  type="button"
                  onClick={() => {
                    onToggleQuickView();
                    handleLinkClick();
                  }}
                  className="mt-2 px-4 py-3 rounded-2xl text-sm font-semibold bg-[#244C3C] text-[#FBF8EE] flex items-center justify-center gap-2 cursor-pointer"
                >
                  {quickView ? <Compass className="w-4 h-4" /> : <LayoutList className="w-4 h-4" />}
                  <span>{quickView ? 'Explore Town (3D)' : 'Quick View'}</span>
                </button>
              ) : null}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
