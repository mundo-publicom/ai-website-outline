import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export function ClosingCta() {
  return (
    <section className="border-t border-border/70 bg-canvas">
      <div className="mx-auto w-full max-w-6xl px-5 py-16 text-center sm:px-8 sm:py-24">
        <h2 className="mx-auto max-w-xl text-balance font-heading text-3xl font-semibold sm:text-4xl">
          Your business deserves to be found online
        </h2>
        <p className="mx-auto mt-4 max-w-md text-pretty text-lg text-muted-foreground">
          Start with what you already know about your business. We&rsquo;ll take it
          from there.
        </p>
        <Button size="2xl" asChild className="mt-8 w-full sm:w-auto">
          <Link href="/onboarding">
            Get Started
            <ArrowRight data-icon="inline-end" />
          </Link>
        </Button>
      </div>
    </section>
  );
}
