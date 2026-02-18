import { Variants, Transition } from "framer-motion";
import { animationConfig } from "@/config/animation";

export const defaultTransition: Transition = {
  duration: animationConfig.defaultDuration,
  ease: animationConfig.defaultEase,
};

export const createStaggerVariants = (
  childVariants: Variants,
  staggerDelay: number = animationConfig.staggerDelay
): Variants => ({
  hidden: {
    opacity: 0,
  },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: staggerDelay,
      delayChildren: 0.2,
    },
  },
});

export const shouldReduceMotion = (): boolean => {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
};

