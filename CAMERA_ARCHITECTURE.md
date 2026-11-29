# Tiny Tech Town V6.1 — Camera Architecture (`CAMERA_ARCHITECTURE.md`)

## 1. Overview
The camera system combines a 13-waypoint `CatmullRomCurve3` (`CameraRig.jsx`) with viewport-aware framing (`CameraFramingController.js`) so the visitor travels smoothly from the Town Overview (`#hero`) through each building's doorway and settles perpendicular to its large physical display.

## 2. Dynamic Viewport Framing (`CameraFramingController.js`)
For each dedicated building (`DISPLAY_SPECS[1..6]`), `computeFocusedCameraPose` calculates the exact camera distance `d = max(dH, dW)` from:
- Physical inner screen dimensions: `2.98m × 1.70m` (outer architectural frame `3.16m × 1.88m`)
- Camera vertical FOV: `42°`
- Current viewport aspect ratio (`viewportWidth / viewportHeight`)
- Target desktop coverage: `targetWidthRatio = 0.90`, `targetHeightRatio = 0.82`
- Navbar vertical clearance shift (`navbarShiftRatio = 0.035`)

## 3. Verified Framing Results
- **1440×900**: Projected display covers `90%` width × `82%` height (`1294×738` px), leaving the physical bezel, status LED, and room perimeter subtly visible.
- **1024×768**: `90%` width × `68%` height (aspect-preserved, zero clipping).
- **1920×1080**: `81%` width × `82%` height (aspect-preserved, zero clipping).
- **Clearance Validation**: `tests/camera-framing.test.js` and `tests/camera-validation.test.js` verify all 6 interior camera poses clear side walls, back walls, and floors.
