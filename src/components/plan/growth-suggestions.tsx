"use client";

import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { EASE_OUT } from "@/components/common/motion";
import type { GrowthSuggestion, WebsitePlan } from "@/lib/types";
import { cn } from "@/lib/utils";

const IMPACT_STYLES: Record<GrowthSuggestion["impact"], string> = {
  High: "bg-primary/12 text-primary",
  Medium: "bg-secondary text-secondary-foreground",
  "Quick win": "bg-chart-2/15 text-chart-2",
};

export function GrowthSuggestions({ plan }: { plan: WebsitePlan }) {
  return (
    <div className="grid gap-3 sm:grid-cols-2">
      {plan.growth.map((item, index) => (
        <motion.article
          key={item.title}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.32, delay: Math.min(index, 6) * 0.04, ease: EASE_OUT }}
          className="flex h-full flex-col rounded-2xl border border-border bg-card p-5 sm:p-6"
        >
          <div className="flex items-start justify-between gap-3">
            <h3 className="text-pretty font-heading text-[0.95rem] leading-snug font-semibold">
              {item.title}
            </h3>
            <span
              className={cn(
                "shrink-0 rounded-4xl px-2 py-0.5 text-xs font-medium",
                IMPACT_STYLES[item.impact],
              )}
            >
              {item.impact}
            </span>
          </div>
          <p className="mt-2.5 flex-1 text-pretty text-sm leading-relaxed text-muted-foreground">
            {item.detail}
          </p>
          <span
            aria-hidden
            className="mt-4 inline-flex items-center gap-1 text-xs font-medium text-muted-foreground"
          >
            We can set this up for you
            <ArrowUpRight className="size-3.5" />
          </span>
        </motion.article>
      ))}
    </div>
  );
}
