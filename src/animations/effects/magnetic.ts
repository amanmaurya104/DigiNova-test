export const magneticConfig = {
  strength: 0.3,
  radius: 100,
};

export const calculateMagneticOffset = (
  x: number,
  y: number,
  elementX: number,
  elementY: number,
  strength: number = 0.3
) => {
  const dx = x - elementX;
  const dy = y - elementY;
  const distance = Math.sqrt(dx * dx + dy * dy);
  
  if (distance < magneticConfig.radius) {
    const force = (1 - distance / magneticConfig.radius) * strength;
    return {
      x: dx * force,
      y: dy * force,
    };
  }
  
  return { x: 0, y: 0 };
};

