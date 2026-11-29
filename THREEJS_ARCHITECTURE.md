# Three.js Architecture — Portfolio V6 (The Developer Studio)

## 1. Overview
The 3D Developer Studio is rendered in a single persistent `<Canvas>` (`portfolio/src/components/studio/StudioScene.jsx`) positioned behind the editorial UI (`fixed inset-0 z-0 pointer-events-none`).

## 2. Scene Components
- **`StudioScene.jsx`**:
  - Configures `<Canvas shadows="percentage" dpr={[1, 2]} camera={{ position: [2.65, 2.05, 3.6], fov: 40 }}>`.
  - Uses `frameloop="never"` when `document.hidden` is true, and `'demand'` when `prefers-reduced-motion: reduce` is active.
  - Wraps the `<Canvas>` in `WebGLErrorBoundary` and listens for `webglcontextlost`, falling back cleanly to `StudioFallback.jsx`.
  - Warm daylight lighting: `#FFF6EA` ambient light, `#9BC9E1`/`#E8DCCB` hemisphere light, shadow-casting key `DirectionalLight` (`1024x1024`), cool rim `DirectionalLight`, and a desk lamp `PointLight` whose intensity scales up in Chapter 05.
- **`DeveloperCharacter.jsx`**:
  - Procedural rounded stylized character seated at the desk (`RoundedBoxGeometry`, `CapsuleGeometry`, `SphereGeometry`, `TorusGeometry`, `CylinderGeometry`).
  - Subtle `useFrame` breathing, head look, and alternating forearm typing animation (disabled when `reducedMotion` is true).
- **`Workspace.jsx`**:
  - Rounded oak studio desk, ergonomic royal-blue chair, dual monitors with procedural `CanvasTexture` screens (`SRGBColorSpace`), mechanical keyboard with colorful keycaps, rounded mouse, articulated yellow desk lamp, coffee mug, succulent, floor plant, bookshelf with books, framed geometric wall posters, cork noticeboard with sticky notes, and woven circular rug.
- **`CameraRig.jsx`**:
  - Uses two `THREE.CatmullRomCurve3` splines (`camCurve` and `lookCurve`) driven by `scrollProgressRef.current` (`0` to `1`) updated from GSAP `ScrollTrigger` in `App.jsx` with zero per-frame React state updates.
  - Frame-rate-independent damping (`1 - Math.exp(-6 * Math.min(delta, 0.1))`), responsive mobile Hero framing (`size.width < 768`), and subtle pointer parallax.
