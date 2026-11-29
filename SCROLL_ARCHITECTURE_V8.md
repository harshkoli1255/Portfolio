# Scroll Architecture — Portfolio V8

## 1. Centralized ScrollDirector (`src/experience/ScrollDirector.js`)
- Measures actual DOM positions of all `<section data-chapter="...">` elements (`measureSectionAnchors`), recalculating via `ResizeObserver`, `window.resize`, `document.fonts.ready`, API load, and project filter changes.
- Computes continuous `chapterFloat` (`0.0` to `6.0`) in `computeChapterFloat(scrollY, anchors)` and interpolates CSS `backgroundColor` directly on the root DOM node (`interpolateChapterCssColor`) with zero per-frame React state updates.

## 2. Continuous 3D Spatial Corridor & Spline CameraRig (`ChapterRegistry.js`, `ExperienceCanvas.jsx`, `CameraRig.jsx`)
- All 7 environments (`HeroStudio`, `AboutCorner`, `ProjectGallery`, `SkillsWorkshop`, `OpenSourceWorld`, `DeveloperLibrary`, `ContactScene`) are positioned along a continuous world-space corridor (`z = 0, -7, -14, -21, -28, -35, -42`).
- `SpatialSceneManager` mounts only `Math.abs(idx - activeChapter) <= 1` so adjacent environments are ready during transitions without rendering all 7 simultaneously.
- `CameraRig` samples two `CatmullRomCurve3` splines (`camCurve` and `lookCurve`) using `chapterFloat / 6` with frame-rate-independent damping (`1 - Math.exp(-7 * delta)`), continuously lerping `scene.background`, `scene.fog.color`, and directional/ambient lights.
