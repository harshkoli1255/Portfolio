# ADMIN_DESIGN_SYSTEM — harsh.world Studio V2

## 1. Theme Architecture
Implemented in `admin/src/index.css` via CSS custom properties under `[data-studio-theme="dark"]` and `[data-studio-theme="light"]`, with compatibility classes for legacy form/button controls.

### Dark Theme Tokens (Midnight Slate)
| Token | Value | Role |
|---|---|---|
| `--st-bg` | `#0D1117` | Main workspace background |
| `--st-sidebar` | `#131923` | Sidebar navigation surface |
| `--st-card` | `#171E29` | Card & panel surface |
| `--st-elevated` | `#202A38` | Hover & elevated surface |
| `--st-input` | `#111827` | Form inputs & search bars |
| `--st-border` | `#303A49` | Default hairline borders |
| `--st-text` | `#F1F5F9` | Primary headings & text |
| `--st-text-secondary` | `#B6C2D0` | Secondary body copy |
| `--st-text-muted` | `#94A3B8` | Captions & metadata |
| `--st-accent` | `#8BAAF5` | Primary interactive accent |
| `--st-success` | `#6DD6A1` | Published / healthy states |
| `--st-warning` | `#EAC580` | Draft / duplicate alerts |
| `--st-danger` | `#F28B82` | Destructive actions & errors |

### Light Theme
Clean high-contrast light palette under `[data-studio-theme="light"]` toggled from the Header theme switcher without page reload.

## 2. Layout & Motion
- **Shell**: Collapsible `240px` desktop sidebar (`Sidebar.jsx`), `56px` sticky header (`Header.jsx`), and Framer Motion slide-over mobile drawer (`390×844` verified).
- **Command Palette**: `Cmd+K` / `Ctrl+K` modal (`AdminCommandPalette.jsx`) for instant route jumping.
- **No Three.js / Heavy Decor**: Productivity-focused surfaces with subtle `150ms` transitions.
