import Link from "next/link";
import { cn } from "@/lib/utils";

/**
 * `tone="inverted"` is for the transparent header sitting over the hero video,
 * where the evergreen badge has nothing to sit against.
 */
export function Logo({
  className,
  tone = "default",
}: {
  className?: string;
  tone?: "default" | "inverted";
}) {
  return (
    <Link
      href="/"
      className={cn(
        "inline-flex items-center gap-2.5 rounded-lg transition-opacity hover:opacity-80 focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/40",
        tone === "inverted" && "text-white focus-visible:ring-white/50",
        className,
      )}
    >
      <span
        className={cn(
          "flex size-8 items-center justify-center rounded-lg transition-colors",
          tone === "inverted"
            ? "bg-white/15 text-white ring-1 ring-white/25 backdrop-blur-sm"
            : "bg-primary text-primary-foreground",
        )}
      >
        <svg viewBox="0 0 24 24" fill="none" className="size-4.5" aria-hidden>
          <path
            d="M4 8.5 12 4l8 4.5v7L12 20l-8-4.5v-7Z"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinejoin="round"
          />
          <path d="M12 12v8M4 8.5 12 13l8-4.5" stroke="currentColor" strokeWidth="1.75" strokeLinejoin="round" />
        </svg>
      </span>
      <span className="font-heading text-[0.975rem] font-semibold tracking-tight">
        SiteReady
      </span>
    </Link>
  );
}
