"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";
import { fadeInUp, scaleUp } from "@/animations/variants";
import { useMousePosition } from "@/hooks/useMousePosition";
import { calculate3dTransform } from "@/animations/effects/hover3d";
import { useEffect, useRef, useState } from "react";

interface AnimatedCardProps {
  children: ReactNode;
  className?: string;
  hover3d?: boolean;
  delay?: number;
  onClick?: () => void;
}

export const AnimatedCard = ({
  children,
  className = "",
  hover3d = false,
  delay = 0,
  onClick,
}: AnimatedCardProps) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const mousePosition = useMousePosition();
  const [transform, setTransform] = useState({ rotateX: 0, rotateY: 0, scale: 1 });

  useEffect(() => {
    if (!hover3d || !cardRef.current) return;

    const handleMouseMove = (e: MouseEvent) => {
      const transform = calculate3dTransform(e.clientX, e.clientY, cardRef.current!);
      setTransform(transform);
    };

    const handleMouseLeave = () => {
      setTransform({ rotateX: 0, rotateY: 0, scale: 1 });
    };

    const card = cardRef.current;
    card.addEventListener("mousemove", handleMouseMove);
    card.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      card.removeEventListener("mousemove", handleMouseMove);
      card.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, [hover3d]);

  return (
    <motion.div
      ref={cardRef}
      variants={fadeInUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-100px" }}
      transition={{ delay }}
      whileHover={hover3d ? undefined : { scale: 1.02, y: -5 }}
      style={
        hover3d
          ? {
              transform: `perspective(1000px) rotateX(${transform.rotateX}deg) rotateY(${transform.rotateY}deg) scale(${transform.scale})`,
              transformStyle: "preserve-3d",
            }
          : undefined
      }
      className={`rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-shadow duration-300 ${onClick ? "cursor-pointer" : ""} ${className || "bg-white dark:bg-gray-900"}`}
      onClick={onClick}
    >
      {children}
    </motion.div>
  );
};

