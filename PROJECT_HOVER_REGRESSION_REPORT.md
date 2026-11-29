# Project Hover & Label Regression Report — Tiny Tech Town V8.1

## Root Causes Identified

1. **Hero Overlay Intercepting 3D Town Pointer Events (`App.jsx` & `HeroSection.jsx`)**:
   - `App.jsx` wrapped `<HeroSection />` in `<div className="pointer-events-auto">`, and `HeroSection` had `min-h-[100svh]` at `z-10` above `<ExperienceCanvas>` (`z-0`).
   - This caused the invisible full-height hero container over the 3D town to swallow mouse hover/click events on the project buildings.
   - **Fix**: Set `pointer-events-none` on `<HeroSection>` and `pointer-events-auto` only on the centered hero copy/CTA block and `<ScrollIndicator>`.

2. **Decentralized Hover State & Unoccluded Exterior Tooltips (`ProjectBuilding.jsx` & `ExperienceCanvas.jsx`)**:
   - Each `ProjectBuilding` held its own local `useState(false)` for `hovered`, and row-1 buildings (`z = -8.0`) sat directly behind `SoftwareStudioBuilding` (`z = -4.4`, screen at `z = -6.18`), allowing exterior `<Html>` tooltips (such as `JioFiberCLI`) to appear above the Software Studio monitor.
   - **Fix**: Centralized `hoveredProjectId` in `ExperienceCanvas.jsx`, gated exterior pointer events & tooltips strictly to `exteriorInteractive = arrivedChapter === null && activeChapter === 0`, cleared `hoveredProjectId` and cursor on `onPointerMissed` and chapter transitions, and added `zIndexRange={[10, 0]}` + subtle `emissiveIntensity` highlight on hovered walls and windows.

---

## Playwright Regression Results

- **Buildings hovered in town overview**: `5` distinct project buildings (`Quiz-APP`, `JioFiberCLI`, `VivaAI`, `APP`, `MERN-AUTH`) hovered during pointer sweep.
- **Tooltip cleared on pointer exit (`tooltipClearedOnExit`)**: `true`.
- **No exterior tooltip inside Software Studio (`noExteriorTooltipInStudio`)**: `true`.
- **HTML project card hover & secondary demo toggle**: Verified on `Attendify` (`attendifyImgLoaded: true`, `demoToggleWorked: true`) and `VivaAI` gallery (`vivaGalleryWorked: true`).
- **Console errors**: `[]` (`0` errors).
