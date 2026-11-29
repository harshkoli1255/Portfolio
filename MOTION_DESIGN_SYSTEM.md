# Motion Design System (`MOTION_DESIGN_SYSTEM.md`)

## Coordinated Responsibilities
- **GSAP ScrollTrigger + Three.js**: Drives continuous scroll-linked camera travel, sky/fog transitions, lighting progression, and sunset lamp illumination (`App.jsx`, `CameraRig.jsx`).
- **Framer Motion**: Drives UI-layer transitions without touching scroll-animated properties (`motionTokens.js`):
  - Active navigation pill (`layoutId="town-nav-active-pill"` in `Navbar.jsx`)
  - Project category filter pill (`layoutId="project-filter-pill"` in `ProjectsSection.jsx`)
  - Mobile navigation & `TownMap` drawers (`AnimatePresence`)
  - `ProjectModal` dialog entrance/exit and `Escape` dismissal
  - `ScrollIndicator` gentle 5px vertical cycle (`1.75s`) and scroll-linked fade/reappear
- **Reduced Motion**: `<MotionConfig reducedMotion="user">` and `prefers-reduced-motion` media query disable continuous 3D sway/vehicle/cloud loops, disable pointer parallax, and snap camera transitions cleanly.
