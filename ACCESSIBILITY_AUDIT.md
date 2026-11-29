# Accessibility Audit — Tiny Tech Town V9

- **Keyboard Navigation**: Added `Escape` key closing for the mobile navigation drawer (`#mobile-town-nav`) in `Navbar.jsx`, alongside `aria-expanded` and `aria-controls`.
- **Contrast & Readability**: Hero supporting paragraph uses `#1E3B30` at `17px–19px` (`font-medium`) with subtle sky halo; decorative icons marked `aria-hidden="true"`.
- **Reduced Motion**: `MotionConfig reducedMotion="user"` wraps the app and Three.js `frameloop` respects `reducedMotion`.
