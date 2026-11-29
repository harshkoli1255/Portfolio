# DESIGN_SKILLS_APPLICATION_REPORT — harsh.world Studio V3

## 1. Skills Discovered & Read
- **`ui-ux-pro-max`** (`/Users/harshkoli/.gemini/config/skills/ui-ux-pro-max/SKILL.md`): Executed `scripts/search.py "saas admin dashboard cms productivity dark mode" --design-system -p "harsh.world Studio"`. Applied SVG-only icon rules (removed emojis/sparkles), `cursor-pointer` on interactive controls, 4.5:1+ contrast checks (fixing dark-mode primary button text to `#0B1120` on `#8BAAF5`), `prefers-reduced-motion`, and responsive checks from `320px` to `2560px`.
- **`frontend-design`** (`/Users/harshkoli/.gemini/config/skills/frontend-design/SKILL.md`): Removed ALL-CAPS monospace labels, removed sparkle icons, removed arbitrary skill percentage badges, and adopted plain active-voice copy (`Save Profile`, `Publish Project`, `Save Draft`).
- **`vercel-react-best-practices`** (`/Users/harshkoli/.gemini/config/skills/vercel-react-best-practices/SKILL.md`): Used `useMemo` for derived filtered lists, categories, and stats in `OpenSourceManager.jsx`, `GitHubImporter.jsx`, and `CMSManager.jsx`, and `loading="lazy"` on thumbnails.
- **`web-design-guidelines`** (`/Users/harshkoli/.gemini/config/skills/web-design-guidelines/SKILL.md` + `references/command.md`): Applied `aria-label` on icon-only buttons, `htmlFor` label associations, `aria-hidden="true"` on decorative icons, `:focus-visible` ring styling (`.studio-focus`), `tabular-nums` for metrics, `…` in placeholders/loading states, and unsaved-changes confirmation in `ProjectEditorModal.jsx`.

## 2. Unavailable Skills & Documented Alternatives
- `canvas-design` and `webapp-testing` were not present in the local installed `<skills>` list. Their roles were fulfilled using `ui-ux-pro-max` + `frontend-design` for visual composition and `playwright-core` with headless Google Chrome for automated browser, theme, responsive, and screenshot verification.
