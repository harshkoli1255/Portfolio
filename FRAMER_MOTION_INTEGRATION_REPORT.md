# Framer Motion Integration Report — Portfolio V8

- **Package**: `framer-motion` `^14.14.0` wrapped in `<MotionConfig reducedMotion="user">` in `portfolio/src/App.jsx`.
- **Navigation (`Navbar.jsx`)**: Active chapter pill uses shared `layoutId="nav-active-pill"` (`NAV_SPRING`); mobile drawer uses `AnimatePresence` with scale/opacity/y enter & exit.
- **Hero CTAs (`HeroSection.jsx`)**: Subtle hover/press spring micro-interactions (`BUTTON_SPRING`) without competing with GSAP/ScrollDirector.
- **Project Filters & Cards (`ProjectsSection.jsx`)**: `layout` + `AnimatePresence mode="popLayout"` (`FILTER_LAYOUT_SPRING`) with stable `project.id || project.slug` keys; triggers `remeasure()` after layout settles.
- **Project Image Crossfades (`ProjectImage.jsx`)**: Pre-decodes incoming image via `img.decode()` while keeping the reserved `aspect-[16/10]` container stable, then crossfades opacity via `AnimatePresence` (`IMAGE_CROSSFADE`).
- **Project Modal (`ProjectModal.jsx`)**: `AnimatePresence` backdrop fade and dialog spring (`MODAL_TRANSITION`) with Escape-key and click-outside dismissal.
