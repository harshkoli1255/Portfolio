# Portfolio V7 — Final Report

## 1. Architectural & Visual Upgrades
- **7-Chapter Scroll Architecture** (`portfolio/src/experience/ChapterRegistry.js`, `ExperienceCanvas.jsx`, `CameraRig.jsx`, `App.jsx`):
  - Replaced the single static room with 7 distinct 3D environments (`HeroStudio`, `AboutCorner`, `ProjectGallery`, `SkillsWorkshop`, `OpenSourceWorld`, `DeveloperLibrary`, `ContactScene`), mounting only the active chapter's 3D environment.
  - Synchronized HTML background, Three.js `scene.background`, `fog`, camera position/target, and lighting across all 7 chapters (`#F6EEE3`, `#F8DFD0`, `#E8E2FA`, `#DDECF7`, `#DCEEDC`, `#F8EBC1`, `#F5D7B8`) using section-bound GSAP `ScrollTrigger` instances and `ScrollTrigger.refresh()`.
- **Clean Editorial UI** (`HeroSection.jsx`, `AboutSection.jsx`, `ProjectsSection.jsx`, `SkillsSection.jsx`, `OpenSourceSection.jsx`, `BlogSection.jsx`, `ContactSection.jsx`, `Navbar.jsx`):
  - Removed the frosted card and decorative badges from the Hero, placing `Harsh Koli` typography directly on `#F6EEE3` with 1 primary CTA (`View My Work`) and secondary `GitHub` link, and moved `Resume` into the minimal top navbar.
  - Removed duplicate `Ch. 0X` header badge; synchronized active navigation state and subtle desktop chapter dots (`ScrollChapterNav.jsx`) to `ChapterRegistry`.
- **Root-Cause Data Fixes** (`portfolio/src/utils/dataNormalizers.js`, `portfolio/src/components/projects/ProjectImage.jsx`):
  - Fixed repeated/empty Skills cards by normalizing the flat `/api/content/public` `skills` array by `category` and deduplicating items.
  - Fixed Project categories to use backend `project.category` (`Uncategorized` fallback) and added `<ProjectImage />` with reserved `aspect-[16/10]` and non-looping error fallback.
  - Fixed Open Source PR links (`pr_url`, `pr_number`) and added distinct semantic badges for `merged`, `open`, and `closed`.
  - Replaced developer-facing Blog status text with a clean editorial empty state when `blogs` is absent.

## 2. Verification & Test Results
- **Unit & Regression Tests (`node --test tests/*.test.js` in `portfolio/`)**: **14 / 14 passed** (9 new data-normalizer tests + 5 existing `project-world.test.js` tests).
- **Production Build (`npm run build` in `portfolio/`)**: Exited `0` (`dist/` built in `2.79s`).
- **Headless Chrome Screenshots**: Captured in `screenshots/v7/desktop/`, `screenshots/v7/tablet/`, `screenshots/v7/mobile/`, and `screenshots/v7/after/` (`hero-1440.png`, `hero-768.png`, `hero-375.png`, `hero-320.png`). Desktop (`1440px`) and tablet (`768px`) visually verified; note that macOS Chrome `--window-size=375,812` without CDP device emulation clamps minimum desktop window width (~500px), and `DevToolsActivePort` was unavailable for interactive scroll-capture via `chrome-devtools-mcp`.
