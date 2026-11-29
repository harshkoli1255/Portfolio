# UI Regression Test Report (`UI_REGRESSION_TEST_REPORT.md`)

## V7 Verification Summary
- **Unit & Framing Tests (`18/18` passing)**:
  - `tests/camera-framing.test.js` (1/1)
  - `tests/camera-validation.test.js` (1/1)
  - `tests/data-normalization.test.js` (9/9)
  - `tests/living-project-structures.test.js` (5/5)
  - `tests/scroll-director.test.js` (2/2)
- **Production Build**: `npm run build` in `portfolio/` passed in `5.56s` with zero CSS optimization warnings.
- **Playwright End-to-End (`http://localhost:5173/`)**:
  - `hiddenDuringApproach: true`
  - All 6 buildings arrived (`about`, `work`, `skills`, `open-source`, `blog`, `contact`) at `90%` width × `82%` height (`1440×900`)
  - `noSampleTitles: true` (unsupported sample roles/locations filtered)
  - `skillDetailOpened: true`, `ossFilterWorked: true`, `mapEscapeWorked: true`, `quickViewWorked: true`
  - `mobileOverflow: false` (`390×844`)
  - `consoleErrors: []`, `pageErrors: []`
