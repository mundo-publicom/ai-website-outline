"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { ArrowRight, Clock3 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { EASE_OUT } from "@/components/common/motion";

const REASSURANCE = [
  "No technical questions",
  "No credit card",
  "About 2 minutes",
];

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div
        aria-hidden
        className="bg-dotted pointer-events-none absolute inset-0 opacity-70 [mask-image:radial-gradient(ellipse_70%_60%_at_50%_0%,black,transparent)]"
      />
      <div className="relative mx-auto w-full max-w-6xl px-5 pt-16 pb-14 sm:px-8 sm:pt-24 sm:pb-20">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: EASE_OUT }}
          className="mx-auto max-w-2xl text-center"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1.5 text-xs font-medium text-muted-foreground">
            <Clock3 className="size-3.5" />
            From a few details to a full website plan
          </span>

          <h1 className="mt-6 text-balance font-heading text-[2.5rem] leading-[1.05] font-semibold sm:text-6xl">
            Build your business website
          </h1>

          <p className="mx-auto mt-5 max-w-xl text-pretty text-lg leading-relaxed text-muted-foreground sm:text-xl">
            Tell us about your business. We&rsquo;ll help turn it into a
            professional website.
          </p>

          <div className="mt-9 flex flex-col items-center gap-3">
            <Button size="2xl" asChild className="w-full sm:w-auto">
              <Link href="/onboarding">
                Get Started
                <ArrowRight data-icon="inline-end" />
              </Link>
            </Button>
            <ul className="flex flex-wrap items-center justify-center gap-x-5 gap-y-1.5 text-sm text-muted-foreground">
              {REASSURANCE.map((item) => (
                <li key={item} className="flex items-center gap-1.5">
                  <span aria-hidden className="size-1 rounded-full bg-primary/60" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.14, ease: EASE_OUT }}
          className="mt-14 sm:mt-20"
        >
          <BrowserPreview />
        </motion.div>
      </div>
    </section>
  );
}

/**
 * A calm, abstract representation of the plan the merchant will get. It is
 * deliberately non-literal — no fake screenshots, no invented brand.
 */
function BrowserPreview() {
  const pages = ["Home", "Services", "Pricing", "Gallery", "Book"];
  return (
    <div className="mx-auto max-w-3xl overflow-hidden rounded-2xl border border-border bg-card shadow-[0_2px_4px_rgba(0,0,0,0.03),0_24px_60px_-30px_rgba(0,0,0,0.28)]">
      <div className="flex items-center gap-2 border-b border-border bg-canvas px-4 py-3">
        <span className="flex gap-1.5" aria-hidden>
          <span className="size-2.5 rounded-full bg-border" />
          <span className="size-2.5 rounded-full bg-border" />
          <span className="size-2.5 rounded-full bg-border" />
        </span>
        <span className="ml-2 truncate rounded-md bg-background px-2.5 py-1 text-xs text-muted-foreground">
          your-business.com
        </span>
      </div>

      <div className="grid gap-6 p-6 sm:grid-cols-[1.15fr_1fr] sm:p-8">
        <div>
          <p className="text-xs font-medium tracking-wide text-muted-foreground uppercase">
            Recommended homepage
          </p>
          <div className="mt-4 space-y-2.5">
            {[
              { label: "Hero section", w: "w-full", tall: true },
              { label: "Services", w: "w-11/12" },
              { label: "Gallery", w: "w-10/12" },
              { label: "Reviews", w: "w-9/12" },
              { label: "Location & hours", w: "w-11/12" },
              { label: "Book an appointment", w: "w-8/12" },
            ].map((row) => (
              <div
                key={row.label}
                className={`flex items-center rounded-lg border border-border/80 bg-canvas px-3 ${
                  row.tall ? "h-14" : "h-9"
                } ${row.w}`}
              >
                <span className="text-xs text-muted-foreground">{row.label}</span>
              </div>
            ))}
          </div>
        </div>

        <div>
          <p className="text-xs font-medium tracking-wide text-muted-foreground uppercase">
            Recommended pages
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            {pages.map((page) => (
              <span
                key={page}
                className="rounded-lg border border-border bg-canvas px-2.5 py-1.5 text-xs font-medium"
              >
                {page}
              </span>
            ))}
          </div>

          <p className="mt-7 text-xs font-medium tracking-wide text-muted-foreground uppercase">
            Recommended features
          </p>
          <div className="mt-4 space-y-2">
            {["Click-to-call", "Online booking", "Google Maps", "Photo gallery"].map(
              (feature) => (
                <div key={feature} className="flex items-center gap-2 text-sm">
                  <span aria-hidden className="size-1.5 rounded-full bg-primary" />
                  <span className="text-muted-foreground">{feature}</span>
                </div>
              ),
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
