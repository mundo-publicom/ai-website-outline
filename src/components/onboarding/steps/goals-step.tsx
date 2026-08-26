"use client";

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
import { useOnboarding } from "@/lib/onboarding-store";
import { stepLabel } from "@/lib/wizard";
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
  const { profile, toggleGoal } = useOnboarding();

  return (
    <StepFrame
      eyebrow={stepLabel("goals")}
      title="What would you like your website to help you do?"
      helper="Pick as many as you like. There are no wrong answers."
      onBack={onBack}
      onNext={onNext}
      nextDisabled={profile.goals.length === 0}
      footnote={
        profile.goals.length > 0
          ? `${profile.goals.length} selected`
          : "Pick at least one to continue."
      }
    >
      <div
        role="group"
        aria-label="Business goals"
        className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3"
      >
        {BUSINESS_GOALS.map((goal) => {
          const Icon = ICONS[goal.icon] ?? Sparkles;
          const selected = profile.goals.includes(goal.id);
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
      </div>
    </StepFrame>
  );
}
