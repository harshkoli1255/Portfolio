# Quick View Audit (`QUICK_VIEW_AUDIT.md`)

## Issues Identified in V7 Quick View
1. **Inherited Immersive Spacing**: Reused `AboutSection`, `ProjectsSection`, `SkillsSection`, `OpenSourceSection`, `BlogSection`, and `ContactSection` directly, inheriting `py-24 sm:py-32` gaps and `lg:col-span-5` empty 3D stage spacers (causing `ContactSection` to sit pushed to the right half of the viewport).
2. **Missing Standalone Hero**: Quick View opened directly with an About card instead of a personal hero (`"Hi, I'm Harsh Koli."`).
3. **Duplicated Featured Project**: `Weatherwise` appeared both in the Featured Project spotlight and again in the regular project grid below it under `All`.
4. **Repetitive Card Chrome**: Every section was wrapped in `.town-surface` rounded cards instead of editorial typography and whitespace.
5. **Mode Isolation**: `ExperienceCanvas` was eagerly imported in `App.jsx`. Lazy-loading `ExperienceCanvas` ensures Quick View avoids initializing Three.js when browsing conventionally.
