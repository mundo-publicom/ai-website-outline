"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Check, Loader2 } from "lucide-react";
import { Logo } from "@/components/common/logo";
import { EASE_OUT } from "@/components/common/motion";
import { cn } from "@/lib/utils";

const STAGES = [
  "Analyzing your business…",
  "Understanding your services…",
  "Planning your website…",
  "Preparing recommendations…",
] as const;

const STAGE_MS = 1100;

/**
 * A short, honest processing screen. It runs on a timer in phase 1; in phase 2
 * the same component can be driven by progress events from the planning API.
 */
export function Processing({
  businessName,
  onDone,
}: {
  businessName: string;
  onDone: () => void;
}) {
  const [stage, setStage] = useState(0);

  useEffect(() => {
    if (stage >= STAGES.length) {
      const timer = window.setTimeout(onDone, 420);
      return () => window.clearTimeout(timer);
    }
    const timer = window.setTimeout(() => setStage((s) => s + 1), STAGE_MS);
    return () => window.clearTimeout(timer);
  }, [stage, onDone]);

  const progress = Math.min(stage / STAGES.length, 1);

  return (
    <div className="flex min-h-dvh flex-col">
      <div className="mx-auto flex w-full max-w-3xl items-center px-5 py-5 sm:px-8">
        <Logo />
      </div>

      <main
        className="mx-auto flex w-full max-w-lg flex-1 flex-col justify-center px-5 pb-24 sm:px-8"
        aria-live="polite"
        aria-busy={stage < STAGES.length}
      >
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: EASE_OUT }}
        >
          <p className="text-xs font-medium tracking-wide text-primary uppercase">
            Building your plan
          </p>
          <h1 className="mt-3 text-balance font-heading text-2xl leading-tight font-semibold sm:text-3xl">
            {businessName
              ? `Putting together a plan for ${businessName}`
              : "Putting together your plan"}
          </h1>
          <p className="mt-3 text-muted-foreground">
            This takes just a moment. You don&rsquo;t need to do anything.
          </p>

          <div className="mt-8 h-1 overflow-hidden rounded-full bg-border">
            <motion.div
              className="h-full rounded-full bg-primary"
              initial={{ width: "4%" }}
              animate={{ width: `${Math.max(progress * 100, 4)}%` }}
              transition={{ duration: 0.6, ease: EASE_OUT }}
            />
          </div>

          <ol className="mt-8 space-y-1">
            {STAGES.map((label, index) => {
              const done = index < stage;
              const active = index === stage;
              return (
                <li
                  key={label}
                  className={cn(
                    "flex items-center gap-3 rounded-xl px-3 py-3 transition-colors duration-300",
                    active ? "bg-card" : "bg-transparent",
                  )}
                >
                  <span
                    className={cn(
                      "flex size-6 shrink-0 items-center justify-center rounded-full border transition-colors duration-300",
                      done
                        ? "border-primary bg-primary text-primary-foreground"
                        : active
                          ? "border-primary/40 text-primary"
                          : "border-border text-transparent",
                    )}
                  >
                    <AnimatePresence mode="wait" initial={false}>
                      {done ? (
                        <motion.span
                          key="check"
                          initial={{ scale: 0.4, opacity: 0 }}
                          animate={{ scale: 1, opacity: 1 }}
                          transition={{ duration: 0.2, ease: EASE_OUT }}
                        >
                          <Check className="size-3.5" strokeWidth={3} />
                        </motion.span>
                      ) : active ? (
                        <motion.span key="spin" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                          <Loader2 className="size-3.5 animate-spin" />
                        </motion.span>
                      ) : null}
                    </AnimatePresence>
                  </span>
                  <span
                    className={cn(
                      "text-sm transition-colors duration-300",
                      done
                        ? "text-muted-foreground"
                        : active
                          ? "font-medium text-foreground"
                          : "text-muted-foreground/50",
                    )}
                  >
                    {label}
                  </span>
                </li>
              );
            })}
          </ol>
        </motion.div>
      </main>
    </div>
  );
}
