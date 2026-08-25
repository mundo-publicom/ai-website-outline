"use client";

import { motion } from "motion/react";
import {
  CalendarCheck,
  ListChecks,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Tag,
  TrendingUp,
  type LucideIcon,
} from "lucide-react";
import { StepFrame } from "@/components/onboarding/step-frame";
import { EASE_OUT } from "@/components/common/motion";
import { useOnboarding } from "@/lib/onboarding-store";
import { BUSINESS_GOALS } from "@/lib/catalog";
import { cn } from "@/lib/utils";

const ICONS: Record<string, LucideIcon> = {
  TrendingUp,
  ListChecks,
  Tag,
  Phone,
  MessageCircle,
  CalendarCheck,
  ShoppingBag,
  MapPin,
  ShieldCheck,
};

export function GoalsStep({
  onNext,
  onBack,
}: {
  onNext: () => void;
  onBack: () => void;
}) {
  const { profile, toggleGoal, update } = useOnboarding();
  const auto = profile.goalsAutoRecommended;

  function chooseAuto() {
    update({ goalsAutoRecommended: true, goals: [] });
  }

  const canContinue = auto || profile.goals.length > 0;

  return (
    <StepFrame
      eyebrow="Step 3 of 4"
      title="What would you like your website to help you do?"
      helper="Pick as many as you like. There are no wrong answers — and you can let us decide."
      onBack={onBack}
      onNext={onNext}
      nextDisabled={!canContinue}
      footnote={
        auto
          ? "We'll choose goals based on what works for businesses like yours."
          : profile.goals.length > 0
            ? `${profile.goals.length} selected`
            : "Pick at least one, or let us recommend."
      }
    >
      <div className="space-y-4">
        {/* The prominent escape hatch — most merchants genuinely don't know. */}
        <button
          type="button"
          aria-pressed={auto}
          onClick={chooseAuto}
          className={cn(
            "group relative flex w-full items-start gap-4 rounded-2xl border p-5 text-left sm:items-center",
            "transition-[border-color,background-color,box-shadow] duration-200",
            "hover:border-primary/50 focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/40",
            auto
              ? "border-primary bg-accent/60 shadow-[0_8px_28px_-16px_rgba(0,0,0,0.3)]"
              : "border-primary/30 bg-card",
          )}
        >
          <span
            className={cn(
              "flex size-11 shrink-0 items-center justify-center rounded-xl transition-colors",
              auto
                ? "bg-primary text-primary-foreground"
                : "bg-primary/10 text-primary",
            )}
          >
            <Sparkles className="size-5" />
          </span>
          <span className="min-w-0">
            <span className="flex flex-wrap items-center gap-2">
              <span className="font-heading text-base font-semibold">
                I&rsquo;m not sure — recommend it for me
              </span>
              <span className="rounded-4xl bg-primary/10 px-2 py-0.5 text-xs font-medium text-primary">
                Most popular
              </span>
            </span>
            <span className="mt-1 block text-pretty text-sm leading-relaxed text-muted-foreground">
              We&rsquo;ll pick the goals that work best for your kind of business.
              You can always change them later.
            </span>
          </span>
        </button>

        <div className="flex items-center gap-4 py-1">
          <span className="h-px flex-1 bg-border" />
          <span className="text-xs font-medium text-muted-foreground">
            or choose your own
          </span>
          <span className="h-px flex-1 bg-border" />
        </div>

        <motion.div
          animate={{ opacity: auto ? 0.55 : 1 }}
          transition={{ duration: 0.24, ease: EASE_OUT }}
          role="group"
          aria-label="Business goals"
          className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3"
        >
          {BUSINESS_GOALS.map((goal) => {
            const Icon = ICONS[goal.icon] ?? Sparkles;
            const selected = !auto && profile.goals.includes(goal.id);
            return (
              <button
                key={goal.id}
                type="button"
                role="checkbox"
                aria-checked={selected}
                onClick={() => toggleGoal(goal.id)}
                className={cn(
                  "flex items-start gap-3 rounded-xl border p-4 text-left",
                  "transition-[border-color,background-color] duration-200",
                  "hover:border-primary/40 focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/40",
                  selected ? "border-primary/70 bg-accent/50" : "border-border bg-card",
                )}
              >
                <span
                  className={cn(
                    "flex size-9 shrink-0 items-center justify-center rounded-lg transition-colors",
                    selected
                      ? "bg-primary/12 text-primary"
                      : "bg-muted text-muted-foreground",
                  )}
                >
                  <Icon className="size-4.5" />
                </span>
                <span className="min-w-0">
                  <span className="block text-sm leading-snug font-medium">
                    {goal.label}
                  </span>
                  <span className="mt-0.5 block text-xs text-muted-foreground">
                    {goal.hint}
                  </span>
                </span>
              </button>
            );
          })}
        </motion.div>
      </div>
    </StepFrame>
  );
}
