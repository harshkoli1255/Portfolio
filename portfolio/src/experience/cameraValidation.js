import { CHAPTERS } from './ChapterRegistry.js';

/**
 * Validates that every interior camera pose maintains safe clearance from
 * the building's side walls, back wall, and floor (zero wall clipping).
 */
export function validateInteriorClearance(
  chapter,
  roomSize = { width: 5.4, height: 2.6, depth: 4.4 },
  minWallClearance = 0.55
) {
  if (!chapter.buildingCenter) return { ok: true, id: chapter.id };

  const [bx, , bz] = chapter.buildingCenter;
  const [cx, cy, cz] = chapter.cameraPos;
  const hw = roomSize.width / 2;
  const hd = roomSize.depth / 2;

  const leftDist = cx - (bx - hw);
  const rightDist = bx + hw - cx;
  const backDist = cz - (bz - hd);
  const floorClearance = cy;

  const issues = [];
  if (leftDist < minWallClearance) issues.push(`Too close to left wall (${leftDist.toFixed(2)})`);
  if (rightDist < minWallClearance) issues.push(`Too close to right wall (${rightDist.toFixed(2)})`);
  if (backDist < minWallClearance) issues.push(`Too close to back wall (${backDist.toFixed(2)})`);
  if (floorClearance < 1.2) issues.push(`Camera too low (${floorClearance.toFixed(2)})`);

  return {
    id: chapter.id,
    ok: issues.length === 0,
    issues,
    clearance: { leftDist, rightDist, backDist, floorClearance },
  };
}

export function validateAllChapters() {
  return CHAPTERS.map((ch) => validateInteriorClearance(ch));
}
