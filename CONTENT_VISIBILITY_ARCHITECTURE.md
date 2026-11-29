# Tiny Tech Town V6.1 — Content Visibility Architecture (`CONTENT_VISIBILITY_ARCHITECTURE.md`)

## 1. Position-Based Arrival Gating (`CameraRig.jsx`)
Interactive HTML interfaces remain completely hidden and outside the tab order while:
- Traveling between buildings
- Approaching a building facade
- Opening the swinging front door
- Entering the room and zooming toward the physical display

`CameraRig.jsx` activates `arrivedChapter` (`1..6`) only when all arrival conditions hold simultaneously:
1. Nearest chapter index `nearestIdx` is `1..6`
2. Camera Euclidean distance to the computed `targetVecs[nearestIdx]` is `< 0.72m`
3. Smooth scroll float delta `|f - nearestIdx| < 0.15`
4. Camera speed `camSpeed < 3.5` (or `reducedMotion` is enabled)

Hysteresis (`distToPose < 0.95`, `floatDiff < 0.24`) prevents flicker once settled and immediately hides the interface when the visitor scrolls away (`nextArrived === null`).

## 2. Verified Gating Results
- `hiddenDuringApproach: true` (Playwright verified at mid-approach to `#about`)
- `hiddenOnReturnToHero: true` (Playwright verified on reverse scroll to `#hero`)
- `arrived: true` across all 6 buildings (`about`, `work`, `skills`, `open-source`, `blog`, `contact`)
