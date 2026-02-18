export const hover3dConfig = {
  maxRotation: 15,
  perspective: 1000,
  scale: 1.05,
};

export const calculate3dTransform = (
  x: number,
  y: number,
  element: HTMLElement
) => {
  const rect = element.getBoundingClientRect();
  const centerX = rect.left + rect.width / 2;
  const centerY = rect.top + rect.height / 2;
  
  const deltaX = (x - centerX) / rect.width;
  const deltaY = (y - centerY) / rect.height;
  
  const rotateX = deltaY * hover3dConfig.maxRotation;
  const rotateY = -deltaX * hover3dConfig.maxRotation;
  
  return {
    rotateX,
    rotateY,
    scale: hover3dConfig.scale,
  };
};

