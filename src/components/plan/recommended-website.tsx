"use client";

import { motion } from "motion/react";
import { FileText, Sparkles } from "lucide-react";
import { EASE_OUT } from "@/components/common/motion";
import type { WebsitePlan } from "@/lib/types";

export function RecommendedWebsite({ plan }: { plan: WebsitePlan }) {
  return (
    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
      {plan.pages.map((page, index) => (
        <motion.article
          key={page.name}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.32, delay: Math.min(index, 8) * 0.04, ease: EASE_OUT }}
          className="flex h-full flex-col rounded-2xl border border-border bg-card p-5"
        >
          <div className="flex items-center gap-2.5">
            <span className="flex size-8 items-center justify-center rounded-lg bg-muted text-muted-foreground">
              <FileText className="size-4" />
            </span>
            <h3 className="font-heading text-[0.95rem] font-semibold">{page.name}</h3>
          </div>
          <p className="mt-3 flex-1 text-pretty text-sm leading-relaxed text-muted-foreground">
            {page.purpose}
          </p>
          {page.reason ? (
            <p className="mt-3 inline-flex items-start gap-1.5 border-t border-border/70 pt-3 text-xs text-primary">
              <Sparkles className="mt-px size-3.5 shrink-0" />
              {page.reason}
            </p>
          ) : null}
        </motion.article>
      ))}
    </div>
  );
}
