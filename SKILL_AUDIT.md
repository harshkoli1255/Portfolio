# COMMITCRAFT — AGENT SKILL AUDIT REPORT

**Date**: 2026-11-28  
**Project**: Harsh Koli Portfolio (`Potfolio/`)

---

## 1. Installed & Verified Skills

All required design, Three.js, React, and accessibility skills were verified and installed into `~/.agents/skills/` and `~/.gemini/config/skills/` via `npx skills add`:

| Skill Name | Status | Location | Primary Purpose | Applied Areas |
| :--- | :--- | :--- | :--- | :--- |
| **ui-ux-pro-max** | Installed | `~/.agents/skills/ui-ux-pro-max/SKILL.md` | Design tokens, contrast, touch targets (`>= 44px`), tabular numbers, UX heuristics | `index.css`, `MinecraftHUD.jsx`, `MinecraftHotbar.jsx`, `Projects.jsx` |
| **frontend-design** | Installed | `~/.agents/skills/frontend-design/SKILL.md` | Distinctive artistic direction, grounding in subject matter, avoiding generic AI tells | `Hero.jsx`, `AboutSection.jsx`, overall CommitCraft world-building |
| **threejs-fundamentals** | Installed | `~/.agents/skills/threejs-fundamentals/SKILL.md` | Scene, fog, cameras, renderer tone mapping, resize, cleanup | `WorldCanvas.jsx`, `SceneExperience.jsx` |
| **threejs-geometry** | Installed | `~/.agents/skills/threejs-geometry/SKILL.md` | Procedural voxel shapes, `InstancedMesh`, merged/shared geometry | `VoxelTerrain.jsx`, `LivingProjectStructures.jsx`, `FloatingSculptures.jsx` |
| **threejs-materials** | Installed | `~/.agents/skills/threejs-materials/SKILL.md` | PBR materials, emissive crystals, water transparency | `VoxelTerrain.jsx`, `LivingProjectStructures.jsx` |
| **threejs-lighting** | Installed | `~/.agents/skills/threejs-lighting/SKILL.md` | Day/Night directional sunlight, moonlight, hemisphere fill, point lights, shadow maps | `SceneExperience.jsx` |
| **threejs-animation** | Installed | `~/.agents/skills/threejs-animation/SKILL.md` | Procedural water flow, cloud drift, floating islands, breathing avatar | `SceneExperience.jsx`, `DeveloperCharacter.jsx`, `VoxelTerrain.jsx` |
| **threejs-interaction** | Installed | `~/.agents/skills/threejs-interaction/SKILL.md` | Click-to-travel, keyboard WASD/Arrows navigation, raycast hover | `ExploreWorldControls.jsx`, `LivingProjectStructures.jsx` |
| **threejs-shaders** | Installed | `~/.agents/skills/threejs-shaders/SKILL.md` | Procedural animated water/portal shimmer | `VoxelTerrain.jsx` |
| **threejs-textures** | Installed | `~/.agents/skills/threejs-textures/SKILL.md` | Procedural canvas textures and color spaces (`SRGBColorSpace`) | `VoxelTerrain.jsx` |
| **threejs-react-three-fiber** | Installed | `~/.agents/skills/threejs-react-three-fiber/SKILL.md` | R3F `<Canvas>`, `shadows="percentage"`, adaptive `dpr`, `useFrame` | `WorldCanvas.jsx`, `SceneExperience.jsx` |
| **threejs-performance** | Installed | `~/.agents/skills/threejs-performance/SKILL.md` | Draw-call reduction via `InstancedMesh`, quality tiers, hidden-tab pause | `WorldCanvas.jsx`, `VoxelTerrain.jsx` |
| **vercel-react-best-practices** | Installed | `~/.agents/skills/vercel-react-best-practices/SKILL.md` | `React.lazy` code-splitting for 3D canvas, `Promise.all` fetching, passive listeners | `App.jsx`, `CraftingTable.jsx` |
| **web-design-guidelines** | Installed | `~/.agents/skills/web-design-guidelines/SKILL.md` | Accessibility, skip links, `:focus-visible`, `scroll-margin-top`, `text-wrap: balance`, forms | `index.css`, `App.jsx`, `ContactSection.jsx`, `ProjectModal.jsx` |

> **Note**: `threejs-postprocessing` was omitted from runtime passes to preserve 60fps mobile/laptop performance and low GPU thermal load, per §19 Performance Requirements ("Limited postprocessing").
