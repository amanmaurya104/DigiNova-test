export const animationConfig = {
  defaultDuration: 0.6,
  defaultEase: [0.6, -0.05, 0.01, 0.99] as [number, number, number, number],
  staggerDelay: 0.1,
  pageTransitionDuration: 0.4,
  reducedMotion: typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches,
};

