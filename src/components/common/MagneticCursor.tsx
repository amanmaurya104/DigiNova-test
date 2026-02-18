"use client";

import { useEffect, useRef } from "react";
import { useMousePosition } from "@/hooks/useMousePosition";
import { calculateMagneticOffset } from "@/animations/effects/magnetic";

interface MagneticCursorProps {
  children: React.ReactNode;
  strength?: number;
  className?: string;
}

export const MagneticCursor = ({
  children,
  strength = 0.3,
  className = "",
}: MagneticCursorProps) => {
  const ref = useRef<HTMLDivElement>(null);
  const mousePosition = useMousePosition();

  useEffect(() => {
    if (!ref.current) return;

    const element = ref.current;
    const rect = element.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;

    const offset = calculateMagneticOffset(
      mousePosition.x,
      mousePosition.y,
      centerX,
      centerY,
      strength
    );

    element.style.transform = `translate(${offset.x}px, ${offset.y}px)`;
  }, [mousePosition, strength]);

  return (
    <div ref={ref} className={`transition-transform duration-300 ease-out ${className}`}>
      {children}
    </div>
  );
};

