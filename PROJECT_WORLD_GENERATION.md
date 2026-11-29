# Living Project Town (`PROJECT_WORLD_GENERATION.md`)

## Preserved Data Flow
`GitHub repositories -> Backend API (/api/projects?published_only=true) -> Admin dashboard selection & order_index -> Public Portfolio -> projectWorld.js -> ProjectBuilding.jsx`

## Deterministic Mapping (`portfolio/src/utils/projectWorld.js`)
- `stableSeed(project)` hashes `github_id ?? id ?? slug ?? title` using FNV-1a so each project retains a consistent architectural identity across reloads.
- `getStructureArchetype(project)` classifies genuine `category`, `tags`, and `language` metadata into:
  - `Research lab` (AI / ML / RAG / Vision / Gemini) — glass observatory dome & antenna
  - `Data vault` (Database / SQL / PostgreSQL / SQLite / Storage)
  - `Workshop` (Tools / CLI / Utility)
  - `Server tower` (Backend / Systems / Go / Distributed) — stepped turret
  - `Web pavilion` (Web / React / Next.js / Full-Stack)
  - `Project outpost` (neutral fallback when category metadata is absent)
- `projectStructure(project, index)` assigns deterministic Avenue coordinates (`[-2.4..6.15, 0, -3.1..-6.1]`) respecting admin `order_index`.
- Clicking any 3D `ProjectBuilding` or HTML project card opens the same accessible `ProjectModal`.
