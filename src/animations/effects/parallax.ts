export const parallaxConfig = {
  speed: 0.5,
  smooth: 10,
};

export const getParallaxOffset = (scrollY: number, speed: number = 0.5) => {
  return scrollY * speed;
};

