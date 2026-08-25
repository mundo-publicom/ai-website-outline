"use client";

import { MotionConfig } from "motion/react";

/**
 * Honour the OS "reduce motion" setting: transforms are dropped, opacity is
 * kept, so nothing is ever left invisible for a merchant who opted out.
 */
export function MotionProvider({ children }: { children: React.ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
