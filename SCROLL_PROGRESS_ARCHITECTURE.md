# Scroll Progress Architecture — Tiny Tech Town V8.2

## Design & Data Flow
1. **Authoritative Source**: `CameraRig.jsx` interpolates `smoothFloatRef.current` (`0.0` → `6.0`) from `ScrollDirector.js` and GSAP `ScrollTrigger`, and sets `arrivedChapter` (`1..6` or `null`) only when perpendicular pose, distance (`< 0.22`), and camera velocity (`< 2.2`) conditions are met.
2. **Real-Time CanvasTexture Standby (`LargePhysicalScreen.jsx`)**:
   - Reads `smoothFloatRef.current` inside `useFrame` (only redrawing `CanvasTexture` when the rounded integer percentage changes).
   - Computes destination-specific progress: `raw = clamp(1 - |chapterIndex - smoothFloat|, 0, 1)`, capped at `99%` (`Math.min(99, Math.round(raw * 99))`) until `arrivedChapter === chapterIndex`.
   - Displays chapter badge (`01 / 06 — DEVELOPER COTTAGE`, etc.), building accent color, journey stage (`Traveling toward the building...` → `Entering the building...` → `Approaching the physical display...` → `Aligning and settling...` → `Ready`), percentage readout, animated progress bar, and `Keep scrolling to explore ↓`.
3. **Smooth Handoff (`SpatialPortfolioDisplay.jsx`)**:
   - Once `arrivedChapter === chapterIndex` on desktop (`>= 1024px`), mounts `<Html transform distanceFactor={1} position={[0, 0, 0.039]} zIndexRange={[15, 0]}>` with `<SpatialContent />` inside the physical frame.
   - Reverses cleanly to standby when scrolling away.
