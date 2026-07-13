export const duration = {
  instant: 150,
  fast: 250,
  base: 400,
  slow: 700,
  slower: 800,
  cinematic: 1200,
  cinematicLong: 2000,
};

export const easing = {
  smooth: "cubic-bezier(0.22, 1, 0.36, 1)",
  inOutSoft: "cubic-bezier(0.65, 0, 0.35, 1)",
  linear: "linear",
};

export const delay = {
  none: 0,
  short: 100,
  medium: 200,
  long: 400,
};

export const stagger = {
  step: 100,
  stepMin: 80,
  stepMax: 120,
  cap: 5,
};

export const reveal = {
  offsetY: 22,
  threshold: 0.12,
  rootMargin: "0px 0px -8% 0px",
  duration: duration.slow,
  easing: easing.smooth,
  once: true,
};

export const imageLoad = {
  duration: duration.cinematic,
  easing: easing.smooth,
  fromBlur: "8px",
  fromBrightness: 0.5,
};

export const heroImageGrade = {
  filter: "grayscale(45%) contrast(1.05) brightness(0.62)",
};

export const heroOverlay = {
  gradient:
    "linear-gradient(180deg, rgba(9,12,22,.38) 0%, rgba(9,12,22,.22) 45%, rgba(6,8,15,.7) 100%)",
};
