# PORTFOLIO DATA FLOW — COMMITCRAFT

This document traces the exact end-to-end data flow across `backend/`, `admin/`, and `portfolio/`.

---

## 1. Architecture & Ports

- **Backend API (`backend/`, port `5000`)**: Express + SQLite (`better-sqlite3`).
- **Admin Dashboard (`admin/`, port `5174`)**: React + Vite + Tailwind v4 + daisyUI 5 (Dim theme).
- **Public Portfolio (`portfolio/`, port `5173`)**: React + Vite + Tailwind v4 + daisyUI 5 + Three.js / React Three Fiber.

---

## 2. GitHub Project Selection & Admin Workflow

```
GitHub API (Backend Octokit / fetch with server-side token)
   │
   ▼  GET /api/github/repos/:username (Admin Auth Required)
Admin Dashboard (admin/)
   │  Admin manually selects repositories to import
   ▼  POST /api/projects/import (Admin Auth Required — imports as draft: published = 0)
SQLite Database (backend/data/portfolio.db)
   │  Admin edits metadata, toggles featured, reorders, publishes
   ▼  PATCH /api/projects/:id/publish (Admin Auth Required — sets published = 1)
Public Portfolio API
   │  GET /api/projects?published_only=true (Returns ONLY published projects, ordered by display_order)
   ▼
Public Portfolio (portfolio/src/services/api.js → getPublishedProjects())
   ├── HTML Project Cards & Recipe Modal (Projects.jsx, ProjectModal.jsx)
   ├── Interactive Crafting Table (SkillsRadar.jsx)
   ├── Developer Terminal (TerminalConsole.jsx)
   └── 3D Living World Structures (LivingProjectStructures.jsx)
```

---

## 3. Public API Contracts (Read-Only for Visitors)

| Endpoint | Consumer | Purpose |
| :--- | :--- | :--- |
| `GET /api/projects?published_only=true` | `getPublishedProjects()` | Fetches only admin-published projects ordered by `display_order`. |
| `GET /api/profile` | `getProfileData()` | Fetches developer profile, social links, resume URL, and experiences. |
| `GET /api/open-source` | `getOpenSourceData()` | Fetches verified CNCF / open-source PR contributions and stats. |
| `GET /api/content/public` | `getPublicContent()` | Fetches public skills, education, achievements, hackathons, certifications. |
| `POST /api/messages` | `postContactMessage(payload)` | Submits visitor contact form messages into the protected admin inbox. |

---

## 4. Security & Privacy Guarantees

- All admin routes (`/api/projects/all`, `/api/messages`, `/api/stats`, `/api/open-source/all`, `/api/github/repos/:username`) require an authenticated HttpOnly session cookie.
- Private GitHub tokens and admin credentials never leave the backend.
- Draft (`published = 0`) projects are never returned by public endpoints.
