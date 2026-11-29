# ADMIN_V3_DESIGN_SYSTEM — harsh.world Studio V3

## 1. Color Tokens (`admin/src/index.css`)
### Dark Theme (`[data-studio-theme="dark"]`)
- **Surfaces**: `--st-bg: #0D1117`, `--st-sidebar: #131923`, `--st-card: #171E29`, `--st-elevated: #202A38`, `--st-hover: #253044`, `--st-input: #111827`, `--st-border: #303A49`
- **Text**: `--st-text: #F1F5F9`, `--st-text-secondary: #B6C2D0`, `--st-text-muted: #94A3B8`
- **Accents**: `--st-accent: #8BAAF5`, `--st-accent-hover: #B0C6FF`, `--st-success: #6DD6A1`, `--st-warning: #EAC580`, `--st-danger: #F28B82`, `--st-merged: #C3A6F2`

### Light Theme (`[data-studio-theme="light"]`)
- **Surfaces**: `--st-bg: #F6F8FB`, `--st-sidebar: #FFFFFF`, `--st-card: #FFFFFF`, `--st-elevated: #EDF1F7`, `--st-hover: #E5EBF3`, `--st-border: #DCE3EB`
- **Text**: `--st-text: #182230`, `--st-text-secondary: #475569`, `--st-text-muted: #64748B`
- **Accent**: `--st-accent: #345BC7`, `--st-accent-hover: #2748A8`

## 2. Typography & Motion
- **Font**: `Inter`, system-ui sans-serif for all UI copy, headings, labels, and buttons; monospace reserved for URLs, slugs, PR numbers, and JSON.
- **Tabular Numerals**: `.tabular-nums` (`font-variant-numeric: tabular-nums`) on stat cards, counts, and dates.
- **Reduced Motion**: `@media (prefers-reduced-motion: reduce)` and Framer Motion `useReducedMotion()` respected across `Button`, `ActionMenu`, `Drawer`, and `ProjectEditorModal`.

## 3. Shared Primitives (`admin/src/components/ui/StudioPrimitives.jsx`)
- `PageHeader`, `SectionHeader`, `StatCard`, `Button`, `SearchInput`, `StatusBadge`, `EmptyState`, `LoadingState`, `ErrorState`, `ActionMenu`, `Drawer`.
