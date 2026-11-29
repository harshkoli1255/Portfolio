# Tiny Tech Town — Phase 01 Audit & Backup

## Backup Created
- Source backed up to `/Users/harshkoli/MIRAI_WEBDEV/Potfolio/.backup/portfolio-pre-tiny-tech-town/` (`portfolio/src` and `portfolio/index.html`).
- All existing uncommitted changes, `backend/`, `admin/`, database records, and environment configurations were preserved without destructive Git commands.

## Existing Data Flow & API Contracts (Preserved)
1. `GET /api/profile` -> returns `{ profile, skills, experiences }` (Harsh Koli, email `harsh@mirai.dev`, GitHub `harshkoli1255`, resume PDF URL).
2. `GET /api/projects?published_only=true` -> returns 6 admin-selected published projects (`Weatherwise`, `Classical Philosophy RAG`, `Campus-OS`, `Smartplate-AI`, `JioFiberCLI`, `FitFuel`) with `id`, `github_id`, `slug`, `category`, `tags`, `cover_image`, `github_url`, `live_url`, `order_index`, `featured`.
3. `GET /api/open-source` -> returns `{ contributions, stats }` with 3 OpenTelemetry PRs (`52869` merged, `7265` open, `53433` open).
4. `GET /api/content/public` -> returns `{ profile, skills, experiences, education, achievements, hackathons, certifications, settings }`.
5. `POST /api/messages` -> contact form submission endpoint.

## Baseline Inspection Findings
- Baseline screenshots captured at `screenshots/tiny-tech-town/before/desktop-hero-1440.png` and `mobile-hero-390.png`.
- Console errors on baseline: 0.
- Existing unit tests (`data-normalizers.test.js`, `project-world.test.js`, `scroll-director.test.js`): 16/16 passing.
- Visual issues in previous implementation to replace:
  - Dark `#0B101E` / `#12101A` aesthetic with generic dark glass card on mobile hero.
  - Disconnected chapter scenes (`HeroStudio`, `AboutCorner`, etc.) separated along Z-axis with fog rather than one cohesive miniature architectural town.
  - Project buildings were simple primitive blocks rather than handcrafted stylized town architecture.
