import React, { useEffect, useMemo, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { OrbitControls, PerformanceMonitor } from '@react-three/drei';
import * as THREE from 'three';
import FieldStation from './FieldStation';
import LivingProjectStructures from './LivingProjectStructures';

const TARGETS = [[0,0,0], [0,1,-1], [0,0,-8], [-6,0,-4], [-6,1,-4], [0,0,0], [-5,0,4], [5,1,4], [5.6,1,-3]];

export default function SceneExperience({ chapter = 0, lighting = 'day', quality, exploreMode, projects, onSelectProject, reducedMotion, paused, travel, scrollProgressRef, onDecline }) {
  const { camera, invalidate, size, gl } = useThree();
  const controls = useRef();
  const keys = useRef({});
  const focus = useRef(new THREE.Vector3());
  const destination = useRef(new THREE.Vector3());
  const currentLook = useRef(new THREE.Vector3());
  const travelling = useRef(false);
  const movement = useRef(new THREE.Vector3());
  const night = lighting === 'night';
  const sunset = lighting === 'sunset';

  const { cameraPath, lookPath } = useMemo(() => ({
    cameraPath: new THREE.CatmullRomCurve3([
      new THREE.Vector3(12, 11, 16),     // 0% Spawn point wide angle
      new THREE.Vector3(6.5, 5.2, 8.5),  // 15% Builder's cabin & deck
      new THREE.Vector3(-4.5, 6.5, 2.5), // 35% The forge (project outposts)
      new THREE.Vector3(-10.5, 4.8, 3.2),// 55% Crystal mines
      new THREE.Vector3(0, 12.5, 10.5),  // 70% Open-source overworld above clouds
      new THREE.Vector3(10.5, 5.2, 4.5), // 85% Enchanted archives
      new THREE.Vector3(9.2, 3.6, 11.2), // 100% The portal
    ]),
    lookPath: new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, 0, 0),
      new THREE.Vector3(0, 1, -1),
      new THREE.Vector3(0, 0, -6),
      new THREE.Vector3(-6, 1, -4),
      new THREE.Vector3(0, 0, -2),
      new THREE.Vector3(5.6, 1, -3),
      new THREE.Vector3(5, 1, 4),
    ]),
  }), []);

  useEffect(() => {
    if (!exploreMode) return;
    const target = TARGETS[travel?.chapter ?? 0] || TARGETS[0];
    focus.current.fromArray(target);
    destination.current.set(target[0] + 12, target[1] + 11, target[2] + 16);
    if (size.width < 650) destination.current.multiplyScalar(1.2);
    if (reducedMotion || paused) {
      camera.position.copy(destination.current);
      camera.lookAt(focus.current);
      controls.current?.target.copy(focus.current);
    } else travelling.current = true;
    invalidate();
  }, [exploreMode, travel, reducedMotion, paused, size.width, camera, invalidate]);
  useEffect(() => {
    if (!exploreMode) return;
    const down = event => {
      if (event.target.closest('input,textarea,select,button,dialog,[contenteditable]') || document.querySelector('dialog[open]')) return;
      if (['KeyW','KeyA','KeyS','KeyD','ArrowUp','ArrowDown','ArrowLeft','ArrowRight'].includes(event.code)) {
        event.preventDefault(); keys.current[event.code] = true; invalidate();
      }
    };
    const up = e => { keys.current[e.code] = false; };
    const reset = () => { keys.current = {}; };
    window.addEventListener('keydown', down); window.addEventListener('keyup', up); window.addEventListener('blur', reset);
    return () => { window.removeEventListener('keydown', down); window.removeEventListener('keyup', up); window.removeEventListener('blur', reset); reset(); };
  }, [exploreMode, invalidate]);
  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    if (!exploreMode) {
      const t = THREE.MathUtils.clamp(scrollProgressRef?.current ?? 0, 0, 1);
      cameraPath.getPointAt(t, destination.current);
      lookPath.getPointAt(t, focus.current);
      if (size.width < 650) destination.current.multiplyScalar(1.18);
      const damp = reducedMotion || paused ? 1 : 1 - Math.exp(-dt * 6);
      camera.position.lerp(destination.current, damp);
      currentLook.current.lerp(focus.current, damp);
      camera.lookAt(currentLook.current);
      return;
    }
    if (travelling.current) {
      camera.position.lerp(destination.current, 1 - Math.exp(-dt * 6));
      camera.lookAt(focus.current);
      controls.current?.target.copy(focus.current);
      travelling.current = camera.position.distanceToSquared(destination.current) > .001;
      invalidate();
    }
    if (!controls.current) return;
    const k = keys.current;
    movement.current.set(Number(!!(k.KeyD || k.ArrowRight)) - Number(!!(k.KeyA || k.ArrowLeft)), 0, Number(!!(k.KeyS || k.ArrowDown)) - Number(!!(k.KeyW || k.ArrowUp))).multiplyScalar(dt * 5);
    if (movement.current.lengthSq() && !document.querySelector('dialog[open]')) {
      camera.position.add(movement.current); controls.current.target.add(movement.current); invalidate();
    }
  });
  // Opt-in local diagnostics, rendered into the DOM for reproducible QA, no telemetry.
  useEffect(() => {
    if (!import.meta.env.DEV) return;
    const id = setInterval(() => {
      const node = document.getElementById('world-metrics');
      if (node) node.textContent = `${gl.info.render.calls} draw calls · ${gl.info.render.triangles} triangles · ${gl.info.memory.geometries} geometries`;
    }, 1500);
    return () => clearInterval(id);
  }, [gl]);
  return <>
    <fog attach="fog" args={[night ? '#0B0D14' : sunset ? '#231D18' : '#1B221D', 32, 78]} />
    <hemisphereLight args={[night ? '#BAE6FD' : '#FFFBF2', '#334155', night ? 1.6 : 1.9]} />
    <directionalLight position={[4, 11, 6]} color={night ? '#FDE68A' : sunset ? '#FFAD72' : '#FFF1CC'} intensity={night ? 2.1 : 2.6} castShadow={quality !== 'performance'} shadow-mapSize={[quality === 'cinematic' ? 2048 : 1024, quality === 'cinematic' ? 2048 : 1024]} shadow-camera-left={-14} shadow-camera-right={14} shadow-camera-top={12} shadow-camera-bottom={-12} shadow-normalBias={.05} />
    <pointLight position={[.5, 1, 0]} color="#FFD58A" intensity={night ? 4 : .5} distance={5} />
    <FieldStation reducedMotion={reducedMotion || paused} />
    <LivingProjectStructures projects={projects} onSelectProject={onSelectProject} />
    {exploreMode && <OrbitControls ref={controls} makeDefault enableDamping={!reducedMotion} minDistance={5} maxDistance={50} maxPolarAngle={Math.PI * .48} />}
    <PerformanceMonitor onDecline={onDecline} flipflops={3} onFallback={onDecline} />
  </>;
}
