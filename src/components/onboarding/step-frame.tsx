"use client";

import { motion } from "motion/react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { EASE_OUT } from "@/components/common/motion";
import { cn } from "@/lib/utils";

/**
 * Every wizard screen shares this frame: an eyebrow, one large question, an
 * optional helper line, the content, and a sticky action bar.
 */
export function StepFrame({
  eyebrow,
  title,
  helper,
  children,
  onBack,
  onNext,
  nextLabel = "Continue",
  nextDisabled = false,
  nextHidden = false,
  secondary,
  footnote,
}: {
  eyebrow?: string;
  title: string;
  helper?: string;
  children: React.ReactNode;
  onBack?: () => void;
  onNext?: () => void;
  nextLabel?: string;
  nextDisabled?: boolean;
  nextHidden?: boolean;
  secondary?: React.ReactNode;
  footnote?: React.ReactNode;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.26, ease: EASE_OUT }}
      className="flex w-full flex-col"
    >
      <header className="mb-8 sm:mb-10">
        {eyebrow ? (
          <p className="mb-2.5 text-xs font-medium tracking-wide text-primary uppercase">
            {eyebrow}
          </p>
        ) : null}
        <h1 className="text-balance font-heading text-[1.75rem] leading-tight font-semibold sm:text-4xl">
          {title}
        </h1>
        {helper ? (
          <p className="mt-3 max-w-lg text-pretty leading-relaxed text-muted-foreground sm:text-lg">
            {helper}
          </p>
        ) : null}
      </header>

      <div>{children}</div>

      <div
        className={cn(
          "sticky bottom-0 z-10 mt-10 -mx-5 border-t border-border/70 bg-background/85 px-5 py-4 backdrop-blur-md sm:-mx-8 sm:px-8 sm:py-5",
        )}
      >
        <div className="flex items-center gap-3">
          {onBack ? (
            <Button variant="ghost" size="xl" onClick={onBack} className="shrink-0">
              <ArrowLeft data-icon="inline-start" />
              <span className="hidden sm:inline">Back</span>
            </Button>
          ) : null}

          <div className="min-w-0 flex-1">{secondary}</div>

          {!nextHidden && onNext ? (
            <Button size="xl" onClick={onNext} disabled={nextDisabled} className="shrink-0">
              {nextLabel}
              <ArrowRight data-icon="inline-end" />
            </Button>
          ) : null}
        </div>
        {footnote ? (
          <p className="mt-2.5 text-xs text-muted-foreground">{footnote}</p>
        ) : null}
      </div>
    </motion.div>
  );
}
