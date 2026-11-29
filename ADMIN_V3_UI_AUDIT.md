# ADMIN_V3_UI_AUDIT — harsh.world Studio V3

## Baseline Visual & Usability Issues Identified (from `screenshots/admin-v3/before/`)
1. **Open Source (`open-source.png`)**:
   - Search icon overlapped placeholder text (`"Qearch by PR title..."`).
   - `STATUS` and `LANGUAGE` columns touched; `FEATURED` and `PUBLISHED` controls were crowded; rows lacked visual separation.
   - Monospace font overused on descriptions, buttons, and subtitles.
   - Sample contributions (`[Sample]`) were mixed into main statistics and table rows.
2. **GitHub Import (`github-import.png`)**:
   - Contained a sparkle icon (`✨`) on `Both Accounts` and monospace button labels.
   - Lacked repository source card framing, connection badge, and structured empty state.
3. **Profile & About (`profile.png`)**:
   - Single-column stretched form with ALL-CAPS monospace labels and no live portfolio preview.
4. **Skills & My Journey (`skills.png`, `journey.png`)**:
   - Both routes shared the generic `"Curriculum Vitae & Content Management"` header and displayed all 6 tabs regardless of route.
   - Skills displayed arbitrary percentage pills (`98%`, `96%`, `88%`).
5. **Resume & Assets (`resume.png`)**:
   - Native file input rendered `"Choose fileNo file chosen"` inside dropzones and still referenced `SVG` even though SVG uploads were disabled.
   - Missing active resume status card.
6. **Projects, Project Editor, Media Library & Settings**:
   - Projects lacked a Table/Grid view toggle, `Updated` column, and unified `ActionMenu`.
   - Project Editor was a single crowded form without 6-section grouping or sticky footer.
   - Media Library lacked Grid/List toggle and slide-over details drawer.
   - Settings used ALL-CAPS monospace labels and `admin-card` legacy styling.
