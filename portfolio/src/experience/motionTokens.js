export const EASE_OUT = [0.23, 1, 0.32, 1];
export const EASE_IN_OUT = [0.77, 0, 0.175, 1];
export const EASE_DRAWER = [0.32, 0.72, 0, 1];

export const BUTTON_SPRING = {
  type: 'spring',
  stiffness: 620,
  damping: 38,
  mass: 0.5,
};

export const NAV_SPRING = {
  type: 'spring',
  stiffness: 560,
  damping: 38,
};

export const MODAL_TRANSITION = {
  duration: 0.2,
  ease: EASE_OUT,
};

export const IMAGE_CROSSFADE = {
  duration: 0.24,
  ease: EASE_OUT,
};

export const FILTER_LAYOUT_SPRING = {
  duration: 0.22,
  ease: EASE_OUT,
};
