# COMMITCRAFT — Engineering Beyond the Interface: Final Redesign Report

**Date:** 2026-11-28  
**Scope:** Complete professional UI/UX redesign inside `portfolio/` while preserving all backend APIs, SQLite database persistence, GitHub sync, and admin-controlled project selection.

---

## 1. Skills Applied & File Paths

- **UI/UX Pro Max** (`/Users/harshkoli/.gemini/config/skills/ui-ux-pro-max/SKILL.md` + `scripts/search.py`): Generated dark OLED design guidance, 4.5:1+ contrast, `>= 44px` touch targets, `tabular-nums`, no emoji icons, visible `:focus-visible` states.
- **Anthropic Frontend Design** (`/Users/harshkoli/.gemini/config/skills/frontend-design/SKILL.md`): Eliminated generic card-grid and template chrome; gave each major section a distinct editorial composition (split hero, alternating case studies, editorial PR listing, technical directory table, timeline).
- **Vercel React Best Practices** (`/Users/harshkoli/.gemini/config/skills/vercel-react-best-practices/SKILL.md`): `React.lazy` code-splitting for `WorldCanvas`, passive scroll listeners, zero per-frame React state updates during scroll.
- **Web Design Guidelines** (`/Users/harshkoli/.gemini/config/skills/web-design-guidelines/SKILL.md`): Skip link, semantic `<header>` / `<main>` / `<section>` / `<footer>` landmarks, `aria-expanded`, native `<dialog>` focus containment, `prefers-reduced-motion` support.
- **Three.js & React Three Fiber Skills** (`/Users/harshkoli/.gemini/config/skills/threejs-*/SKILL.md`): `InstancedMesh` batching (`VoxelBatch`), `THREE.CatmullRomCurve3` damped scroll camera, adaptive DPR, hidden/offscreen `frameloop="never"`, WebGL fallback.

---

## 2. Design System & Typography

- **Palette (`portfolio/src/index.css`)**:
  - Background: `#09090B` | Secondary: `#101113` | Surface: `#151719` | Border: `#272A2D`
  - Text: `#F4F4F5` (primary), `#A1A1AA` (secondary), `#85858E` (muted)
  - Signature Accents: `#9ACB8C` (natural green) and `#D5B783` (warm gold)
- **Typography (`portfolio/index.html`, `portfolio/src/index.css`)**:
  - **Space Grotesk** for headings (`-0.028em` to `-0.035em` tracking)
  - **Inter** for body copy (`1.65` line-height, `65ch` max paragraph width)
  - **IBM Plex Mono** for technical metadata (`tabular-nums`)
  - Pixel fonts removed from all headings, navigation, body copy, and project descriptions.

---

## 3. Files Modified

- `portfolio/index.html` — Updated fonts (`Space Grotesk`, `Inter`, `IBM Plex Mono`), `#09090B` theme color, and SEO metadata.
- `portfolio/src/index.css` — Replaced prior theme tokens with `#09090B` / `#101113` / `#151719` / `#272A2D` design system, clean layout rules, and responsive breakpoints.
- `portfolio/src/App.jsx` — Default `'night'` lighting for `#09090B` integration, clean Engineering Notes (`#archives`) section, preserved `scrollProgressRef` and independent API loading.
- `portfolio/src/components/MinecraftHUD.jsx` — Minimal sticky navigation (`About`, `Work`, `Open Source`, `Skills`, `Blog`, `Contact`, `Resume ↗`) + responsive mobile drawer.
- `portfolio/src/components/Hero.jsx` — Split hero (`"Building software. Engineering experiences."`) with `Explore My Work`, `GitHub`, `Resume`, LinkedIn, and `Explore 3D World` alongside the Three.js `FieldStation`.
- `portfolio/src/components/Projects.jsx` & `portfolio/src/components/ProjectModal.jsx` — Alternating large editorial case studies (`01`, `02`, ...) for all published projects, `onError` image fallback, and clean modal.
- `portfolio/src/components/OpenSourceSection.jsx` — Editorial PR repository listing with `Merged`/`Open` status pills and direct GitHub PR links.
- `portfolio/src/components/SkillsRadar.jsx` — Clean Technical Directory (`Languages`, `Frontend`, `Backend`, `Databases`, `Infrastructure`, `Developer Tools`).
- `portfolio/src/components/AboutSection.jsx` & `portfolio/src/components/ExperienceTimeline.jsx` — Editorial biography, education list, and vertical engineering timeline.
- `portfolio/src/components/EducationAchievements.jsx`, `portfolio/src/components/ContactSection.jsx`, `portfolio/src/components/Footer.jsx`, `portfolio/src/components/TerminalConsole.jsx` — Restrained `#09090B` / `#151719` / `#272A2D` engineering UI.
- `portfolio/src/components/three/SceneExperience.jsx` & `portfolio/src/components/three/WorldCanvas.jsx` — `#09090B` fog & lighting harmony, plus `ResizeObserver` fix on `#hero` + `.spawn-window` so mobile 3D positioning never overlaps hero copy.

---

## 4. UI Bugs Discovered & Fixed

1. **Mobile 3D Canvas Overlap on Hero (`390×844`)**: `.world-viewport` had `position: relative; margin-top: -320px;` in the `@media (max-width: 960px)` rule while `WorldCanvas.jsx` applied inline `top`/`left` from `.spawn-window`. Removed the conflicting mobile `position: relative` override and observed `#hero` alongside `.spawn-window` in `ResizeObserver` so the 3D canvas always sits cleanly in `.spawn-window` below the hero text.
2. **Broken Project Cover Image (`Campus-OS`)**: Added `onError` state fallback to render a clean `Code2` architectural placeholder instead of a broken `<img>` icon.

---

## 5. Verification & Screenshots

- **Screenshots saved to `screenshots/professional-redesign/`**:
  - `before_desktop_1440.png`, `before_mobile_390.png`
  - `after_hero_1440.png`, `after_projects_1440.png`, `after_skills_1440.png`, `after_mobile.png`
- **Browser Console**: Verified **0 console errors** on `http://localhost:5173/` via Chrome DevTools MCP.
- **Responsive Overflow**: Verified `scrollWidth <= innerWidth` (`overflow: false`) on desktop (`1440px`) and mobile (`390px`).
- **Unit Tests (`cd portfolio && node --test tests/project-world.test.js`)**: **5/5 passed**.
- **Production Build (`cd portfolio && npm run build`)**: **Succeeded** (`index.css` 18.22 kB gzipped, `index.js` 85.50 kB gzipped, lazy `WorldCanvas.js` 261.82 kB gzipped).
- **GitHub & Admin Integration**: Live `GET /api/projects?published_only=true`, `GET /api/profile`, `GET /api/open-source`, and `GET /api/content/public` verified rendering live projects (`Weatherwise`, `Classical Philosophy RAG`, `Campus-OS`, `Smartplate-AI`, etc.) and CNCF OpenTelemetry PRs.
