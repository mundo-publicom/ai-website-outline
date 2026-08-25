import type { Transition, Variants } from "motion/react";

/**
 * Shared motion language. Everything is short, eased-out and mostly opacity +
 * small translation — the flow should feel quick, not animated.
 */
export const EASE_OUT: Transition["ease"] = [0.22, 0.61, 0.36, 1];

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 8 },
  visible: { opacity: 1, y: 0 },
};

export const stagger = (delayChildren = 0.04): Variants => ({
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.05, delayChildren },
  },
});

export const stepTransition: Transition = { duration: 0.28, ease: EASE_OUT };
