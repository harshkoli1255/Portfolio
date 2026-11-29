# Quick View V3 Interaction System (`QUICK_VIEW_INTERACTION_SYSTEM.md`)

## Interactive Architecture
1. **Interactive Hero Workstation (`QuickViewIllustrations.jsx`)**: Cursor-responsive subtle perspective tilt, hover/focus screen activation, and clickable/accessible Desk Lamp toggle (`Lamp On` / `Lamp Off`) illuminating a radial light cone.
2. **Global Command Palette (`CommandPalette.jsx`)**: `Cmd+K` / `Ctrl+K` + Navbar Search button, searching across sections, live projects (opens `ProjectModal`), technologies (scrolls & selects skill), Open Source PRs, GitHub, Resume, Explore Town/Quick View mode switch, and Day/Night theme toggle. Full `ArrowUp`/`ArrowDown`/`Enter`/`Escape` keyboard support and focus restoration.
3. **Day & Night Themes (`index.css`, `App.jsx`)**: `.qv-theme-day` (`#F8F7F0` / `#244C3C`) and `.qv-theme-night` (`#12261E` / `#F6F1E2` / `#FBE1A0`) persisted in `localStorage` without altering Explore Town's 3D lighting.
4. **Verified Engineering Timeline (`QuickViewPortfolio.jsx`)**: Interactive dated tabs derived solely from verified Open Source PR dates and synced project counts.
5. **Interactive Technology & Open Source Explorers**: Selecting a technology reveals matched projects AND matched Open Source PRs; Open Source supports both status and repository filters paired with an illustrative SVG branch diagram.
