# Mobile Optimization Report — Tiny Tech Town V9

- **Adaptive Three.js DPR & FOV (`portfolio/src/experience/ExperienceCanvas.jsx`)**:
  - Compact viewports (`< 768px`) use `dpr={[1, 1.35]}` and `fov: 50` (desktop stays `dpr={[1, 1.75]}` and `fov: 45`).
- **Offscreen & Reduced Motion Suspension**:
  - `frameloop={isHidden ? 'never' : reducedMotion ? 'demand' : 'always'}` prevents GPU/CPU drain when backgrounded or when reduced motion is preferred.
- **Quick View**: Loads independently of `ExperienceCanvas` when toggled on.
