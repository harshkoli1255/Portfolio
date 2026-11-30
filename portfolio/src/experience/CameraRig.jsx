import { useEffect, useMemo, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { CHAPTERS } from './ChapterRegistry';
import { isProgrammaticScrollActive } from './ScrollDirector';
import {
  DISPLAY_SPECS,
  computeFocusedCameraPose,
  projectDisplayScreenBounds,
} from './CameraFramingController';

function buildWaypoints(viewportWidth, viewportHeight, fovDeg = 42) {
  const posList = [];
  const lookList = [];
  const focusedPosList = [];
  const chapterPointIndices = [0];

  CHAPTERS.forEach((ch, idx) => {
    if (idx === 0) {
      const p = new THREE.Vector3(...ch.cameraPos);
      posList.push(p);
      lookList.push(new THREE.Vector3(...ch.cameraTarget));
      focusedPosList.push(p.clone());
    } else {
      const [bx, , bz] = ch.buildingCenter;
      const spec = DISPLAY_SPECS[idx];
      const framed = spec
        ? computeFocusedCameraPose({
            displayWorldPos: spec.worldPos,
            screenW: spec.screenW,
            screenH: spec.screenH,
            fovDeg,
            viewportWidth,
            viewportHeight,
          })
        : { cameraPos: ch.cameraPos, cameraTarget: ch.cameraTarget };

      // 1. Exterior approach in front of the building
      posList.push(new THREE.Vector3(...ch.approachPos));
      lookList.push(new THREE.Vector3(...ch.approachTarget));

      // 2. Doorway threshold (aligned straight with the open doorway, z = bz + 2.75)
      posList.push(new THREE.Vector3(bx, 1.48, bz + 2.75));
      lookList.push(new THREE.Vector3(bx, 1.45, bz - 1.4));

      // 3. Focused perpendicular display pose inside the room
      const fp = new THREE.Vector3(...framed.cameraPos);
      posList.push(fp);
      lookList.push(new THREE.Vector3(...framed.cameraTarget));
      chapterPointIndices.push(posList.length - 1);
      focusedPosList.push(fp.clone());

      // 4. Clean straight exit back through doorway before turning toward next building
      if (idx < CHAPTERS.length - 1) {
        posList.push(new THREE.Vector3(bx, 2.25, bz + 4.85));
        lookList.push(new THREE.Vector3(bx, 1.3, bz + 0.5));
      }
    }
  });
  return { posList, lookList, focusedPosList, chapterPointIndices };
}

export default function CameraRig({
  chapterFloatRef,
  smoothFloatRef,
  onArrivedChapterChange,
  onDisplayBoundsChange,
  reducedMotion = false,
  ambientRef,
  hemiRef,
  keyLightRef,
  lampIntensityRef,
  windowGlowRef,
}) {
  const { camera, scene, size } = useThree();
  const pointer = useRef({ x: 0, y: 0 });
  const currentFloat = useRef(0);
  const lastArrivedRef = useRef(null);
  const lastBoundsRef = useRef(null);
  const prevCamPos = useRef(new THREE.Vector3(...CHAPTERS[0].cameraPos));
  const smoothedLook = useRef(new THREE.Vector3(...CHAPTERS[0].cameraTarget));

  const { camCurve, lookCurve, targetVecs, chapterPointIndices, maxWpIdx } = useMemo(() => {
    const { posList, lookList, focusedPosList, chapterPointIndices: cpIdx } = buildWaypoints(
      size.width || 1440,
      size.height || 900,
      camera.fov || 42
    );
    return {
      camCurve: new THREE.CatmullRomCurve3(posList, false, 'catmullrom', 0.25),
      lookCurve: new THREE.CatmullRomCurve3(lookList, false, 'catmullrom', 0.25),
      targetVecs: focusedPosList,
      chapterPointIndices: cpIdx,
      maxWpIdx: posList.length - 1,
    };
  }, [size.width, size.height, camera.fov]);
  const tempPos = useMemo(() => new THREE.Vector3(), []);
  const tempLook = useMemo(() => new THREE.Vector3(), []);
  const tempLookTarget = useMemo(() => new THREE.Vector3(), []);
  const tempLightPos = useMemo(() => new THREE.Vector3(), []);
  const tempColorA = useMemo(() => new THREE.Color(), []);
  const tempColorB = useMemo(() => new THREE.Color(), []);

  useEffect(() => {
    if (reducedMotion) return;
    const onMove = (e) => {
      pointer.current.x = ((e.clientX / window.innerWidth) * 2 - 1) * 0.08;
      pointer.current.y = -((e.clientY / window.innerHeight) * 2 - 1) * 0.05;
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => window.removeEventListener('pointermove', onMove);
  }, [reducedMotion]);

  useFrame((_, delta) => {
    const maxIdx = CHAPTERS.length - 1;
    const targetFloat = THREE.MathUtils.clamp(chapterFloatRef.current || 0, 0, maxIdx);

    const isProgrammatic = isProgrammaticScrollActive();

    if (reducedMotion) {
      currentFloat.current = targetFloat;
    } else {
      // Slower, more cinematic damping (2.9) for manual scrolling; preserve 4.2 for programmatic navbar jumps
      const posRate = isProgrammatic ? 4.2 : 2.9;
      const damp = 1 - Math.exp(-posRate * Math.min(delta, 0.1));
      currentFloat.current = THREE.MathUtils.lerp(currentFloat.current, targetFloat, damp);
    }

    const f = currentFloat.current;
    if (smoothFloatRef) smoothFloatRef.current = f;

    let splineT = 0;
    if (f > 0) {
      const i = Math.floor(f);
      const frac = f - i;
      const startWp = chapterPointIndices[i] ?? 0;
      const endWp = chapterPointIndices[Math.min(maxIdx, i + 1)] ?? maxWpIdx;
      const wpFloat = startWp + frac * (endWp - startWp);
      splineT = THREE.MathUtils.clamp(wpFloat / maxWpIdx, 0, 1);
    }

    camCurve.getPoint(splineT, tempPos);
    lookCurve.getPoint(splineT, tempLook);

    const nearestIdx = Math.round(f);
    const floatDiff = Math.abs(f - nearestIdx);

    // Smoothly snap perpendicular to the physical display as the camera settles inside a building
    if (nearestIdx >= 1 && nearestIdx <= maxIdx && floatDiff < 0.08) {
      const spec = DISPLAY_SPECS[nearestIdx];
      const settleT = 1 - floatDiff / 0.08;
      const smoothSettle = settleT * settleT * (3 - 2 * settleT);
      tempPos.lerp(targetVecs[nearestIdx], smoothSettle);
      if (spec) {
        const framed = computeFocusedCameraPose({
          displayWorldPos: spec.worldPos,
          screenW: spec.screenW,
          screenH: spec.screenH,
          fovDeg: camera.fov || 42,
          viewportWidth: size.width || 1440,
          viewportHeight: size.height || 900,
        });
        tempLookTarget.set(...framed.cameraTarget);
        tempLook.lerp(tempLookTarget, smoothSettle);
      }
    }

    if (size.width < 1024 && f < 0.75) {
      const heroWeight = 1 - f / 0.75;
      tempPos.y = THREE.MathUtils.lerp(tempPos.y, 11.4, heroWeight);
      tempPos.z = THREE.MathUtils.lerp(tempPos.z, 28.5, heroWeight);
      tempLook.y = THREE.MathUtils.lerp(tempLook.y, 4.8, heroWeight);
    }

    if (!reducedMotion) {
      const parallaxScale = f < 0.5 ? 1.4 : 0;
      tempPos.x += pointer.current.x * parallaxScale;
      tempPos.y += pointer.current.y * parallaxScale;
    }

    camera.position.copy(tempPos);
    if (reducedMotion) {
      smoothedLook.current.copy(tempLook);
    } else {
      const lookRate = isProgrammatic ? 6.2 : 4.5;
      const lookDamp = 1 - Math.exp(-lookRate * Math.min(delta, 0.1));
      smoothedLook.current.lerp(tempLook, lookDamp);
    }
    camera.lookAt(smoothedLook.current);

    // Position-based arrival detection with strict perpendicular alignment & hysteresis
    const dt = Math.max(delta, 0.001);
    const camSpeed = camera.position.distanceTo(prevCamPos.current) / dt;
    prevCamPos.current.copy(camera.position);

    let nextArrived = lastArrivedRef.current;

    if (nearestIdx >= 1 && nearestIdx <= maxIdx) {
      const distToPose = camera.position.distanceTo(targetVecs[nearestIdx]);
      const enterReady =
        distToPose < 0.22 && floatDiff < 0.045 && (reducedMotion || camSpeed < 2.2);
      const keepReady =
        lastArrivedRef.current === nearestIdx && distToPose < 0.45 && floatDiff < 0.12;

      if (enterReady || keepReady) {
        nextArrived = nearestIdx;
      } else {
        nextArrived = null;
      }
    } else {
      nextArrived = null;
    }

    if (nextArrived !== lastArrivedRef.current) {
      lastArrivedRef.current = nextArrived;
      onArrivedChapterChange?.(nextArrived);
      if (nextArrived === null) {
        lastBoundsRef.current = null;
        onDisplayBoundsChange?.(null);
      }
    }

    if (nextArrived !== null && DISPLAY_SPECS[nextArrived]) {
      const spec = DISPLAY_SPECS[nextArrived];
      const bounds = projectDisplayScreenBounds({
        displayWorldPos: spec.worldPos,
        screenW: spec.screenW,
        screenH: spec.screenH,
        camera,
        viewportWidth: size.width || 1440,
        viewportHeight: size.height || 900,
      });
      if (bounds) {
        const prev = lastBoundsRef.current;
        const changed =
          !prev ||
          Math.abs(prev.left - bounds.left) >= 1 ||
          Math.abs(prev.top - bounds.top) >= 1 ||
          Math.abs(prev.width - bounds.width) >= 1 ||
          Math.abs(prev.height - bounds.height) >= 1;
        if (changed) {
          lastBoundsRef.current = bounds;
          onDisplayBoundsChange?.(bounds);
        }
      }
    }

    // Continuous background, fog, lighting & evening lamp interpolation
    const i = Math.floor(f);
    const j = Math.min(maxIdx, i + 1);
    const alpha = f - i;
    const chA = CHAPTERS[i];
    const chB = CHAPTERS[j];

    tempColorA.set(chA.skyColor);
    tempColorB.set(chB.skyColor);
    tempColorA.lerp(tempColorB, alpha);

    if (scene.background instanceof THREE.Color) {
      scene.background.copy(tempColorA);
    }
    if (scene.fog) {
      tempColorA.set(chA.fogColor);
      tempColorB.set(chB.fogColor);
      scene.fog.color.copy(tempColorA.lerp(tempColorB, alpha));
    }

    if (ambientRef?.current) {
      ambientRef.current.intensity = THREE.MathUtils.lerp(
        chA.ambientIntensity,
        chB.ambientIntensity,
        alpha
      );
    }
    if (hemiRef?.current) {
      hemiRef.current.intensity = THREE.MathUtils.lerp(
        chA.hemiIntensity,
        chB.hemiIntensity,
        alpha
      );
      tempColorA.set(chA.hemiSkyColor);
      tempColorB.set(chB.hemiSkyColor);
      hemiRef.current.color.copy(tempColorA.lerp(tempColorB, alpha));

      tempColorA.set(chA.hemiGroundColor);
      tempColorB.set(chB.hemiGroundColor);
      hemiRef.current.groundColor.copy(tempColorA.lerp(tempColorB, alpha));
    }
    if (keyLightRef?.current) {
      keyLightRef.current.intensity = THREE.MathUtils.lerp(
        chA.keyLightIntensity,
        chB.keyLightIntensity,
        alpha
      );
      tempColorA.set(chA.keyLightColor);
      tempColorB.set(chB.keyLightColor);
      keyLightRef.current.color.copy(tempColorA.lerp(tempColorB, alpha));

      tempLightPos.set(...chA.keyLightPos).lerp(
        tempPos.set(...chB.keyLightPos),
        alpha
      );
      keyLightRef.current.position.copy(tempLightPos);
    }

    if (lampIntensityRef) {
      lampIntensityRef.current = THREE.MathUtils.lerp(
        chA.lampIntensity,
        chB.lampIntensity,
        alpha
      );
    }
    if (windowGlowRef) {
      windowGlowRef.current = THREE.MathUtils.lerp(
        chA.windowGlow,
        chB.windowGlow,
        alpha
      );
    }
  });

  return null;
}
