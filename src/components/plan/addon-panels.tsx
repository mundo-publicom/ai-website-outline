"use client";

import { LayoutDashboard, Megaphone } from "lucide-react";
import type { WebsitePlan } from "@/lib/types";

export function AddonPanels({ plan }: { plan: WebsitePlan }) {
  const panels = [
    plan.backendTools.length > 0
      ? {
          icon: LayoutDashboard,
          title: "Business tools",
          blurb: "The tools that run behind your website, so the work reaches you.",
          items: plan.backendTools,
        }
      : null,
    plan.marketingPlan.length > 0
      ? {
          icon: Megaphone,
          title: "Marketing plan",
          blurb: "How we'd get your business in front of more local customers.",
          items: plan.marketingPlan,
        }
      : null,
  ].filter(Boolean) as {
    icon: typeof LayoutDashboard;
    title: string;
    blurb: string;
    items: string[];
  }[];

  if (panels.length === 0) return null;

  return (
    <div className="grid gap-3 lg:grid-cols-2">
      {panels.map((panel) => (
        <article
          key={panel.title}
          className="rounded-3xl border border-border bg-card p-6 sm:p-8"
        >
          <div className="flex items-center gap-3">
            <span className="flex size-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
              <panel.icon className="size-5" />
            </span>
            <h3 className="font-heading text-lg font-semibold">{panel.title}</h3>
          </div>
          <p className="mt-3 text-pretty leading-relaxed text-muted-foreground">
            {panel.blurb}
          </p>
          <ul className="mt-5 space-y-2.5 border-t border-border/70 pt-5">
            {panel.items.map((item) => (
              <li key={item} className="flex items-start gap-2.5 text-sm">
                <span
                  aria-hidden
                  className="mt-1.75 size-1.5 shrink-0 rounded-full bg-primary"
                />
                <span className="text-pretty leading-relaxed text-muted-foreground">
                  {item}
                </span>
              </li>
            ))}
          </ul>
        </article>
      ))}
    </div>
  );
}
