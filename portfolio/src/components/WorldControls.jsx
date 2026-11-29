import React, { useState } from 'react';
import { Compass, Map, Sun, Moon, Sunset, Terminal, X, Pause, Play } from 'lucide-react';
export default function WorldControls({ exploreMode, onToggleExplore, lighting, onLightingChange, quality, onChangeQuality, onOpenTerminal, activeChapter, regions, onTravel, paused, onPause, projects, onSelectProject }) {
  const [open, setOpen] = useState(false);
  const [map, setMap] = useState(false);
  const lightingNames = ['day', 'sunset', 'night'];
  const navigate = (index, id) => {
    if (exploreMode) onTravel(index);
    else document.getElementById(id)?.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
  };
  return <>
    {exploreMode && <div className="explore-banner"><div><strong>Explore the overworld</strong><span>Drag to orbit · Pinch to zoom · WASD / arrows to move</span></div><button className="btn-secondary text-xs py-2 px-3.5 min-h-[38px]" onClick={() => onToggleExplore(false)}><X size={15} /> Exit world</button></div>}
    <aside className="world-dock" aria-label="World controls">
      {open && <div className="world-tools">
        <button onClick={() => onToggleExplore(!exploreMode)}><Compass size={17} /> {exploreMode ? 'Guided journey' : 'Enter world'}</button>
        <button onClick={() => setMap(v => !v)} aria-expanded={map}><Map size={17} /> World map</button>
        <button onClick={() => onLightingChange(lightingNames[(lightingNames.indexOf(lighting) + 1) % 3])} aria-label={`Lighting: ${lighting}. Switch lighting.`}>{lighting === 'night' ? <Moon size={17} /> : lighting === 'sunset' ? <Sunset size={17} /> : <Sun size={17} />} {lighting}</button>
        <button onClick={onPause} aria-pressed={paused}>{paused ? <Play size={17} /> : <Pause size={17} />} {paused ? 'Resume motion' : 'Pause motion'}</button>
        <button onClick={onOpenTerminal}><Terminal size={17} /> Terminal</button>
        <label>Graphics<select value={quality} onChange={e => onChangeQuality(e.target.value)}><option value="performance">Performance</option><option value="balanced">Balanced</option><option value="cinematic">Cinematic</option></select></label>
      </div>}
      <button className="dock-launcher" onClick={() => setOpen(v => !v)} aria-expanded={open} aria-label="Toggle world controls"><Compass size={16} className="text-[#79C795]" /> World controls</button>
    </aside>
    {map && <aside className="world-map" aria-label="World map"><div className="map-heading"><strong>Field guide</strong><button aria-label="Close world map" onClick={() => setMap(false)}><X size={18} /></button></div><div className="map-grid">{regions.map(([id, name], index) => <button key={id} aria-current={activeChapter === index ? 'location' : undefined} onClick={() => navigate(index, id)}><span className={`map-island map-island-${index}`} aria-hidden="true" />{name}</button>)}</div><p>{exploreMode ? 'Choose a region to move the camera.' : 'Choose a region to follow its trail.'}</p></aside>}
    {exploreMode && projects.length > 0 && <aside className="world-builds" aria-label="Project outposts"><strong>The forge / {projects.length} builds</strong><p>Select a structure or inspect a build below.</p><div>{projects.map(project => <button key={project.id} onClick={() => onSelectProject(project)}>{project.title}<span>Inspect ↗</span></button>)}</div></aside>}
  </>;
}
