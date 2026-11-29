# Three.js Scroll Architecture — Portfolio V7

## 1. Single Source of Truth (`src/experience/ChapterRegistry.js`)
Every chapter defines:
- `id`, `anchor`, `label`
- `bgColor`: `#F6EEE3` (Hero), `#F8DFD0` (About), `#E8E2FA` (Work), `#DDECF7` (Skills), `#DCEEDC` (Open Source), `#F8EBC1` (Blog), `#F5D7B8` (Contact)
- `cameraPos`, `cameraTarget`
- `ambientIntensity`, `keyLightColor`, `keyLightIntensity`

## 2. Synchronized Scroll & Lifecycle (`src/App.jsx`, `ExperienceCanvas.jsx`, `CameraRig.jsx`)
- **Section-Driven ScrollTrigger**: Each `<section data-chapter="...">` registers its own GSAP `ScrollTrigger` (`start: 'top 55%'`, `end: 'bottom 55%'`). Boundaries are recalculated via `ScrollTrigger.refresh()` after fonts settle (`document.fonts.ready`), API data finishes loading, and project category filters change.
- **Zero Per-Frame React State**: Normalized within-chapter progress is stored in `chapterProgressRef.current`, while `setActiveChapter(idx)` is called only when the active chapter index changes.
- **Distinct 3D Environments (`SceneManager`)**: Only the active chapter's 3D scene (`HeroStudio`, `AboutCorner`, `ProjectGallery`, `SkillsWorkshop`, `OpenSourceWorld`, `DeveloperLibrary`, `ContactScene`) is mounted at a time, eliminating the repeated room behind every section.
- **Synchronized Background & Lighting**: `CameraRig.jsx` smoothly lerps `scene.background`, `scene.fog.color`, `camera.position`, `camera.lookAt`, and lights toward the active chapter's preset using frame-rate-independent damping (`1 - Math.exp(-5.5 * delta)`).
- **Performance & Accessibility**: `frameloop="never"` when `document.hidden` is true, `frameloop="demand"` under `prefers-reduced-motion: reduce`, `shadows="percentage"`, `dpr={[1, 2]}`, and `WebGLErrorBoundary` + `webglcontextlost` fallback (`StudioFallback.jsx`).
