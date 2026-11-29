# Journey Content Audit — Tiny Tech Town V8.3

## Source of Truth
- `portfolio/src/data/journeyData.js` (`JOURNEY_CATEGORIES`, `VERIFIED_TIMELINE_MILESTONES`)
- `portfolio/src/components/sections/JourneySection.jsx` (shared across Explore Town's Hall of Milestones physical display and Quick View)

## Verified Milestones Included
1. **2025 – 2029**: Started Computer Science & Engineering at Mirai School of Technology.
2. **Early 2026**: Full-Stack Web & Authentication Systems (`MERN-AUTH`, `Airbnb`, `Quiz-APP`).
3. **Mid 2026**: Real-Time Presence & AI Voice Systems (`Attendify`, `VivaAI`, `JioFiberCLI`).
4. **Oct 2026**: First Upstream Merges in OpenTelemetry (`#51936`, `#51959`, `#52143`, `#51970`).
5. **Nov 2026**: 7 Merged Collector Contrib PRs & Multi-SDK Work (`#52619`, `#52869`, `#51932`, `opentelemetry-js`, `opentelemetry-python`).

## Hackathons, Awards & Certifications
- Sample/demo database rows (`is_demo = 1` or `[Sample]`) are explicitly filtered out.
- Categories without non-demo admin records display an honest empty state (`"No verified entries published in this category yet."`) until genuine records are added via the Admin Dashboard.
- Existing blog database records and `/api/content/public` blog data remain preserved without deletion.
