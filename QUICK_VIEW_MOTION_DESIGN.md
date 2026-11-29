# Quick View V3 Motion Design (`QUICK_VIEW_MOTION_DESIGN.md`)

## Motion Ownership & Timing
- **Quick View**: Powered exclusively by Framer Motion (`MotionConfig reducedMotion="user"`) and CSS transitions — zero GSAP ScrollTrigger instances and zero Three.js initialization.
- **Timing Tokens**:
  - Micro-interactions (buttons, lamp toggle, theme switch): `120–200ms`
  - Content & dialog transitions (Command Palette, timeline tabs, skill reveals, PR summaries): `200–300ms` (`EASE_OUT`)
  - Shared layout & filter transitions (`layoutId="qv-work-filter-pill"`): `FILTER_LAYOUT_SPRING`
  - Scroll progress bar: `useScroll` + `useSpring` (`stiffness: 260, damping: 32`)
