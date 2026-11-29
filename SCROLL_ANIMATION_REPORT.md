# Scroll Animation Report — Portfolio V8.1

- **Centralized Scroll State (`src/experience/ScrollDirector.js`)**: Measures actual `<section data-chapter="...">` DOM anchors and interpolates `chapterFloat` (`0.0`–`6.0`) and CSS `backgroundColor` continuously on scroll with zero per-frame React state updates.
- **Spline Camera & Scene Assembly (`CameraRig.jsx`, `ExperienceCanvas.jsx`)**:
  - `CameraRig` samples two `CatmullRomCurve3` splines with tight damping (`1 - Math.exp(-14 * delta)`) and continuously interpolates `scene.background`, `fog`, and directional/ambient lighting.
  - `ProjectGallery`, `SkillsWorkshop`, and `OpenSourceWorld` read `chapterFloatRef.current` inside `useFrame` to assemble pedestals, workbench components, and repository nodes smoothly as visitors enter each chapter, reversing naturally on upward scroll.
