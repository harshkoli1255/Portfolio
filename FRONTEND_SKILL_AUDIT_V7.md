# Frontend Skill Audit — Portfolio V7

## Skill Discovery Mechanism
Skills in this environment are discovered from `/Users/harshkoli/.gemini/config/skills/` and `/Users/harshkoli/.agents/skills/`. All required frontend and Three.js skills are installed locally.

| Skill | Source Repo | Status | Local `SKILL.md` Path | Applied Phases & Files |
|---|---|---|---|---|
| **Anthropic Frontend Design** | `anthropics/skills` | Installed | `/Users/harshkoli/.gemini/config/skills/frontend-design/SKILL.md` | Phases 03–06, 10: Warm editorial composition, no generic glass cards, 7 distinct chapter palettes |
| **UI/UX Pro Max** | `nextlevelbuilder/ui-ux-pro-max-skill` | Installed | `/Users/harshkoli/.agents/skills/ui-ux-pro-max/SKILL.md` | Phases 04, 12–13: Design system generator (`search.py`), 4.5:1+ contrast, reduced motion |
| **Three.js Skills** (`fundamentals`, `geometry`, `materials`, `lighting`, `textures`, `animation`, `interaction`, `performance`, `react-three-fiber`) | `CloudAI-X/threejs-skills` | Installed | `/Users/harshkoli/.gemini/config/skills/threejs-*/SKILL.md` | Phases 05–07, 11, 13: `ChapterRegistry`, `CatmullRomCurve3`, `RoundedBoxGeometry`, `shadows="percentage"`, `dpr={[1,2]}` |
| **Vercel React Best Practices** | `vercel-labs/agent-skills` | Installed | `/Users/harshkoli/.gemini/config/skills/vercel-react-best-practices/SKILL.md` | Phases 05, 09, 13: `Promise.allSettled`, normalized state, zero per-frame React state updates |
| **Vercel Web Design Guidelines** | `vercel-labs/agent-skills` | Installed | `/Users/harshkoli/.gemini/config/skills/web-design-guidelines/SKILL.md` | Phases 08, 12–13: Semantic landmarks, `scroll-margin-top`, accessible forms & modals |
| **Anthropic Web App Testing** | `anthropics/skills` | Not installed locally | N/A | Replaced with local Chrome / Node regression test suite (`portfolio/tests/`) + `npm run build` |
| **Anthropic Canvas Design** | `anthropics/skills` | Not installed locally | N/A | Procedural `<canvas>` textures in `StudioTextures.js` |
