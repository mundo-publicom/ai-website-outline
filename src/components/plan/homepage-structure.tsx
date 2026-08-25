"use client";

import { motion } from "motion/react";
import { EASE_OUT } from "@/components/common/motion";
import type { WebsitePlan } from "@/lib/types";

/**
 * The homepage rendered as a vertical stack so merchants can see the order of
 * the page, not just a list of names.
 */
export function HomepageStructure({ plan }: { plan: WebsitePlan }) {
  return (
    <div className="overflow-hidden rounded-3xl border border-border bg-card">
      <div className="border-b border-border bg-canvas px-6 py-5 sm:px-8">
        <p className="text-xs font-medium tracking-wide text-muted-foreground uppercase">
          Top of the page
        </p>
        <p className="mt-3 text-balance font-heading text-xl leading-snug font-semibold sm:text-2xl">
          &ldquo;{plan.heroHeadline}&rdquo;
        </p>
        <p className="mt-1.5 text-muted-foreground">{plan.heroSubline}</p>
      </div>

      <ol className="p-4 sm:p-6">
        {plan.homepageSections.map((section, index) => (
          <motion.li
            key={section.name}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: Math.min(index, 8) * 0.05, ease: EASE_OUT }}
            className="relative flex gap-4 pb-4 last:pb-0"
          >
            <div className="flex flex-col items-center">
              <span className="flex size-7 shrink-0 items-center justify-center rounded-lg border border-border bg-canvas font-mono text-[0.7rem] text-muted-foreground">
                {index + 1}
              </span>
              {index < plan.homepageSections.length - 1 ? (
                <span aria-hidden className="mt-1 w-px flex-1 bg-border" />
              ) : null}
            </div>
            <div className="min-w-0 flex-1 rounded-xl border border-border/70 bg-canvas px-4 py-3.5">
              <h3 className="font-heading text-sm font-semibold">{section.name}</h3>
              <p className="mt-1 text-pretty text-sm leading-relaxed text-muted-foreground">
                {section.detail}
              </p>
            </div>
          </motion.li>
        ))}
      </ol>
    </div>
  );
}
