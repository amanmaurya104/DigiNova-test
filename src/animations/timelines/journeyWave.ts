export const journeyWaveTimeline = {
  duration: 2,
  ease: [0.6, -0.05, 0.01, 0.99],
  steps: [
    { time: 0, opacity: 0, y: 50 },
    { time: 0.3, opacity: 1, y: 0 },
    { time: 0.7, opacity: 1, y: 0 },
    { time: 1, opacity: 0, y: -50 },
  ],
};

