import * as THREE from 'three';

export const DISPLAY_SPECS = {
  1: {
    id: 'about',
    title: 'Developer Cottage — Biography Wall',
    localPos: [0, 1.48, -1.96],
    worldPos: [-9.0, 1.48, 3.24],
    frameW: 3.16,
    frameH: 1.88,
    screenW: 2.98,
    screenH: 1.70,
  },
  2: {
    id: 'projects',
    title: 'Software Studio — Project Explorer',
    localPos: [0, 1.44, -1.78],
    worldPos: [1.8, 1.44, -6.18],
    frameW: 3.16,
    frameH: 1.88,
    screenW: 2.98,
    screenH: 1.70,
  },
  3: {
    id: 'skills',
    title: 'Engineering Workshop — Skills Control Panel',
    localPos: [0, 1.44, -1.78],
    worldPos: [10.0, 1.44, 0.22],
    frameW: 3.16,
    frameH: 1.88,
    screenW: 2.98,
    screenH: 1.70,
  },
  4: {
    id: 'open-source',
    title: 'Collaboration HQ — Contribution Board',
    localPos: [0, 1.48, -1.96],
    worldPos: [0.5, 1.48, -15.16],
    frameW: 3.16,
    frameH: 1.88,
    screenW: 2.98,
    screenH: 1.70,
  },
  5: {
    id: 'blog',
    title: 'Town Library — Interactive Reading Surface',
    localPos: [0, 1.44, -1.78],
    worldPos: [-8.5, 1.44, -14.28],
    frameW: 3.16,
    frameH: 1.88,
    screenW: 2.98,
    screenH: 1.70,
  },
  6: {
    id: 'contact',
    title: 'Town Post Office — Digital Letter Desk',
    localPos: [0, 1.44, -1.78],
    worldPos: [0.0, 1.44, -23.18],
    frameW: 3.16,
    frameH: 1.88,
    screenW: 2.98,
    screenH: 1.70,
  },
};

/**
 * Computes the perpendicular focused camera pose so the physical display
 * occupies ~88-94% width and ~78-88% height of the viewport while keeping
 * its physical bezel subtly visible and respecting navbar clearance.
 */
export function computeFocusedCameraPose({
  displayWorldPos,
  screenW = 2.98,
  screenH = 1.70,
  fovDeg = 42,
  viewportWidth = 1440,
  viewportHeight = 900,
  targetWidthRatio = 0.90,
  targetHeightRatio = 0.82,
  navbarShiftRatio = 0.035,
}) {
  const aspect = Math.max(viewportWidth, 1) / Math.max(viewportHeight, 1);
  const vFovRad = THREE.MathUtils.degToRad(fovDeg);
  const tanHalfV = Math.tan(vFovRad / 2);
  const tanHalfH = tanHalfV * aspect;

  const distForHeight = (screenH / 2) / (tanHalfV * targetHeightRatio);
  const distForWidth = (screenW / 2) / (tanHalfH * targetWidthRatio);
  const distance = Math.max(distForHeight, distForWidth);

  const visibleH = 2 * distance * tanHalfV;
  const visibleW = 2 * distance * tanHalfH;

  // Slightly raise look target so the projected screen sits cleanly below the fixed top Navbar
  const lookOffsetY = visibleH * navbarShiftRatio;

  const [dx, dy, dz] = displayWorldPos;
  return {
    cameraPos: [dx, dy + lookOffsetY, dz + distance],
    cameraTarget: [dx, dy + lookOffsetY, dz],
    distance,
    projectedWidthRatio: screenW / visibleW,
    projectedHeightRatio: screenH / visibleH,
  };
}

const _cornerVec = new THREE.Vector3();

/**
 * Projects the 3D physical display's inner screen rectangle into 2D viewport pixel coordinates.
 */
export function projectDisplayScreenBounds({
  displayWorldPos,
  screenW = 2.98,
  screenH = 1.70,
  camera,
  viewportWidth,
  viewportHeight,
}) {
  if (!camera || !viewportWidth || !viewportHeight) return null;

  const [cx, cy, cz] = displayWorldPos;
  const hw = screenW / 2;
  const hh = screenH / 2;

  const corners = [
    [cx - hw, cy + hh, cz],
    [cx + hw, cy + hh, cz],
    [cx - hw, cy - hh, cz],
    [cx + hw, cy - hh, cz],
  ];

  let minX = Infinity;
  let maxX = -Infinity;
  let minY = Infinity;
  let maxY = -Infinity;

  for (const [x, y, z] of corners) {
    _cornerVec.set(x, y, z).project(camera);
    if (_cornerVec.z > 1) return null;
    const px = ((_cornerVec.x + 1) / 2) * viewportWidth;
    const py = ((1 - _cornerVec.y) / 2) * viewportHeight;
    if (px < minX) minX = px;
    if (px > maxX) maxX = px;
    if (py < minY) minY = py;
    if (py > maxY) maxY = py;
  }

  const left = Math.max(12, Math.round(minX));
  const top = Math.max(76, Math.round(minY));
  const right = Math.min(viewportWidth - 12, Math.round(maxX));
  const bottom = Math.min(viewportHeight - 16, Math.round(maxY));
  const width = Math.max(0, right - left);
  const height = Math.max(0, bottom - top);

  return {
    left,
    top,
    width,
    height,
    widthRatio: width / viewportWidth,
    heightRatio: height / viewportHeight,
  };
}
