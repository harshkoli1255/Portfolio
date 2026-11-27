# VOXEL DESIGN SYSTEM — COMMITCRAFT

> **"Every commit builds a world."**

## 1. Color Tokens

| Token | Hex | Role |
| :--- | :--- | :--- |
| `--color-obsidian` | `#12131A` | Deep night sky / primary dark surface |
| `--color-deepslate` | `#1A1C26` | Panel & card surfaces |
| `--color-twilight` | `#0F2753` | Yugaantar-inspired celestial navy |
| `--color-parchment` | `#F7F3E9` | Warm editorial lore band (`AboutSection`) |
| `--color-diamond` | `#00F0FF` | Primary accent, focus rings, diamond ore |
| `--color-grass` | `#78B94C` | Terrain & spring grass |
| `--color-mint` | `#BEF264` | Primary action CTA (`yugaantar-btn-primary`) |
| `--color-gold` | `#F59E0B` | Legendary badges, sunlight, lantern glow |
| `--color-amethyst` | `#9B72D9` | Portal & arcane accents |
| `--color-redstone` | `#EF4444` | Active signals & contact portal |

---

## 2. Typography Scale

- **Display / Chapters**: `Jersey 10` (`.font-jersey`) & `Pixelify Sans` (`.font-pixel`) — used selectively for hero logo, chapter headings, and badges.
- **Body / Technical Copy**: `Inter` — high-legibility sans-serif (`line-height: 1.6`, `< 80ch` line length).
- **Code / Metadata / Terminal**: `JetBrains Mono` (`.font-mono`) with `tabular-nums`.

---

## 3. UI Components & Primitives

- `.mc-panel`: Deepslate GUI panel with inset top-left highlight and bottom-right shadow.
- `.yugaantar-btn-primary` / `.yugaantar-btn-secondary`: Tactile pixel-bordered CTAs.
- `.paper-card`: Warm cream parchment card with double hairline gold border.
- `.pixel-divider`: Checkerboard pixel-art section transition.
- `.chamfer-card`: 45-degree chamfered voxel frame.
- `.mc-slot` / `.mc-slot-active`: 9-slot inventory hotbar (`34px` mobile, `46px` desktop).
