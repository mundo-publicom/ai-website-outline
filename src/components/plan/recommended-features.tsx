"use client";

import { motion } from "motion/react";
import { Check } from "lucide-react";
import { EASE_OUT } from "@/components/common/motion";
import type { WebsitePlan } from "@/lib/types";

export function RecommendedFeatures({ plan }: { plan: WebsitePlan }) {
  return (
    <ul className="grid gap-x-8 gap-y-px overflow-hidden rounded-3xl border border-border bg-border sm:grid-cols-2 sm:gap-x-px">
      {plan.features.map((feature, index) => (
        <motion.li
          key={feature.name}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.3, delay: Math.min(index, 10) * 0.03, ease: EASE_OUT }}
          className="flex items-start gap-3.5 bg-card p-5 sm:p-6"
        >
          <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-primary/12 text-primary">
            <Check className="size-3" strokeWidth={3} />
          </span>
          <span className="min-w-0">
            <span className="block font-heading text-[0.95rem] font-semibold">
              {feature.name}
            </span>
            <span className="mt-1 block text-pretty text-sm leading-relaxed text-muted-foreground">
              {feature.why}
            </span>
          </span>
        </motion.li>
      ))}
    </ul>
  );
}
