# Tiny Tech Town — Design System (`TINY_TECH_TOWN_DESIGN_SYSTEM.md`)

## Creative Direction
**TINY TECH TOWN — A little world built with code.**
An interactive miniature architectural exhibition: sunlit, joyful, handcrafted, and editorial. The 3D town provides warmth, personality, and spatial storytelling, while the HTML interface stays restrained, legible, and free of generic dark-mode/neon/card clutter.

## Color Palette
| Token | Hex | Role |
| --- | --- | --- |
| `--ttt-sky` | `#D6EBFA` | Hero morning sky & primary canvas backdrop |
| `--ttt-cream` | `#F6F1E2` | Warm paper / About chapter & editorial surfaces |
| `--ttt-forest` | `#244C3C` | Deep botanical accent & active borders |
| `--ttt-grass` | `#9CCB81` | Meadow terrain & Open Source afternoon tint |
| `--ttt-sunshine` | `#FBE1A0` | Warm highlight, Blog chapter & lamp glow |
| `--ttt-terracotta` | `#D45A45` | Primary CTA, rooftops & warm architectural accent |
| `--ttt-roof-blue` | `#4164AD` | Secondary architectural accent & focus ring |
| `--ttt-peach` | `#F2B8A6` | Sunset Square evening sky & warm transition |
| `--ttt-ink` | `#243E32` | Primary editorial text (high contrast on cream/sky) |
| `--ttt-ink-muted` | `#466155` | Secondary metadata & captions (WCAG AA compliant) |

## Chapter Atmosphere Progression (Continuous Interpolation)
1. **01 Town Overview (Hero)**: `#D6EBFA` (Fresh morning sky blue)
2. **02 Builder's Home (About)**: `#F6F1E2` (Warm morning cream)
3. **03 Project Avenue (Work)**: `#E7F2FA` (Bright midday daylight)
4. **04 Engineering Workshop (Skills)**: `#DFEEF6` (Soft blue daylight)
5. **05 Collaboration Bridge (Open Source)**: `#E8F3DF` (Gentle green & golden afternoon)
6. **06 Town Library (Blog)**: `#FAF0D2` (Late-afternoon warm yellow)
7. **07 Sunset Square (Contact)**: `#F5D2C4` -> `#F2B8A6` (Peach sunset & early evening, streetlights + window glow)

## Typography
- **Display / Headings**: `Bricolage Grotesque` (weights 600, 700, 800, tight tracking `-0.03em`) — expressive, warm, architectural character for Harsh Koli's name and chapter titles.
- **Body / UI**: `Plus Jakarta Sans` (weights 400, 500, 600, 700, line-height `1.6`) — clean, approachable, high-legibility editorial typography.
- **Technical Identifiers**: `IBM Plex Mono` (weights 400, 500) — used sparingly only for PR numbers or technical tags where genuinely helpful.

## Layout & Restraint Principles (UI/UX Pro Max + Anthropic Frontend Design)
- Max content width: `1280px` (`max-w-7xl`) with consistent gutters (`px-5 sm:px-8 lg:px-12`).
- Reading measure: `max-w-2xl` (`< 75ch`) for prose.
- Contrast: `#243E32` on `#F6F1E2` (> 9.5:1) and `#FFFFFF` on `#D45A45` / `#244C3C` (> 4.5:1).
- No generic card walls, no neon glows, no dark SaaS dashboards, no decorative badges.
- Interactive controls minimum `44x44px` hit target, visible `2px` focus rings (`#4164AD` / `#D45A45`), `prefers-reduced-motion` respected globally.
