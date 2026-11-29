import * as THREE from 'three';

/**
 * Creates a rounded-rectangle 2D THREE.Shape centered at (0, 0)
 * for beveled architectural walls and roofs.
 */
export function createRoundedRectShape(width, depth, radius = 0.12) {
  const shape = new THREE.Shape();
  const hw = width / 2;
  const hd = depth / 2;
  const r = Math.min(radius, hw * 0.45, hd * 0.45);

  shape.moveTo(-hw + r, -hd);
  shape.lineTo(hw - r, -hd);
  shape.quadraticCurveTo(hw, -hd, hw, -hd + r);
  shape.lineTo(hw, hd - r);
  shape.quadraticCurveTo(hw, hd, hw - r, hd);
  shape.lineTo(-hw + r, hd);
  shape.quadraticCurveTo(-hw, hd, -hw, hd - r);
  shape.lineTo(-hw, -hd + r);
  shape.quadraticCurveTo(-hw, -hd, -hw + r, -hd);
  return shape;
}

/**
 * Creates a beveled pitched gable roof geometry.
 */
export function createGableRoofGeometry(width, height, depth) {
  const shape = new THREE.Shape();
  const hw = width / 2;
  shape.moveTo(-hw, 0);
  shape.lineTo(0, height);
  shape.lineTo(hw, 0);
  shape.closePath();

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth,
    bevelEnabled: true,
    bevelThickness: 0.05,
    bevelSize: 0.04,
    bevelSegments: 2,
  });
  geo.translate(0, 0, -depth / 2);
  geo.computeVertexNormals();
  return geo;
}

/**
 * Creates a beveled rounded wall block sitting cleanly on y = 0.
 */
export function createRoundedWallGeometry(width, height, depth, radius = 0.12) {
  const shape = createRoundedRectShape(width, depth, radius);
  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: height,
    bevelEnabled: true,
    bevelThickness: 0.04,
    bevelSize: 0.04,
    bevelSegments: 2,
  });
  geo.rotateX(-Math.PI / 2);
  geo.computeVertexNormals();
  return geo;
}

export const TOWN_COLORS = {
  grass: '#9CCB81',
  grassHill: '#8AB96F',
  soilTop: '#C99E76',
  soilDeep: '#967052',
  road: '#F6F1E2',
  roadEdge: '#DFD6BE',
  water: '#6BBBE8',
  creamWall: '#FBF6E8',
  warmStone: '#EFE8D5',
  terracotta: '#D45A45',
  roofBlue: '#4164AD',
  forest: '#244C3C',
  wood: '#8D6142',
  woodLight: '#B6835C',
  sunshine: '#FBE1A0',
  peach: '#F2B8A6',
  slate: '#516575',
  ink: '#243E32',
};
