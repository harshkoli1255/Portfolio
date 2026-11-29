# Scroll & UI Audit — Portfolio V8 (V7 Root Cause Analysis)

| Issue | Affected Component | Root Cause in V7 | Severity | V8 Fix |
|---|---|---|---|---|
| **Abrupt background color switches** | `App.jsx`, `CameraRig.jsx` | V7 switched `activeBgColor` discretely on `onEnter` (`transition-colors duration-700`) rather than interpolating continuously with scroll progress | High | `ScrollDirector` computes continuous `chapterFloat` (`0.0` to `6.0`) from measured section offsets and lerps CSS `backgroundColor` + Three.js `scene.background`/`fog` every frame via refs |
| **Instant 3D scene swapping** | `ExperienceCanvas.jsx` | `SceneManager` used `switch (activeChapter)` which unmounted the outgoing 3D scene and mounted the incoming one instantly | Critical | Place all 7 environments along a continuous 3D studio path (`z = 0, -7, -14, ...`) and mount `Math.abs(idx - activeChapter) <= 1` so transitions glide smoothly between adjacent worlds |
| **Camera discontinuity** | `CameraRig.jsx` | Camera jumped targets whenever `activeChapter` changed | High | Single continuous `CatmullRomCurve3` camera position & lookAt spline sampled by `scrollDirector.continuousProgress` (`0..1`) |
| **Instant image & UI swaps** | `ProjectImage.jsx`, `Navbar.jsx`, `ProjectsSection.jsx`, `ProjectModal.jsx` | Plain CSS opacity / conditional rendering without Framer Motion `AnimatePresence` or `layout` transitions | Medium | Integrate `framer-motion` (`MotionConfig`, `AnimatePresence`, `layoutId`, `layout`) for nav pill, mobile drawer, project filter grid, image crossfade, and modal |
