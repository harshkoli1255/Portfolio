# Camera & Interior Audit (`CAMERA_AND_INTERIOR_AUDIT.md`)

## Root Causes Identified in V3
Inspecting `screenshots/tiny-tech-town/v3/*.png` revealed four concrete architectural causes behind the blank walls and cramped framing:
1. **Undersized Room Volume (`3.8 x 3.2 x 2.1`)**: With `fov = 38`, placing the camera inside a `3.2`-deep room put the back/side walls less than `2.0` units from the lens, causing plain walls to fill 65–75% of the viewport.
2. **Diagonal Corner Aiming**: Looking toward a corner wall placed the main furniture near the bottom edge of the frame or behind the HTML panel.
3. **Partial Front-Wall Opacity**: `frontWallMatRef.opacity = 1 - reveal * 0.88` left a faint semi-opaque wall mesh across the doorway during entry in `ProjectExhibitionRoom`.
4. **No Picture Windows on Back Walls**: Solid back walls lacked sunlit window openings, making rooms feel enclosed and flat.

## V4 Architectural Fixes
1. **Spacious Interior Stage (`5.4 x 4.4 x 2.6`)** in `BuildingShell.jsx` with a **framed back-wall window** overlooking the sky/town, warm wood plank floor, and clean `visible = false` handoff on the front facade & roof once the camera crosses the threshold.
2. **Natural Interior Lens (`fov = 46`)** and **2-Zone Framing**: Offset `cameraTarget.x` away from the HTML column so 100% of the furniture (desk, monitors, bookshelves, server racks, counters) sits in the unobstructed half of the screen.
3. **Automated Path & Clearance Validation** (`cameraValidation.js` + `tests/camera-validation.test.js`) verifying minimum wall/floor clearance at every interior pose.
