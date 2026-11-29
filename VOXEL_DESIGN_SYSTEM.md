# COMMITCRAFT — Voxel & Editorial Design System

## 1. Color Tokens

### Base Surface & Text
- **Obsidian Black** (`--bg-obsidian`): `#090B0A` — Top navigation backdrop, deep overlays
- **Primary Background** (`--bg-primary`): `#101410` — Page canvas & main sections
- **Elevated Surface** (`--bg-surface`): `#171D18` — Cards, case study panels, dialogs, world dock
- **Hover Surface** (`--bg-surface-hover`): `#1E261F` — Interactive row/card hover
- **Border Hairline** (`--border-subtle`): `#2A332B` — 1px structural borders & dividers
- **Primary Text** (`--text-primary`): `#F2F4EF` — Headings & primary copy
- **Secondary Text** (`--text-secondary`): `#A0AAA0` — Descriptions & supporting copy
- **Muted Text** (`--text-muted`): `#747F75` — Metadata, timestamps, subtle labels

### Environmental Accents (Restrained)
- **Moss Green** (`--accent-moss`): `#719B59` — Primary CTA & active indicator
- **Emerald** (`--accent-emerald`): `#79C795` — Merged PRs, live status, verified badges
- **Warm Gold** (`--accent-gold`): `#DAB77A` — Featured highlights & warm cabin lighting
- **Crystal Cyan** (`--accent-cyan`): `#72C8CF` — Subtle technical accents & focus highlights
- **Stone Gray** (`--accent-stone`): `#89918B` — Neutral technical tags

---

## 2. Typography

- **Display / Headings**: `Space Grotesk` (weights 500, 600, 700), tight tracking (`-0.025em` to `-0.03em`), `text-wrap: balance`
- **Body / UI**: `Inter` (weights 400, 500, 600), comfortable `1.65` line-height, max `65ch` paragraph width
- **Technical Metadata / Code**: `JetBrains Mono` (weights 400, 500), `tabular-nums`
- **World Micro-Labels Only**: `Pixelify Sans` — used strictly for subtle world region tags and small environmental signs, never for headings, body copy, navigation, or forms.

---

## 3. Layout, Borders & Motion

- **Max Content Width**: `1200px` (`max-w-6xl`), `px-5 sm:px-8`
- **Border Radius**: Crisp `4px–8px` architectural radii on UI surfaces (no generic `24px` pill bloat, no harsh `0px` retro-game boxes)
- **Shadows**: Minimal elevation; rely on `1px solid #2A332B` hairlines
- **Motion**: `cubic-bezier(0.22, 1, 0.36, 1)` (`180ms–240ms` UI transitions), `THREE.CatmullRomCurve3` damped scroll camera (`1 - Math.exp(-dt * 5)`), full `prefers-reduced-motion` support
