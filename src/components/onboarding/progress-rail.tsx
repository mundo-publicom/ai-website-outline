"use client";

import { Check } from "lucide-react";
import { PHASES, type Phase } from "@/lib/wizard";
import { cn } from "@/lib/utils";

/**
 * Business → Information → Goals → Plan. Completed phases are clickable so a
 * merchant can jump back without using the browser's back button.
 */
export function ProgressRail({
  current,
  onJump,
}: {
  current: Phase;
  onJump?: (phase: Phase) => void;
}) {
  const currentIndex = PHASES.indexOf(current);

  return (
    <nav aria-label="Progress" className="w-full">
      <ol className="flex items-center gap-1.5 sm:gap-2">
        {PHASES.map((phase, index) => {
          const done = index < currentIndex;
          const active = index === currentIndex;
          const clickable = done && Boolean(onJump);

          return (
            <li key={phase} className="flex flex-1 items-center gap-1.5 sm:gap-2">
              <button
                type="button"
                disabled={!clickable}
                onClick={() => clickable && onJump?.(phase)}
                aria-current={active ? "step" : undefined}
                className={cn(
                  "flex min-w-0 flex-1 flex-col gap-1.5 rounded-lg py-1 text-left transition-opacity",
                  clickable
                    ? "cursor-pointer hover:opacity-70 focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/40"
                    : "cursor-default",
                )}
              >
                <span
                  aria-hidden
                  className={cn(
                    "h-1 w-full rounded-full transition-colors duration-500",
                    done || active ? "bg-primary" : "bg-border",
                  )}
                />
                <span
                  className={cn(
                    "flex items-center gap-1 truncate text-xs font-medium transition-colors duration-300",
                    active
                      ? "text-foreground"
                      : done
                        ? "text-muted-foreground"
                        : "text-muted-foreground/60",
                  )}
                >
                  {done ? <Check className="size-3 shrink-0" strokeWidth={3} /> : null}
                  <span className="truncate">{phase}</span>
                </span>
              </button>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
