/**
 * Pure scrollspy calculation for Quick View mode.
 * Determines the active chapter index using actual section bounding rectangles
 * relative to a dynamic activation line positioned just below the fixed navbar.
 *
 * @param {Object} params
 * @param {Array<{ id: string, top: number, bottom: number }>} params.sections
 * @param {number} params.activationY - Viewport Y coordinate of the activation line (navbar bottom + offset)
 * @param {number} params.scrollY
 * @param {number} params.innerHeight
 * @param {number} params.scrollHeight
 * @returns {number} Active chapter index (0..sections.length - 1)
 */
export function computeQuickViewActiveIndex({
  sections,
  activationY,
  scrollY,
  innerHeight,
  scrollHeight,
}) {
  if (!sections || sections.length === 0) return 0;

  if (scrollY <= 12) return 0;

  if (scrollHeight > innerHeight && scrollY + innerHeight >= scrollHeight - 24) {
    return sections.length - 1;
  }

  let activeIdx = 0;
  for (let i = 0; i < sections.length; i++) {
    const { top } = sections[i];
    if (top <= activationY) {
      activeIdx = i;
    } else {
      break;
    }
  }
  return activeIdx;
}

/**
 * Reads live navbar height and computes the viewport activation Y line.
 */
export function getNavbarActivationOffset(extraOffset = 28) {
  if (typeof document === 'undefined') return 100;
  const header = document.querySelector('header');
  const navBar = header?.firstElementChild || header;
  const rect = navBar ? navBar.getBoundingClientRect() : null;
  const navBottom = rect && rect.height > 0 ? rect.bottom : 72;
  return Math.round(navBottom + extraOffset);
}

/**
 * Measures live section bounding rectangles in Quick View for the given anchor IDs.
 */
export function measureQuickViewSections(anchorIds) {
  if (typeof document === 'undefined') return [];
  return anchorIds.map((id) => {
    const el = document.getElementById(id);
    if (!el) return { id, top: Number.POSITIVE_INFINITY, bottom: Number.POSITIVE_INFINITY };
    const rect = el.getBoundingClientRect();
    return { id, top: rect.top, bottom: rect.bottom };
  });
}
