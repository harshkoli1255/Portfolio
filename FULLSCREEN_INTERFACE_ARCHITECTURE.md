# Tiny Tech Town V6.1 — Fullscreen Physical Interface Architecture (`FULLSCREEN_INTERFACE_ARCHITECTURE.md`)

## 1. Large Physical Displays (`LargePhysicalScreen.jsx`)
Every dedicated building (`DedicatedBuildings.jsx`) houses a `3.16m × 1.88m` architectural display (`2.98m × 1.70m` inner screen) with building-specific framing (wooden biography wall, widescreen studio monitor with stand, workshop control panel, noticeboard, library lectern, post office writing slate) and a procedural `CanvasTexture` UI preview visible during room entry and approach.

## 2. Exact Surface Projection Handoff (`projectDisplayScreenBounds` + `FocusedSectionOverlay.jsx`)
Upon arrival (`arrivedChapter === 1..6`), `CameraRig.jsx` projects the 4 corners of the 3D display's inner screen into 2D viewport pixel bounds (`left, top, width, height`) via `projectDisplayScreenBounds`.
`FocusedSectionOverlay.jsx` mounts directly inside those exact projected bounds with a `280ms` Framer Motion crossfade (`AnimatePresence`), preserving the 3D physical bezel around the high-resolution interactive React interface:
- **Developer Cottage (`AboutSection.jsx`)**: 2-column Biography Wall with interactive room-object highlights, Education & Foundations, Technical Interests, Experience & Highlights, and live project/OSS counts.
- **Software Studio (`ProjectsSection.jsx`)**: Full-size Project Explorer with category filters, screenshots, tech tags, GitHub/Live links, and `ProjectModal`.
- **Engineering Workshop (`SkillsSection.jsx`)**: Technical Directory with deduplicated categories and category icons.
- **Collaboration HQ (`OpenSourceSection.jsx`)**: Structured OpenTelemetry contribution timeline with PR statuses and direct GitHub links.
- **Town Library (`BlogSection.jsx`)**: Clean reading surface wired to published blog data.
- **Town Post Office (`ContactSection.jsx`)**: Full-size letter-writing form with validation, loading/error/success states, and envelope animation on confirmed submission.
- **Restore/Inspect Control**: `"View 3D Room"` minimizes the HTML surface to reveal the 3D physical screen; `"Open ..."` restores it.
