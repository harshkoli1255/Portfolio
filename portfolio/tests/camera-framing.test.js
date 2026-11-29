import test from 'node:test';
import assert from 'node:assert/strict';
import { DISPLAY_SPECS, computeFocusedCameraPose } from '../src/experience/CameraFramingController.js';

test('computeFocusedCameraPose frames physical screens within target viewport coverage across desktop widths', () => {
  const viewports = [
    { w: 1024, h: 768 },
    { w: 1440, h: 900 },
    { w: 1920, h: 1080 },
  ];

  for (const vp of viewports) {
    for (const spec of Object.values(DISPLAY_SPECS)) {
      const pose = computeFocusedCameraPose({
        displayWorldPos: spec.worldPos,
        screenW: spec.screenW,
        screenH: spec.screenH,
        fovDeg: 42,
        viewportWidth: vp.w,
        viewportHeight: vp.h,
      });

      assert.ok(
        pose.projectedWidthRatio <= 0.94 && pose.projectedWidthRatio >= 0.72,
        `Width ratio out of bounds (${pose.projectedWidthRatio.toFixed(3)}) for ${spec.id} at ${vp.w}x${vp.h}`
      );
      assert.ok(
        pose.projectedHeightRatio <= 0.88 && pose.projectedHeightRatio >= 0.65,
        `Height ratio out of bounds (${pose.projectedHeightRatio.toFixed(3)}) for ${spec.id} at ${vp.w}x${vp.h}`
      );
      assert.ok(
        pose.distance > 1.8 && pose.distance < 3.6,
        `Camera distance out of room bounds (${pose.distance.toFixed(2)}) for ${spec.id}`
      );
    }
  }
});
