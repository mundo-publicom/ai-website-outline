"use client";

import { Globe, LayoutDashboard, Megaphone, type LucideIcon } from "lucide-react";
import { Switch } from "@/components/ui/switch";
import { StepFrame } from "@/components/onboarding/step-frame";
import { useOnboarding } from "@/lib/onboarding-store";
import { stepLabel } from "@/lib/wizard";
import { ADDONS } from "@/lib/catalog";
import { cn } from "@/lib/utils";

const ICONS: Record<string, LucideIcon> = {
  Globe,
  LayoutDashboard,
  Megaphone,
};

export function AddonsStep({
  onNext,
  onBack,
}: {
  onNext: () => void;
  onBack: () => void;
}) {
  const { profile, toggleAddon } = useOnboarding();

  return (
    <StepFrame
      eyebrow={stepLabel("addons")}
      title="What else would you like help with?"
      helper="Your website is included. Add anything else that would make your life easier."
      onBack={onBack}
      onNext={onNext}
      nextDisabled={profile.addons.length === 0}
      footnote={
        profile.addons.length === 0
          ? "Pick at least one to continue."
          : "You're not committing to anything — this just shapes your plan."
      }
    >
      <div className="grid gap-3 lg:grid-cols-3">
        {ADDONS.map((addon) => {
          const Icon = ICONS[addon.icon] ?? Globe;
          const selected = profile.addons.includes(addon.id);
          return (
            <div
              key={addon.id}
              className={cn(
                "flex h-full flex-col rounded-2xl border p-5 transition-[border-color,background-color] duration-200",
                selected ? "border-primary/70 bg-accent/40" : "border-border bg-card",
              )}
            >
              <div className="flex items-start justify-between gap-4">
                <span
                  className={cn(
                    "flex size-10 items-center justify-center rounded-xl transition-colors",
                    selected
                      ? "bg-primary/12 text-primary"
                      : "bg-muted text-muted-foreground",
                  )}
                >
                  <Icon className="size-5" />
                </span>
                <Switch
                  checked={selected}
                  onCheckedChange={() => toggleAddon(addon.id)}
                  aria-label={`Include ${addon.label}`}
                />
              </div>

              <div className="mt-4 flex flex-wrap items-center gap-2">
                <h2 className="font-heading text-base font-semibold">{addon.label}</h2>
                {addon.recommended ? (
                  <span className="rounded-4xl bg-primary/10 px-2 py-0.5 text-xs font-medium text-primary">
                    Included
                  </span>
                ) : null}
              </div>
              <p className="mt-1.5 text-pretty text-sm leading-relaxed text-muted-foreground">
                {addon.tagline}
              </p>

              <ul className="mt-4 space-y-1.5 border-t border-border/70 pt-4">
                {addon.includes.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2 text-sm text-muted-foreground"
                  >
                    <span
                      aria-hidden
                      className={cn(
                        "mt-1.75 size-1.5 shrink-0 rounded-full transition-colors",
                        selected ? "bg-primary" : "bg-border",
                      )}
                    />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>
    </StepFrame>
  );
}
