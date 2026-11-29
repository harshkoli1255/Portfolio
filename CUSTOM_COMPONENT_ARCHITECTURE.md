# Custom Component Architecture — Portfolio V8.1

## 1. Custom Interactive & Motion UI
- `src/components/motion/ScrollIndicator.jsx`: Bottom-center Hero scroll indicator (`"Scroll to explore"` + minimal downward SVG arrow), Framer Motion `1.7s` vertical loop (`5px`), scroll-triggered fade-out (`window.scrollY > 48`), safe-area bottom inset, and `useReducedMotion()` support.
- `src/components/open-source/ContributionNetworkSvg.jsx`: Custom SVG contribution network diagram animated with Framer Motion `pathLength` (`whileInView`) using live normalized PR numbers and semantic status colors.
- `src/components/projects/ProjectImage.jsx`: Pre-decoded `img.decode()` opacity/scale crossfade with reserved `16:10` container and non-looping fallback.
- `src/components/Navbar.jsx`, `src/components/sections/ProjectsSection.jsx`, `src/components/sections/ProjectModal.jsx`: Framer Motion `layoutId`, `layout`, and `AnimatePresence` transitions paired with Emil Kowalski's custom `EASE_OUT` (`[0.23, 1, 0.32, 1]`), `@media (hover: hover)` gating, and `:active` `scale(0.97)` press feedback.

## 2. Procedural 3D Environments (`src/scenes/`)
All 7 environments are pure procedural Three.js / R3F components with zero static decorative background images:
- `HeroStudio` (`DeveloperCharacter` + `Workspace`), `AboutCorner`, `ProjectGallery`, `SkillsWorkshop`, `OpenSourceWorld`, `DeveloperLibrary`, `ContactScene`.
