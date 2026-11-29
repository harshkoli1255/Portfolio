# Data Rendering Fix Report — Portfolio V7

## 1. Skills Duplication & Empty Cards
- **Root Cause**: `/api/content/public` returns `skills` as a flat array of individual skill objects (`{ id, category, name, icon, order_index }`). V6 treated each item as a category object with `.items`, repeating `"Frontend & Creative"`, `"Backend & Systems"`, and `"AI & Architecture"` with empty bodies.
- **Fix**: Implemented `normalizeSkills()` in `portfolio/src/utils/dataNormalizers.js` to group by `category` (default `'Other'`), deduplicate by `id`/`name`, sort by `order_index`, and omit empty groups.

## 2. Project Categories & Broken Preview Image Handling
- **Root Cause**: V6 ignored `project.category` from `/api/projects` and used a keyword heuristic; `<img>` lacked an `onError` fallback.
- **Fix**: Implemented `normalizeProjectCategory()` and `deriveProjectCategories()` using `project.category` directly (default `'Uncategorized'`). Added `portfolio/src/components/projects/ProjectImage.jsx` with reserved `aspect-[16/10]`, loading pulse, and non-looping `hasError` fallback card.

## 3. Open Source PR Links & Statuses
- **Root Cause**: `/api/open-source` returns `pr_url`, `pr_number`, `org`, `repo`, and `status` (`merged` / `open` / `closed`). V6 checked `item.url` and used identical indicators.
- **Fix**: Implemented `normalizeOpenSource()` and distinct semantic badges in `OpenSourceSection.jsx` (`Merged` in `#253D80`, `Open` in `#91C943`, `Closed` in slate) with working `prUrl` links.

## 4. Blogs & About Bio
- **Root Cause**: `/api/content/public` has no `blogs` array yet, and `/api/profile` has a generic bio string.
- **Fix**: Added `normalizeBlogs()` with a clean visitor-facing empty state in `BlogSection.jsx` (removing developer-facing status text) and a concise, truthful introduction in `AboutSection.jsx`.
