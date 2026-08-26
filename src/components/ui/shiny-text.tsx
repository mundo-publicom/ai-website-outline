import { cn } from "@/lib/utils";

/**
 * A pill with a highlight sweeping slowly across it. The sweep is a separate,
 * `aria-hidden` layer so the label underneath keeps its own contrast in both
 * themes, and it stops entirely under `prefers-reduced-motion`.
 */
export function ShinyText({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <span className={cn("relative isolate inline-flex overflow-hidden", className)}>
      {children}
      <span
        aria-hidden
        className="animate-shine pointer-events-none absolute inset-0 bg-[linear-gradient(100deg,transparent_25%,var(--shine)_50%,transparent_75%)]"
      />
    </span>
  );
}
