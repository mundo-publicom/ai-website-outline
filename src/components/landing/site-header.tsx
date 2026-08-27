"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Logo } from "@/components/common/logo";
import { ThemeToggle } from "@/components/common/theme-toggle";
import { EASE_OUT } from "@/components/common/motion";
import { cn } from "@/lib/utils";

const LINKS = [
  { href: "#how-it-works", label: "How it works" },
  { href: "#example", label: "Example" },
];

/**
 * `overlay` is for pages that open on the dark hero video: the bar starts
 * transparent and inverted, and takes on its normal surface the moment the
 * page scrolls off the hero — or the mobile menu needs something to sit on.
 */
export function SiteHeader({ overlay = false }: { overlay?: boolean }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    setScrolled(latest > 10);
  });

  const inverted = overlay && !scrolled && !menuOpen;

  return (
    <header
      className={cn(
        "sticky top-0 z-40 border-b transition-[background-color,border-color,box-shadow,backdrop-filter] duration-300",
        // In overlay mode the bar gives up its 4rem of layout height so the
        // hero starts at the top of the page and the bar paints over it. The
        // hero's own top padding is what keeps the copy clear of it.
        overlay && "-mb-16",
        inverted
          ? "border-transparent bg-transparent"
          : "backdrop-blur-md " +
              (scrolled
                ? "border-border bg-background/95 shadow-[0_1px_20px_-12px_rgba(0,0,0,0.4)]"
                : "border-transparent bg-background/70"),
      )}
    >
      <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between gap-4 px-5 sm:px-8">
        <Logo tone={inverted ? "inverted" : "default"} />

        <nav className="hidden items-center gap-7 md:flex">
          {LINKS.map((link) => (
            <NavLink key={link.href} href={link.href} inverted={inverted}>
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-1 sm:gap-2">
          <ThemeToggle
            className={cn(
              inverted && "text-white/80 hover:bg-white/10 hover:text-white",
            )}
          />
          <Button
            size="lg"
            asChild
            className={cn(
              inverted && "bg-white text-[#0d121c] hover:bg-white/90 focus-visible:ring-white/50",
            )}
          >
            <Link href="/onboarding">Get Started</Link>
          </Button>
          <Button
            variant="ghost"
            size="icon-lg"
            className={cn(
              "text-muted-foreground md:hidden",
              inverted && "text-white/80 hover:bg-white/10 hover:text-white",
            )}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X className="size-5" /> : <Menu className="size-5" />}
          </Button>
        </div>
      </div>

      <AnimatePresence>
        {menuOpen ? (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: EASE_OUT }}
            className="border-t border-border bg-background/95 backdrop-blur-md md:hidden"
          >
            <div className="mx-auto flex w-full max-w-6xl flex-col gap-1 px-5 py-3 sm:px-8">
              {LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="rounded-lg px-2 py-2.5 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}

/** A link whose underline grows from the centre on hover. */
function NavLink({
  href,
  inverted,
  children,
}: {
  href: string;
  inverted: boolean;
  children: React.ReactNode;
}) {
  return (
    <motion.a
      href={href}
      initial="rest"
      whileHover="hover"
      className={cn(
        "relative py-1 text-sm font-medium transition-colors",
        inverted
          ? "text-white/75 hover:text-white"
          : "text-muted-foreground hover:text-foreground",
      )}
    >
      {children}
      <motion.span
        aria-hidden
        variants={{
          rest: { scaleX: 0 },
          hover: { scaleX: 1 },
        }}
        transition={{ duration: 0.3, ease: EASE_OUT }}
        className={cn(
          "absolute -bottom-0.5 left-0 h-px w-full origin-center",
          inverted ? "bg-white" : "bg-primary",
        )}
      />
    </motion.a>
  );
}
