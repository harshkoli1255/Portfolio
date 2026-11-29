# UI Audit V4 — Baseline Inspection

**Date:** 2026-11-28  
**Baseline Screenshots:** `screenshots/v4/before/home_1440.png`, `work_1440.png`, `about_1440.png`

| # | Route | Component | Issue & Root Cause | Severity | Proposed Solution |
| :--- | :--- | :--- | :--- | :--- | :--- |
| 1 | `/` | `StudioScene.jsx` | Oversized blue `TorusKnot` + bright orbital rings + colorful particles dominate the Hero and distract from text. | **Critical** | Replace with **Concept A — Connected Systems**: restrained architectural nodes & edges in `#A8C5AD` / `#D1BA96` / `#292E2A` inside a contained right-column viewport on `/`. |
| 2 | `/work`, `/about`, `/skills` | `WorldCanvas.jsx` | Same 3D sculpture renders behind content-heavy pages, bleeding through cards and text. | **Critical** | Restrict active 3D rendering to `/` (Home) so `/work`, `/about`, `/open-source`, `/skills`, `/blog`, `/contact` remain calm, solid, and effortless to read. |
| 3 | `/` | `Hero.jsx` | Generic rainbow gradient headline (`Engineering experiences.`) overshadows Harsh Koli's actual name; `profile.tagline` displays `"Principal Engineer & Systems Architect"`. | **High** | Make **Harsh Koli** the prominent `<h1>` display identity, use `Software Developer & Open Source Contributor`, remove gradient text, and state specific engineering focus. |
| 4 | `/work` | `Projects.jsx` | Category filter pills sit awkwardly beside the title and wrap to two uneven rows; transparent/translucent cards let 3D canvas show through; broken `Campus-OS` image shows generic code icon. | **High** | Stack category filters cleanly beneath the heading with horizontal scroll on mobile; use solid `#161917` surfaces with `#292E2A` borders; design a clean typographic fallback card for missing screenshots. |
| 5 | All | `index.css` | Multi-hue aurora gradients and cyan/violet/amber/coral clashes create a SaaS template feel. | **High** | Unify around the restrained neutral Editorial Engineering palette (`#0D0F0E`, `#111411`, `#161917`, `#292E2A`, `#F4F5F2`, `#A1AAA3`, `#7D877F`, `#A8C5AD`, `#D1BA96`). |
