# Performance Report (`PERFORMANCE_REPORT.md`)

## Optimizations Applied
- **Zero Per-Frame Allocations**: `CameraRig.jsx` reuses memoized `THREE.Vector3` and `THREE.Color` instances inside `useFrame`.
- **Shared Scene Lifecycle**: Single persistent R3F `<Canvas>` in Explore Town mode; unmounted cleanly when switching to Quick View.
- **Opaque Cutaway Geometry**: Replaced per-frame transparent material fading on `BuildingShell.jsx` walls/roofs with clean visibility toggles once inside the doorway.
- **Production Bundle (`vite build`)**: `dist/assets/index-B29_NgTG.css` (`69.49 kB`, gzip `12.49 kB`), `dist/assets/index-CJIJaK2B.js` (`1,562.14 kB`, gzip `451.63 kB`), built in `5.56s`.
