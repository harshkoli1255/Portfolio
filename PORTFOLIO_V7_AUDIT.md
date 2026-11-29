# Portfolio V7 Visual & Functional Audit (`PORTFOLIO_V7_AUDIT.md`)

## 1. Root Causes Identified
1. **Unsupported / Sample Profile Claims**: `GET /api/profile` and `/api/content/public` return seeded sample records (`Principal Creative Technologist — Mirai Synthesis Labs`, `Staff Full-Stack Architect — Vanguard Dynamics`, `Senior UI & Systems Engineer — Hyperion Interactive`, `San Francisco & Mumbai`, `Institute of Technology`, and a generic Unsplash avatar). These were rendered directly in `AboutSection.jsx`.
2. **Whole-Building Transparency & Camera Obstruction**: `BuildingShell.jsx` faded the entire front facade (`frontMatRefs`) and roof (`roofMatRef`) based on `dist`, making buildings look translucent during approach/exit, and `CatmullRomCurve3` control points curved close to adjacent building roofs/walls between destinations.
3. **Uniform Cream Interfaces & Thick Display Borders**: All 6 buildings used nearly identical `3.16m × 1.88m` displays and similar cream card layouts (`AboutSection` 4-card grid, `SkillsSection` 3-column list, `BlogSection` large empty box).
4. **Navigation & Recruiter UX**: `TownMap.jsx` did not distinguish arrived vs. traveling destinations or support `Escape` key closing; there was no **Quick View** mode for recruiters or explicit `Continue to ...` wayfinding buttons inside focused displays.

## 2. Existing Controls Verified
- `View 3D Room` / `Open ...` toggle works and preserves arrival state.
- `Map` button toggles `TownMap.jsx` and jumps via hash anchors.
- `Resume` link opens the backend-served PDF.
