import { useMemo, useRef, useEffect } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';

const CAM_POINTS = [
  new THREE.Vector3(2.65, 2.05, 3.6),   // Ch 01: Studio Hero (3/4 right framing)
  new THREE.Vector3(0.35, 1.55, 1.75),  // Ch 02: Dual Monitors / Work
  new THREE.Vector3(-1.45, 1.88, 1.65), // Ch 03: Bookshelf / Toolkit
  new THREE.Vector3(1.75, 1.98, 1.75),  // Ch 04: Noticeboard / Open Source
  new THREE.Vector3(-2.15, 2.1, 3.4),   // Ch 05: Warm Evening Pull-back
];

const LOOK_POINTS = [
  new THREE.Vector3(-0.35, 1.12, 0.12), // Offsets studio slightly right on desktop hero
  new THREE.Vector3(0.0, 1.26, -0.32),
  new THREE.Vector3(-2.05, 1.6, -1.25),
  new THREE.Vector3(2.05, 1.82, -1.4),
  new THREE.Vector3(0.0, 1.12, 0.0),
];

export default function CameraRig({
  scrollProgressRef,
  lampLightRef,
  ambientRef,
  reducedMotion = false,
}) {
  const { camera, size } = useThree();
  const smoothedProgress = useRef(0);
  const pointerOffset = useRef({ x: 0, y: 0 });
  const tempPos = useMemo(() => new THREE.Vector3(), []);
  const tempLook = useMemo(() => new THREE.Vector3(), []);

  const camCurve = useMemo(() => new THREE.CatmullRomCurve3(CAM_POINTS), []);
  const lookCurve = useMemo(() => new THREE.CatmullRomCurve3(LOOK_POINTS), []);

  useEffect(() => {
    if (reducedMotion) return;
    const onPointerMove = (e) => {
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = (e.clientY / window.innerHeight) * 2 - 1;
      pointerOffset.current.x = nx * 0.14;
      pointerOffset.current.y = -ny * 0.08;
    };
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    return () => window.removeEventListener('pointermove', onPointerMove);
  }, [reducedMotion]);

  useFrame((_, delta) => {
    const target = THREE.MathUtils.clamp(scrollProgressRef.current || 0, 0, 1);
    if (reducedMotion) {
      smoothedProgress.current = target;
    } else {
      const damp = 1 - Math.exp(-6 * Math.min(delta, 0.1));
      smoothedProgress.current = THREE.MathUtils.lerp(smoothedProgress.current, target, damp);
    }

    const t = smoothedProgress.current;
    camCurve.getPointAt(t, tempPos);
    lookCurve.getPointAt(t, tempLook);

    // On narrow mobile screens, center the studio in frame rather than offsetting right
    if (size.width < 768 && t < 0.2) {
      tempLook.x = THREE.MathUtils.lerp(0.0, tempLook.x, t / 0.2);
      tempPos.x = THREE.MathUtils.lerp(1.4, tempPos.x, t / 0.2);
      tempPos.z = THREE.MathUtils.lerp(4.4, tempPos.z, t / 0.2);
    }

    if (!reducedMotion) {
      tempPos.x += pointerOffset.current.x * (1 - t * 0.4);
      tempPos.y += pointerOffset.current.y * (1 - t * 0.4);
    }

    camera.position.copy(tempPos);
    camera.lookAt(tempLook);

    // Modulate desk lamp & ambient warmth for Chapter 05 evening connect
    if (lampLightRef?.current) {
      const eveningBoost = THREE.MathUtils.smoothstep(t, 0.72, 1.0);
      lampLightRef.current.intensity = 1.6 + eveningBoost * 3.8;
    }
    if (ambientRef?.current) {
      const eveningDim = THREE.MathUtils.smoothstep(t, 0.75, 1.0);
      ambientRef.current.intensity = 0.75 - eveningDim * 0.2;
    }
  });

  return null;
}
