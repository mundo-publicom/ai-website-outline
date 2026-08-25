"use client";

import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * The workhorse of this flow: a large, obviously-tappable card that replaces
 * radios, checkboxes and selects everywhere a merchant has to choose.
 */
export function SelectCard({
  selected,
  onSelect,
  icon,
  title,
  description,
  badge,
  meta,
  multi = false,
  className,
  children,
}: {
  selected: boolean;
  onSelect: () => void;
  icon?: React.ReactNode;
  title: string;
  description?: string;
  badge?: React.ReactNode;
  meta?: React.ReactNode;
  /** Renders a square (checkbox-ish) marker instead of a round one. */
  multi?: boolean;
  className?: string;
  children?: React.ReactNode;
}) {
  return (
    <button
      type="button"
      role={multi ? "checkbox" : "radio"}
      aria-checked={selected}
      onClick={onSelect}
      className={cn(
        "group relative flex w-full flex-col gap-1 rounded-2xl border bg-card p-5 text-left",
        "transition-[border-color,box-shadow,background-color,transform] duration-200 ease-out",
        "hover:border-primary/40 hover:shadow-[0_1px_2px_rgba(0,0,0,0.04),0_8px_24px_-12px_rgba(0,0,0,0.16)]",
        "focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/40",
        "active:translate-y-px motion-reduce:transition-none motion-reduce:active:translate-y-0",
        selected
          ? "border-primary/70 bg-accent/40 shadow-[0_1px_2px_rgba(0,0,0,0.04),0_8px_24px_-14px_rgba(0,0,0,0.2)]"
          : "border-border",
        className,
      )}
    >
      <span
        aria-hidden
        className={cn(
          "absolute top-4 right-4 flex size-5 items-center justify-center border transition-all duration-200",
          multi ? "rounded-md" : "rounded-full",
          selected
            ? "border-primary bg-primary text-primary-foreground"
            : "border-border bg-background text-transparent group-hover:border-primary/40",
        )}
      >
        <Check className={cn("size-3 transition-transform duration-200", selected ? "scale-100" : "scale-50")} strokeWidth={3} />
      </span>

      {icon ? (
        <span
          className={cn(
            "mb-3 flex size-10 items-center justify-center rounded-xl border transition-colors duration-200",
            selected
              ? "border-primary/30 bg-primary/10 text-primary"
              : "border-border bg-muted text-muted-foreground group-hover:text-foreground",
          )}
        >
          {icon}
        </span>
      ) : null}

      <span className="block pr-8 font-heading text-[0.975rem] leading-snug font-semibold">
        {title}
      </span>

      {description ? (
        <span className="mt-1 block text-pretty text-sm leading-relaxed text-muted-foreground">
          {description}
        </span>
      ) : null}

      {badge || meta ? (
        <span className="mt-auto flex flex-wrap items-center gap-x-2.5 gap-y-1 pt-4">
          {badge}
          {meta}
        </span>
      ) : null}
      {children}
    </button>
  );
}
