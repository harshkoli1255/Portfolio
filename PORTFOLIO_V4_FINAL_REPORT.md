# Portfolio V4 — Final Redesign Report

**Date:** 2026-11-28  
**Direction:** Editorial Engineering Portfolio (`#0D0F0E` / `#111411` / `#161917` / `#292E2A`, `#A8C5AD` sage & `#D1BA96` warm stone accents, `Space Grotesk` + `Inter` + `IBM Plex Mono`).

## Summary of V4 Improvements
- **Phases 01–03 (Skills, Audit & Design System)**: Verified all installed skills (`FRONTEND_SKILL_AUDIT.md`), captured V4 baseline screenshots (`screenshots/v4/before/`), documented defects (`UI_AUDIT_V4.md`), and established unified tokens (`DESIGN_SYSTEM_V4.md`).
- **Phase 04 (Navigation & Hero)**: Minimal sticky header (`Home`, `About`, `Work`, `Open Source`, `Skills`, `Blog`, `Contact`, `Resume ↗`) with active route underline; asymmetric two-column Hero highlighting **Harsh Koli**, truthful role (`Developer & Open Source Contributor`), `View My Work`, `GitHub`, and contained 3D viewport.
- **Phase 05 (Three.js Connected Systems)**: Replaced the oversized blue TorusKnot, orbital rings, and colorful particles with **Concept A — Connected Systems** (`ConnectedSystems.jsx`), using `InstancedMesh` matte-stone/sage nodes and `LineSegments` edges contained to `/` Hero with `IntersectionObserver` + visibility `frameloop="never"` pausing and WebGL fallback.
- **Phases 06–07 (Work & Remaining Pages)**: Fixed Work page header & category filter placement (`Projects.jsx`), enforced `16:10` aspect ratio with clean typographic fallback for missing screenshots (`Campus-OS`), and unified `AboutSection.jsx`, `OpenSourceSection.jsx`, `SkillsRadar.jsx`, `ExperienceTimeline.jsx`, `EducationAchievements.jsx`, `ContactSection.jsx`, `ProjectModal.jsx`, and `Footer.jsx`.
- **Phases 08–10 (Verification)**: Verified 5/5 unit tests, clean `vite build`, 0 browser console errors, no horizontal overflow, and saved before/after screenshots in `screenshots/v4/`.

## Remaining Limitations
- Admin-uploaded project cover images in the local SQLite DB (`Weatherwise`, `Classical Philosophy RAG`, `Campus-OS`) were preserved untouched per backend protection rules; replacing them with live app screenshots can be done anytime via the admin dashboard (`http://localhost:5174`).
