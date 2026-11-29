# Interactive Component Architecture (`INTERACTIVE_COMPONENT_ARCHITECTURE.md`)

## V7 Component Upgrades
- **About (`AboutSection.jsx`)**: 2-column editorial profile with `HK` monogram fallback, verified links (`GitHub`, `LinkedIn`, `Resume`), accurate `Featured Projects` and `Selected Open Source PRs` counts, and interactive `Engineering Focus` / `Systems & Interests` / `Open Source Journey` tabs.
- **Work (`ProjectsSection.jsx`)**: Featured Project spotlight + 3-column grid + category filters + `ProjectModal` case studies + custom SVG cover fallback.
- **Skills (`SkillsSection.jsx`)**: Interactive Technology Directory with category icons and live project cross-referencing on selection (no invented percentages).
- **Open Source (`OpenSourceSection.jsx`)**: Repository & status filter (`All`, `Merged`, `Open`), timeline rail, expandable PR summaries, and direct PR links.
- **Blog (`BlogSection.jsx`)**: Editorial library layout with stylized open-book illustration and `"I'm preparing my next engineering notes."` + GitHub link when `blogs.length === 0`.
- **Contact (`ContactSection.jsx`)**: Digital letter form with copy-email button, validation, loading/error/success states, and envelope animation on confirmed backend submission.
- **Town Map (`TownMap.jsx`)**: Interactive SVG district map distinguishing arrived vs. traveling destinations, supporting `Escape` key dismissal.
