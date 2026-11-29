import React, { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import VoxelBatch from './VoxelBatch';

const grass = ['#77964A', '#8DA854', '#638543', '#A2B864'];
const rock = ['#52655B', '#64736A', '#3F514C', '#7C8471'];
function buildStation() {
  const blocks = [];
  const put = (p, s, c) => blocks.push({ p, s, c });
  function island(cx, cy, cz, radius) {
    for (let x = -radius; x <= radius; x++) for (let z = -radius; z <= radius; z++) {
      const d = Math.hypot(x, z);
      if (d > radius + Math.sin(x * 3 + z) * .3) continue;
      const seed = Math.abs(x * 71 + z * 139);
      put([cx + x * .65, cy, cz + z * .65], [.65, .38, .65], grass[seed % 4]);
      const depth = Math.ceil((radius - d) * .7) + 1;
      for (let y = 1; y <= depth; y++) put([cx + x * .65, cy - y * .5, cz + z * .65], [.64, .5, .64], rock[(seed + y) % 4]);
    }
  }
  function tree(x, y, z, h = 1) {
    put([x, y + h, z], [.28, h * 2, .28], '#745337');
    for (let tier = 0; tier < 3; tier++) {
      const w = (1.8 - tier * .42) * h;
      put([x, y + h * 1.5 + tier * .44, z], [w, .65, w], ['#385D3A', '#4D7837', '#6D9149'][tier]);
      put([x + .22, y + h * 1.5 + tier * .44 + .35, z - .1], [w * .7, .2, w * .8], '#799B53');
    }
  }
  island(0, 0, 0, 6);
  tree(-2.4, .25, -.9, 1.15); tree(1.7, .25, -2.2, 1.25); tree(2.9, .25, -.5, .8); tree(-2.5, .25, 1.4, .7);
  // Cabin: timber corners, plank walls, stepped terracotta roof, lit windows, chimney.
  put([0, .35, -1], [2.6, .2, 2.2], '#AE8959');
  for (let level = 0; level < 5; level++) {
    put([0, .65 + level * .27, -1.7], [2.2, .24, .24], level % 2 ? '#A88050' : '#997044');
    put([-1, .65 + level * .27, -1], [.22, .24, 1.5], '#A88050');
    put([1, .65 + level * .27, -1], [.22, .24, 1.5], '#A88050');
    put([.65, .65 + level * .27, -.25], [.65, .24, .2], '#997044');
    put([-.8, .65 + level * .27, -.25], [.35, .24, .2], '#997044');
  }
  for (let i = 0; i < 4; i++) put([0, 2.03 + i * .22, -1], [2.9 - i * .62, .22, 2.5], i % 2 ? '#9E563C' : '#BE7048');
  put([.7, 2.8, -1.5], [.38, 1, .4], '#626A61');
  put([.65, 1.25, -.13], [.44, .45, .06], '#FFCB75');
  put([.65, 1.25, -.08], [.04, .46, .05], '#5A432F');
  put([-.18, 1, -.28], [.58, 1.2, .12], '#5E4834');
  // Front deck, steps, external workstation and blueprints.
  put([0, .3, .35], [2.6, .15, 1.5], '#A88A5D');
  for (let x = -1; x <= 1; x += .2) put([x, .39, .35], [.03, .03, 1.4], '#65503B');
  put([0, .18, 1.25], [1.4, .18, .4], '#BE9D6C');
  put([.95, .85, .65], [1.15, .12, .6], '#D3AE76');
  put([.5, .5, .65], [.12, .65, .4], '#6E5137'); put([1.4, .5, .65], [.12, .65, .4], '#6E5137');
  put([.95, 1.12, .5], [.67, .43, .1], '#263F3D'); put([.95, 1.12, .56], [.55, .31, .02], '#7AC6B3');
  put([.92, .94, .83], [.45, .04, .15], '#48685E'); put([1.36, .97, .8], [.12, .15, .13], '#E6D9B1');
  // Trail and wildflowers.
  for (let i = 0; i < 6; i++) put([-.25 + Math.sin(i) * .25, .23, 1.5 + i * .33], [.65, .09, .3], '#C9BA8A');
  for (let i = 0; i < 20; i++) {
    const a = i * 2.399; const r = 2 + (i % 3) * .33;
    put([Math.sin(a) * r, .36, Math.cos(a) * r], [.08, .3, .08], '#60813F');
    put([Math.sin(a) * r, .54, Math.cos(a) * r], [.17, .12, .17], i % 2 ? '#EDD895' : '#C68B9D');
  }
  // Satellite mine, archive, and portal islands; all original block geometry.
  island(-6, .5, -4, 3); tree(-6.8, .7, -4.6, .65);
  for (let i = 0; i < 4; i++) put([-5.8 + i * .3, 1 + i % 2 * .4, -3.5], [.22, .8 + i % 2 * .5, .22], ['#9B72D9','#64DDE5'][i % 2]);
  island(5.6, .6, -3, 3);
  put([5.6, 1, -3], [1.9, .25, 1.4], '#B99D70');
  for (let x = 0; x < 3; x++) {
    put([5 + x * .6, 1.8, -3.5], [.12, 1.5, .3], '#735436');
    for (let y = 0; y < 3; y++) put([5.3 + x * .45, 1.3 + y * .4, -3.4], [.3, .29, .25], ['#9B72D9', '#BA764C', '#76A29E'][y]);
  }
  put([5.6, 2.65, -3.3], [2.2, .25, .9], '#B3915F');
  island(5, -.5, 4, 3);
  for (let y = 0; y < 5; y++) for (const x of [4.25, 5.75]) put([x, y * .4, 4], [.4, .38, .55], '#6E6A79');
  put([5, 2, 4], [1.9, .4, .55], '#898094');
  // Small trophy plinth; decorative, never labeled as a real award.
  island(-5, -.5, 4, 2);
  put([-5, .1, 4], [1, .8, 1], '#777C83'); put([-5, .65, 4], [.5, .3, .5], '#C8AC68');
  // Rope bridge joins the cabin and crystal outcrop.
  for (let i = 0; i < 10; i++) {
    const x = -2.6 - i * .28, z = -1.9 - i * .18;
    put([x, .1 + i * .035, z], [.34, .12, .7], '#AD8B58');
    if (i % 3 === 0) for (const edge of [-.35, .35]) put([x, .5 + i * .035, z + edge], [.07, .8, .07], '#725338');
  }
  return blocks;
}
const vertexShader = `varying vec2 vUv; void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`;
const fragmentShader = `uniform float time; uniform vec3 tint; varying vec2 vUv; void main(){float bands=step(.73,fract(vUv.y*12.+time*.6));float ripple=sin(vUv.x*28.+time)*.07;gl_FragColor=vec4(tint+bands*.16+ripple,.86);\n #include <tonemapping_fragment>\n #include <colorspace_fragment>\n}`;
function Flow({ position, scale, color, reducedMotion }) {
  const ref = useRef();
  const uniforms = useMemo(() => ({ time: { value: 0 }, tint: { value: color } }), [color]);
  useFrame((_, delta) => { if (!reducedMotion) ref.current.uniforms.time.value += Math.min(delta, .05); });
  return <mesh position={position} scale={scale}><boxGeometry /><shaderMaterial ref={ref} uniforms={uniforms} vertexShader={vertexShader} fragmentShader={fragmentShader} transparent /></mesh>;
}
export default function FieldStation({ reducedMotion }) {
  const blocks = useMemo(buildStation, []);
  const avatar = useRef();
  const clouds = useRef();
  const cloudBlocks = useMemo(() => [-1, 0, 1].flatMap((v) => [
    { p: [v * 8, 4.5 + v, -7], s: [3, .35, 1.2], c: '#DDE3CF' },
    { p: [v * 8 + .4, 4.8 + v, -7], s: [1.8, .35, 1], c: '#F1EAD7' }
  ]), []);
  const figure = useMemo(() => [
    { p: [0, .8, 0], s: [.36, .48, .24], c: '#487D77' },
    { p: [0, 1.22, 0], s: [.34, .34, .32], c: '#C99B78' },
    { p: [0, 1.4, -.03], s: [.37, .13, .34], c: '#3A352E' },
    { p: [-.12, .4, 0], s: [.14, .36, .17], c: '#334A4B' },
    { p: [.12, .4, 0], s: [.14, .36, .17], c: '#334A4B' },
    { p: [-.25, .82, .1], s: [.13, .35, .16], c: '#C99B78' },
    { p: [.25, .82, .1], s: [.13, .35, .16], c: '#C99B78' },
    { p: [-.08, 1.25, .17], s: [.06, .04, .02], c: '#273535' },
    { p: [.08, 1.25, .17], s: [.06, .04, .02], c: '#273535' },
  ], []);
  useFrame(({ clock }) => {
    if (reducedMotion) return;
    avatar.current.position.y = Math.sin(clock.elapsedTime * 1.7) * .035;
    clouds.current.position.x = Math.sin(clock.elapsedTime * .08) * .6;
  });
  return <group>
    <VoxelBatch blocks={blocks} />
    <group ref={avatar} position={[-.65, 0, .85]}><VoxelBatch blocks={figure} /></group>
    <group ref={clouds}><VoxelBatch blocks={cloudBlocks} castShadow={false} /></group>
    <Flow position={[2.2, -1.9, 2.3]} scale={[.7, 4.5, .19]} color={[.17, .63, .65]} reducedMotion={reducedMotion} />
    <Flow position={[1.8, .23, 1.8]} scale={[1.4, .09, 1.4]} color={[.17, .63, .65]} reducedMotion={reducedMotion} />
    <Flow position={[5, .8, 4]} scale={[1.1, 1.8, .08]} color={[.39, .24, .65]} reducedMotion={reducedMotion} />
  </group>;
}
