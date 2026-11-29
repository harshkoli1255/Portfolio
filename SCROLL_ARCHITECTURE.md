# Scroll & Camera Architecture (`SCROLL_ARCHITECTURE.md`)

## Single Authoritative Controller
- **`ChapterRegistry.js`**: Defines all 7 chapters (`hero`, `about`, `projects`, `skills`, `open-source`, `blog`, `contact`) with HTML section anchors, `cameraPos`, `cameraTarget`, `skyColor`, `fogColor`, `bgColor`, lighting intensities, `lampIntensity`, and `windowGlow`.
- **`ScrollDirector.js`**:
  - `measureSectionAnchors(mainEl)` measures actual rendered `<section data-chapter="...">` positions.
  - `computeChapterFloat(scrollY, sectionAnchors)` computes continuous progress `0.0 -> 6.0` for both forward and reverse scrolling.
  - `interpolateChapterCssColor(chapterFloat)` blends the root CSS background continuously across chapters.
- **`App.jsx`**: Registers one `GSAP ScrollTrigger` + `ResizeObserver` + `document.fonts.ready` listener to keep section anchors accurate when dynamic content or filters change.
- **`CameraRig.jsx`**: Evaluates `CatmullRomCurve3` position and look-at splines in `useFrame` with frame-rate-independent exponential damping (`1 - Math.exp(-14 * delta)`), responsive mobile/tablet hero framing, and continuous lighting/fog/lamp interpolation.
