# Tiny Tech Town V8.1 — Work Section Report

## Summary of Changes

1. **Real Project Screenshots First (`ProjectMediaFrame.jsx`)**:
   - Created `portfolio/src/components/projects/ProjectMediaFrame.jsx`, used by both `ProjectsSection.jsx` (Explore Town physical monitor) and `QuickViewPortfolio.jsx` (Quick View).
   - Renders genuine screenshots inside a browser mockup frame with pre-decode image crossfading (`img.decode()` + Framer Motion `AnimatePresence`), `VivaAI` Student/Faculty gallery switching, and an honest `"Preview unavailable"` fallback when no screenshot exists.
   - Made custom interactive demonstrations secondary behind an explicit `"Try Interactive Demo"` / `"Back to Screenshot"` toggle.

2. **Hover & Floating Label Fixes (`ExperienceCanvas.jsx`, `ProjectBuilding.jsx`, `App.jsx`, `HeroSection.jsx`)**:
   - Unblocked pointer events on `<HeroSection>` so all 3D project buildings respond cleanly to hover, highlight, tooltip display, and click navigation.
   - Centralized `hoveredProjectId` and gated exterior building tooltips to `arrivedChapter === null && activeChapter === 0`, eliminating the stray `JioFiberCLI` tooltip inside Software Studio.

3. **Featured Project, Adaptive Grid & Organized Filters**:
   - Redesigned `ProjectsSection.jsx` and `QuickViewPortfolio.jsx` with a dedicated filter row (`All Projects` + dynamic categories with Framer Motion `layoutId` pill), balanced 2-column Featured Project card, deduplicated project grid, and `md:col-span-2` handling for odd project counts.

4. **Software Studio Interior & Branded Standby Screen (`DedicatedBuildings.jsx`, `LargePhysicalScreen.jsx`)**:
   - Furnished `SoftwareStudioBuilding` with a studio rug, workstation desk with keyboard/mouse/lamp, compute server rack with status LEDs, wall-mounted artwork frames, technical bookshelf, and plants.
   - Replaced placeholder skeleton blocks on the standby `CanvasTexture` with an intentional branded standby card.

5. **Global LinkedIn & Dark Theme Polish (`socialLinks.js`, `dataNormalizers.js`, `index.css`)**:
   - Centralized social links in `portfolio/src/config/socialLinks.js` and updated all LinkedIn references (plus SQLite `profile` & `backend/src/seed.js`) to `https://www.linkedin.com/in/koliharsh/`.
   - Added `--qv-link` theme tokens (`#4164AD` day, `#82B8FF` night) in `index.css` for WCAG AA link contrast in dark mode.

---

## Verification

- **Unit Tests (`node portfolio/tests/*.test.js`)**: `18/18` passed.
- **Production Build (`npm run build`)**: Clean build in `3.86s`, zero errors.
- **Playwright Browser Verification (`1440×900` & `320px–1920px`)**:
  - `seenTooltipsCount`: `5`, `tooltipClearedOnExit`: `true`, `noExteriorTooltipInStudio`: `true`
  - `noFullscreenOverlay`: `true`
  - `attendifyImgLoaded`: `true`, `demoToggleWorked`: `true`, `vivaGalleryWorked`: `true`
  - `imgChecks`: `attendify`, `viva-ai`, `mern-auth`, `airbnb`, `quiz-app` all `true`
  - `allLinkedinCorrect`: `true` (`https://www.linkedin.com/in/koliharsh/`)
  - `responsive` (`320`, `390`, `768`, `1024`, `1440`, `1920`): `overflow: false`
  - `consoleErrors`: `[]`

## Screenshots
Saved under `screenshots/work-v8.1/`:
- `building-hover/town-hover.png`
- `software-studio/software-studio-monitor.png`
- `project-card-hover/attendify-interactive-demo.png`
- `light-theme/qv-work-light.png`
- `dark-theme/qv-work-dark.png`
- `mobile/mobile-390.png`
