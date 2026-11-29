# Tiny Tech Town — Milestone 02 Report (`TINY_TECH_TOWN_MILESTONE_02_REPORT.md`)

## Root Cause Discovered
In Milestone 01, `ExperienceCanvas.jsx` applied `style={{ opacity: isReadingChapter ? 0.36 : 1 }}` to the `<Canvas>` wrapper on chapters 1–5, washing out 64% of the 3D town's color, grass, rooftops, and shadows. Additionally, every section used a large translucent cream panel covering the 3D viewport.

## Milestone 02 Improvements
1. **Restored Full Color Richness**: Removed the `0.36` canvas opacity fade in [ExperienceCanvas.jsx](file:///Users/harshkoli/MIRAI_WEBDEV/Potfolio/portfolio/src/experience/ExperienceCanvas.jsx) so the 3D world renders at `opacity: 1` across all 7 chapters.
2. **Spatial Split & Showcase Layouts**: Replaced full-width card overlays with intentional split compositions (`AboutSection`, `SkillsSection`, `OpenSourceSection`, `BlogSection`, `ContactSection`) and an open 3D street showcase band in `ProjectsSection`, paired with adjusted camera poses in [ChapterRegistry.js](file:///Users/harshkoli/MIRAI_WEBDEV/Potfolio/portfolio/src/experience/ChapterRegistry.js).
3. **Rich 3D Architectural Details**: Upgraded `DeveloperCottage` (interior desk, glowing monitor, potted plant, picket fence, bench), `EngineeringWorkshop` (workbench, dual monitors, server rack with LEDs, database cylinder), `CollaborationBridge` (flanking river pavilions), `TownLibrary` (arched door, bookshelves, reading bench & book stack), `SunsetSquare` (benches & flanking warm-lit cottages), and archetype details in `ProjectBuilding.jsx`.

## Verification
- **Unit tests**: 16/16 passing (`data-normalizers.test.js`, `project-world.test.js`, `scroll-director.test.js`).
- **Production build**: `npm run build` passed (`3.97s`).
- **Playwright**: 0 console/page errors, 0 horizontal overflow across all 13 viewports (`320px–1920px`), and visual screenshots saved under `screenshots/tiny-tech-town/milestone-02/`.
