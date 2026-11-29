# Portfolio V6 — Final Report

## 1. Summary of Rebuild
The public-facing portfolio in `portfolio/` was rebuilt from the ground up as **The Developer Studio**, replacing the previous dark `#0D0F0E` implementation (which was backed up to `portfolio/.backup-v4/`).

### Key Implemented Changes
- **Warm Daylight Design System** (`portfolio/src/styles/tokens.css`, `portfolio/src/index.css`, `portfolio/index.html`):
  - Cream canvas (`#F6EEE3`), warm sand (`#E8DCCB`), paper white (`#FCF8F2`), charcoal ink (`#27271F`), studio orange (`#FF8800`), royal blue (`#253D80`), sunshine yellow (`#F9D65C`), leaf green (`#91C943`), and sky blue (`#9BC9E1`).
  - Typography: `Bricolage Grotesque` (display), `DM Sans` (body), `IBM Plex Mono` (metadata).
- **Stylized 3D Developer Studio** (`portfolio/src/components/studio/`):
  - `DeveloperCharacter.jsx`: Stylized seated developer character with subtle procedural breathing and typing motion.
  - `Workspace.jsx` & `StudioTextures.js`: Rounded desk, chair, dual monitors with procedural code & OpenTelemetry trace screens, mechanical keyboard, desk lamp, plants, bookshelf, framed posters, cork noticeboard, and woven rug.
  - `CameraRig.jsx` & `StudioScene.jsx`: GSAP `ScrollTrigger`-driven `CatmullRomCurve3` camera storytelling across Chapters 01–05, WebGL context-loss fallback (`StudioFallback.jsx`), `prefers-reduced-motion`, and hidden-tab `frameloop="never"`.
- **Live Backend Integration** (`portfolio/src/App.jsx`, `portfolio/src/components/sections/`):
  - `HeroSection.jsx`: Displays `Harsh Koli`, truthful role (`Developer & Open Source Contributor`), bio, location, and CTAs (`View My Work`, `GitHub`, `Resume`).
  - `ProjectsSection.jsx` & `ProjectModal.jsx`: Fetches live published projects via `getPublishedProjects()`, supports category filtering, and opens a keyboard-accessible detail modal.
  - `SkillsSection.jsx`, `OpenSourceSection.jsx`, and `AboutBlogContactSection.jsx`: Categorized toolkit, live `getOpenSourceData()` feed, honest Blog empty/ready state, and Contact form wired to `postContactMessage()`.

## 2. Verification Results
- **Production Build (`npm run build` in `portfolio/`)**: Passed with exit code `0` (`dist/index.html`, `dist/assets/index-DasptY_E.css`, `dist/assets/index-BP7-FI34.js` built in `2.96s`).
- **Live Servers**: `http://localhost:5173/` returned `HTTP 200`; `http://127.0.0.1:5000/api/projects` returned `API 200`.
- **Browser Visual QA**: Not completed in this session because Chrome remote debugging was unavailable (`DevToolsActivePort` not found at `/Users/harshkoli/Library/Application Support/Google/Chrome/DevToolsActivePort`). Once Chrome remote debugging is enabled, run a browser pass to capture screenshots into `screenshots/v6/` and verify responsive viewports visually.
