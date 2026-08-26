"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Logo } from "@/components/common/logo";
import { ThemeToggle } from "@/components/common/theme-toggle";
import { Confirmation } from "@/components/thank-you/confirmation";
import { useOnboarding } from "@/lib/onboarding-store";

export default function ThankYouPage() {
  const { profile, hydrated } = useOnboarding();

  if (!hydrated) {
    return (
      <div className="flex min-h-dvh items-center justify-center">
        <span className="sr-only">Loading</span>
      </div>
    );
  }

  // Reached without going through the flow — nothing to confirm.
  if (!profile.submittedAt) return <EmptyState />;

  return <Confirmation profile={profile} />;
}

function EmptyState() {
  return (
    <div className="flex min-h-dvh flex-col">
      <div className="mx-auto flex w-full max-w-3xl items-center justify-between px-5 py-5 sm:px-8">
        <Logo />
        <ThemeToggle />
      </div>
      <main className="mx-auto flex w-full max-w-md flex-1 flex-col justify-center px-5 pb-24 text-center sm:px-8">
        <h1 className="text-balance font-heading text-2xl font-semibold sm:text-3xl">
          There&rsquo;s nothing here yet
        </h1>
        <p className="mt-3 text-pretty leading-relaxed text-muted-foreground">
          Tell us about your business and leave us your details, and we&rsquo;ll get
          back to you.
        </p>
        <Button size="2xl" asChild className="mt-8">
          <Link href="/onboarding">Get Started</Link>
        </Button>
      </main>
    </div>
  );
}
