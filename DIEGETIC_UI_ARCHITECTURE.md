# Diegetic UI Architecture (`DIEGETIC_UI_ARCHITECTURE.md`)

## Spatial Anchoring (`@react-three/drei` `<Html transform>`)
- Every desktop interface (`AboutInterface`, `ProjectExplorer`, `SkillsExplorer`, `ContributionExplorer`, `BlogReader`, `ContactInterface` in `portfolio/src/components/interfaces/StudioInterfaces.jsx`) is mounted inside `<Html transform>` as a child of its physical 3D object (`UnifiedDeveloperStudio.jsx`), inheriting its exact 3D position, rotation, and perspective.
- **Zero Floating Cards on Desktop**: `App.jsx` renders `pointer-events-none` scroll anchor sections on `lg+` viewports so pointer interactions pass straight to the 3D `<Html transform>` screens while preserving native window scrolling.
- **Accessible Mobile & Fallback Mode**: On `< 1024px` (`lg:hidden`) and when WebGL is unavailable (`TownFallback.jsx`), the same portfolio data renders as clean, full-width semantic HTML sections.
