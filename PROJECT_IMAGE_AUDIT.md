# Project Image Audit — Tiny Tech Town V8.1

## Summary
Replaced simulated/placeholder project cards with **genuine application screenshots** captured directly from verified live deployments, while preserving admin dashboard image management (`cover_image` in SQLite `projects`). Projects without a live web deployment or repository screenshot use an honest `"Preview unavailable"` state.

---

## Per-Project Image Audit

| # | Project | GitHub Repo | Live Deployment | Screenshot Source | Status |
|---|---|---|---|---|---|
| 1 | **Attendify** | `harshkolicool/Attendify` | `https://attendify-z5j5.onrender.com/` | Captured from live deployment (`/projects/attendify.png`) | Genuine screenshot loaded |
| 2 | **VivaAI** | `harshkoli1255/VivaAI` | `https://viva-ai-delta.vercel.app/` (Student) / `https://viva-ai-8asv.vercel.app/` (Faculty) | Captured from both live portals (`/projects/viva-ai.png`, `/projects/viva-ai-faculty.png`) | Genuine gallery (`Student` / `Faculty` toggle) |
| 3 | **MERN-AUTH** | `harshkoli1255/MERN-AUTH` | `https://mern-auth-1-6zr1.onrender.com/` | Captured from live deployment (`/projects/mern-auth.png`) | Genuine screenshot loaded |
| 4 | **Airbnb** | `harshkoli1255/Airbnb` | `https://airbnb-zacb.onrender.com/listings` | Captured from live deployment (`/projects/airbnb.png`) | Genuine screenshot loaded |
| 5 | **Quiz-APP** | `harshkoli1255/Quiz-APP` | `https://quiz-app-rsnx.onrender.com/` | Captured from live deployment (`/projects/quiz-app.png`) | Genuine screenshot loaded |
| 6 | **JioFiberCLI** | `harshkoli1255/JioFiberCLI` | None (Python CLI tool) | No images in repository | Honest `"Preview unavailable"` state + optional `"Try Interactive Demo"` |
| 7 | **APP** | `harshfi/APP` | None (`404` on public GitHub API) | No accessible repository or live app | Honest `"Preview unavailable"` state |

---

## Projects Still Requiring Screenshots (Optional)
- **JioFiberCLI**: A terminal screenshot showing actual CLI output on your router can be uploaded anytime via the Admin Dashboard (`cover_image`).
- **APP** (`harshfi/APP`): Upload an application screenshot via the Admin Dashboard once the repository/app is accessible.
