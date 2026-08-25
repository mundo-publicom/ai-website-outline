"use client";

import { motion } from "motion/react";
import { EASE_OUT } from "@/components/common/motion";

export function PlanSectionShell({
  eyebrow,
  title,
  description,
  action,
  index = 0,
  children,
}: {
  eyebrow: string;
  title: string;
  description?: string;
  action?: React.ReactNode;
  /** Position in the dashboard, used to stagger the reveal. */
  index?: number;
  children: React.ReactNode;
}) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: Math.min(index, 5) * 0.07, ease: EASE_OUT }}
      className="scroll-mt-24"
    >
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
        <div className="max-w-xl">
          <p className="text-xs font-medium tracking-wide text-primary uppercase">
            {eyebrow}
          </p>
          <h2 className="mt-2 text-balance font-heading text-2xl font-semibold sm:text-[1.75rem]">
            {title}
          </h2>
          {description ? (
            <p className="mt-2 text-pretty leading-relaxed text-muted-foreground">
              {description}
            </p>
          ) : null}
        </div>
        {action}
      </div>
      {children}
    </motion.section>
  );
}
