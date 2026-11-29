# Quick View Architecture (`QUICK_VIEW_ARCHITECTURE.md`)

## Dual-Mode Portfolio Architecture
Visitors can switch seamlessly between **Explore Town** (the 3D interactive miniature town) and **Quick View** (a direct, conventional portfolio layout) from the top navigation bar (`Navbar.jsx`).

- **Shared Data & Components**: Both modes render the exact same React section components (`AboutSection`, `ProjectsSection`, `SkillsSection`, `OpenSourceSection`, `BlogSection`, `ContactSection`, `ProjectModal`) and share a single data-fetch lifecycle in `App.jsx`.
- **State Preservation**: Switching modes preserves `selectedProject`, `activeSkillCategory`, and `mailSent`.
- **Accessibility & Fallback**: Quick View eliminates 3D travel overhead for recruiters, keyboard-only users, and reduced-motion or non-WebGL environments.
