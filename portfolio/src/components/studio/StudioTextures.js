import * as THREE from 'three';

function makeCanvas(width, height) {
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  return canvas;
}

export function createCodeScreenTexture() {
  const canvas = makeCanvas(512, 320);
  const ctx = canvas.getContext('2d');

  // Deep royal navy editor background
  ctx.fillStyle = '#1E294B';
  ctx.fillRect(0, 0, 512, 320);

  // Top bar
  ctx.fillStyle = '#253D80';
  ctx.fillRect(0, 0, 512, 34);
  const dots = ['#FF8800', '#F9D65C', '#91C943'];
  dots.forEach((color, idx) => {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.arc(22 + idx * 18, 17, 5, 0, Math.PI * 2);
    ctx.fill();
  });

  // Code lines
  const lines = [
    { x: 26, w: 120, color: '#9BC9E1' },
    { x: 44, w: 220, color: '#FCF8F2' },
    { x: 44, w: 170, color: '#F9D65C' },
    { x: 64, w: 260, color: '#91C943' },
    { x: 64, w: 190, color: '#FF8800' },
    { x: 44, w: 140, color: '#9BC9E1' },
    { x: 26, w: 90, color: '#FCF8F2' },
    { x: 26, w: 150, color: '#FF8800' },
    { x: 44, w: 240, color: '#9BC9E1' },
    { x: 64, w: 200, color: '#FCF8F2' },
    { x: 44, w: 120, color: '#91C943' },
  ];

  lines.forEach((line, i) => {
    ctx.fillStyle = line.color;
    ctx.beginPath();
    ctx.roundRect(line.x, 56 + i * 21, line.w, 10, 5);
    ctx.fill();
  });

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function createTelemetryScreenTexture() {
  const canvas = makeCanvas(512, 320);
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = '#FCF8F2';
  ctx.fillRect(0, 0, 512, 320);

  ctx.fillStyle = '#E8DCCB';
  ctx.fillRect(0, 0, 512, 38);

  // Header pill
  ctx.fillStyle = '#253D80';
  ctx.beginPath();
  ctx.roundRect(20, 10, 140, 18, 9);
  ctx.fill();

  // Trace bars
  const spans = [
    { x: 28, y: 66, w: 420, color: '#253D80' },
    { x: 58, y: 98, w: 240, color: '#FF8800' },
    { x: 98, y: 130, w: 180, color: '#91C943' },
    { x: 168, y: 162, w: 220, color: '#9BC9E1' },
    { x: 220, y: 194, w: 140, color: '#F9D65C' },
    { x: 58, y: 226, w: 300, color: '#27271F' },
  ];

  spans.forEach((s) => {
    ctx.fillStyle = s.color;
    ctx.beginPath();
    ctx.roundRect(s.x, s.y, s.w, 18, 9);
    ctx.fill();
  });

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function createPosterTexture(variant = 0) {
  const canvas = makeCanvas(256, 320);
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = '#FCF8F2';
  ctx.fillRect(0, 0, 256, 320);

  if (variant === 0) {
    ctx.fillStyle = '#FF8800';
    ctx.beginPath();
    ctx.arc(128, 130, 68, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#253D80';
    ctx.beginPath();
    ctx.roundRect(48, 220, 160, 32, 16);
    ctx.fill();
  } else {
    ctx.fillStyle = '#9BC9E1';
    ctx.beginPath();
    ctx.roundRect(36, 40, 184, 120, 24);
    ctx.fill();

    ctx.fillStyle = '#91C943';
    ctx.beginPath();
    ctx.arc(92, 224, 42, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#F9D65C';
    ctx.beginPath();
    ctx.arc(166, 224, 42, 0, Math.PI * 2);
    ctx.fill();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}
