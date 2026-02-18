import { Transition } from "framer-motion";

export const pageTransition: Transition = {
  duration: 0.4,
  ease: [0.6, -0.05, 0.01, 0.99],
};

export const pageVariants = {
  initial: {
    opacity: 0,
    y: 20,
  },
  animate: {
    opacity: 1,
    y: 0,
    transition: pageTransition,
  },
  exit: {
    opacity: 0,
    y: -20,
    transition: pageTransition,
  },
};

