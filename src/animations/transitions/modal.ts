import { Transition } from "framer-motion";

export const modalTransition: Transition = {
  duration: 0.3,
  ease: [0.6, -0.05, 0.01, 0.99],
};

export const modalBackdropVariants = {
  hidden: {
    opacity: 0,
  },
  visible: {
    opacity: 1,
    transition: modalTransition,
  },
  exit: {
    opacity: 0,
    transition: modalTransition,
  },
};

export const modalContentVariants = {
  hidden: {
    opacity: 0,
    scale: 0.9,
    y: 20,
  },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: modalTransition,
  },
  exit: {
    opacity: 0,
    scale: 0.9,
    y: 20,
    transition: modalTransition,
  },
};

