import React, { useState } from 'react';
import { Compass, Map as MapIcon, Sun, Moon, Terminal, Sliders, X, LogOut } from 'lucide-react';
import { sound } from '../utils/audio';

const MINIMAP_NODES = [
  { id: 'hero', label: 'Home', realm: 'Spawn Point', icon: '🌲' },
  { id: 'about', label: 'About', realm: "Builder's Cabin", icon: '📜' },
  { id: 'projects', label: 'Projects', realm: 'The Forge', icon: '🛠️' },
  { id: 'opensource', label: 'Open Source', realm: 'The Overworld', icon: '💎' },
  { id: 'skills', label: 'Skills', realm: 'Crystal Mines', icon: '🧪' },
  { id: 'experience', label: 'Experience', realm: 'Hall of Builds', icon: '🧭' },
  { id: 'contact', label: 'Contact', realm: 'The Portal', icon: '✉️' },
];

export default function WorldControls({
  exploreMode,
  onToggleExplore,
  isNight,
  onToggleNight,
  quality,
  onChangeQuality,
  onOpenTerminal,
  activeChapter = 0,
}) {
  const [dockOpen, setDockOpen] = useState(false);
  const [mapOpen, setMapOpen] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);

  const navigateTo = (id) => {
    sound.playClick();
    if (exploreMode) onToggleExplore(false);
    setMapOpen(false);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      {/* Explore Mode Banner (Obvious Exit back to Standard Browsing) */}
      {exploreMode && (
        <div className="fixed top-20 left-1/2 -translate-x-1/2 z-50 mc-panel px-4 py-2.5 flex items-center gap-4 border-2 border-[#00F0FF] shadow-2xl pointer-events-auto">
          <div className="text-xs font-pixel text-white flex items-center gap-2">
            <span className="w-2 h-2 bg-[#00F0FF] animate-ping" />
            <span>Explore World Mode</span>
            <span className="hidden sm:inline text-zinc-400 font-mono">
              • Drag to orbit • WASD / Arrows to move • Click structures
            </span>
          </div>
          <button
            type="button"
            onClick={() => {
              sound.playClick();
              onToggleExplore(false);
            }}
            className="mc-button mc-button-primary py-1 px-2.5 text-xs"
          >
            <LogOut size={13} aria-hidden="true" />
            <span>Exit World Mode</span>
          </button>
        </div>
      )}

      {/* Compact Non-Overlapping World Launcher (Single Button -> Expands Controls) */}
      <div className="fixed left-3 sm:left-5 bottom-16 sm:bottom-5 z-40 flex flex-col items-start gap-2 pointer-events-auto">
        {dockOpen && (
          <div className="mc-panel p-2 flex flex-col gap-1.5 shadow-2xl animate-in fade-in slide-in-from-bottom-2 duration-150">
            <button
              type="button"
              onClick={() => {
                sound.playClick();
                onToggleExplore(!exploreMode);
                setDockOpen(false);
              }}
              className={`mc-button px-3 py-1.5 text-xs justify-start ${exploreMode ? 'mc-button-primary' : ''}`}
            >
              <Compass size={14} aria-hidden="true" />
              <span className="font-pixel">{exploreMode ? 'Exit World' : 'Enter World'}</span>
            </button>

            <button
              type="button"
              onClick={() => {
                sound.playClick();
                setMapOpen((v) => !v);
                setSettingsOpen(false);
              }}
              className={`mc-button px-3 py-1.5 text-xs justify-start ${mapOpen ? 'mc-button-primary' : ''}`}
            >
              <MapIcon size={14} aria-hidden="true" />
              <span className="font-pixel">Minimap</span>
            </button>

            <button
              type="button"
              onClick={() => {
                sound.playClick();
                onToggleNight(!isNight);
              }}
              className="mc-button px-3 py-1.5 text-xs justify-start"
            >
              {isNight ? (
                <Moon size={14} className="text-[#38BDF8]" aria-hidden="true" />
              ) : (
                <Sun size={14} className="text-[#F59E0B]" aria-hidden="true" />
              )}
              <span className="font-pixel">{isNight ? 'Night Mode' : 'Day Mode'}</span>
            </button>

            <button
              type="button"
              onClick={() => {
                sound.playClick();
                onOpenTerminal();
                setDockOpen(false);
              }}
              className="mc-button px-3 py-1.5 text-xs justify-start"
            >
              <Terminal size={14} className="text-[#84CC16]" aria-hidden="true" />
              <span className="font-pixel">Terminal</span>
            </button>

            <button
              type="button"
              onClick={() => {
                sound.playClick();
                setSettingsOpen((v) => !v);
                setMapOpen(false);
              }}
              className={`mc-button px-3 py-1.5 text-xs justify-start ${settingsOpen ? 'mc-button-primary' : ''}`}
            >
              <Sliders size={14} aria-hidden="true" />
              <span className="font-pixel">Quality: {quality}</span>
            </button>
          </div>
        )}

        <button
          type="button"
          onClick={() => {
            sound.playClick();
            setDockOpen((v) => !v);
            if (dockOpen) {
              setMapOpen(false);
              setSettingsOpen(false);
            }
          }}
          className={`mc-button px-3 py-2 text-xs shadow-lg ${dockOpen || exploreMode ? 'mc-button-primary' : ''}`}
          aria-label="Toggle World Controls"
          aria-expanded={dockOpen}
        >
          <Compass size={15} aria-hidden="true" />
          <span className="font-pixel">{dockOpen ? 'Close' : 'World'}</span>
        </button>
      </div>

      {/* Minimap Popover */}
      {mapOpen && (
        <div
          role="region"
          aria-label="World Minimap"
          className="fixed left-16 sm:left-36 bottom-24 z-50 mc-panel p-4 w-64 space-y-2.5 shadow-2xl pointer-events-auto"
        >
          <div className="flex items-center justify-between pb-1.5 border-b border-black">
            <span className="font-jersey text-base text-[#00F0FF] tracking-wide">
              🗺️ COMMITCRAFT MINIMAP
            </span>
            <button
              type="button"
              onClick={() => setMapOpen(false)}
              className="text-zinc-400 hover:text-white p-0.5 cursor-pointer"
              aria-label="Close Minimap"
            >
              <X size={14} aria-hidden="true" />
            </button>
          </div>
          <div className="space-y-1">
            {MINIMAP_NODES.map((node, idx) => (
              <button
                key={node.id}
                type="button"
                onClick={() => navigateTo(node.id)}
                className={`w-full flex items-center justify-between px-2.5 py-1.5 text-left text-xs font-pixel border transition-colors cursor-pointer ${
                  activeChapter === idx
                    ? 'bg-[#0E7490] text-white border-[#00F0FF]'
                    : 'bg-[#151722] text-zinc-300 border-black hover:border-[#00F0FF]/50'
                }`}
              >
                <span className="flex items-center gap-2">
                  <span aria-hidden="true">{node.icon}</span>
                  <span>{node.label}</span>
                </span>
                <span className="text-[10px] font-mono text-zinc-400">{node.realm}</span>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Graphics Quality Popover */}
      {settingsOpen && (
        <div
          role="region"
          aria-label="Graphics Quality"
          className="fixed left-16 sm:left-36 bottom-24 z-50 mc-panel p-4 w-56 space-y-2.5 shadow-2xl pointer-events-auto"
        >
          <div className="flex items-center justify-between pb-1.5 border-b border-black">
            <span className="font-jersey text-base text-[#F59E0B] tracking-wide">
              ⚙️ GRAPHICS QUALITY
            </span>
            <button
              type="button"
              onClick={() => setSettingsOpen(false)}
              className="text-zinc-400 hover:text-white p-0.5 cursor-pointer"
              aria-label="Close Quality Settings"
            >
              <X size={14} aria-hidden="true" />
            </button>
          </div>
          <div className="space-y-1.5">
            {['cinematic', 'balanced', 'performance'].map((mode) => (
              <button
                key={mode}
                type="button"
                onClick={() => {
                  sound.playClick();
                  onChangeQuality(mode);
                  setSettingsOpen(false);
                }}
                className={`w-full px-3 py-1.5 text-left text-xs font-pixel capitalize border cursor-pointer ${
                  quality === mode
                    ? 'bg-[#0E7490] text-white border-[#00F0FF]'
                    : 'bg-[#151722] text-zinc-300 border-black hover:border-[#00F0FF]/50'
                }`}
              >
                {mode}
              </button>
            ))}
          </div>
        </div>
      )}
    </>
  );
}
