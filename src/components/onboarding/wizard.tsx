"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AnimatePresence } from "motion/react";
import { Logo } from "@/components/common/logo";
import { Button } from "@/components/ui/button";
import { ProgressRail } from "@/components/onboarding/progress-rail";
import { BusinessStep } from "@/components/onboarding/steps/business-step";
import { SourceStep } from "@/components/onboarding/steps/source-step";
import { WebsiteStep } from "@/components/onboarding/steps/website-step";
import { UploadStep } from "@/components/onboarding/steps/upload-step";
import { GoalsStep } from "@/components/onboarding/steps/goals-step";
import { AddonsStep } from "@/components/onboarding/steps/addons-step";
import { ContactStep } from "@/components/onboarding/steps/contact-step";
import { useOnboarding } from "@/lib/onboarding-store";
import {
  type Phase,
  type StepId,
  nextStep,
  phaseOf,
  previousStep,
} from "@/lib/wizard";

/** Where a merchant lands when they click a completed phase in the rail. */
const PHASE_ENTRY: Record<Phase, StepId> = {
  Business: "business",
  Information: "source",
  Goals: "goals",
  Contact: "contact",
};

export function Wizard() {
  const router = useRouter();
  const { profile, hydrated, submit } = useOnboarding();
  const [step, setStep] = useState<StepId>("business");

  const goNext = useCallback(() => {
    const next = nextStep(step, profile);
    if (next) setStep(next);
  }, [step, profile]);

  /** The end of the flow: stamp the hand-off, then show the confirmation. */
  const finish = useCallback(() => {
    submit();
    router.push("/thank-you");
  }, [submit, router]);

  const goBack = useCallback(() => {
    const previous = previousStep(step, profile);
    if (previous) setStep(previous);
    else router.push("/");
  }, [step, profile, router]);

  // Scroll back to the question whenever the screen changes.
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [step]);

  // Prefetch the confirmation so the hand-off lands immediately.
  useEffect(() => {
    router.prefetch("/thank-you");
  }, [router]);

  return (
    <div className="flex min-h-dvh flex-col">
      <header className="sticky top-0 z-30 border-b border-border/70 bg-background/85 backdrop-blur-md">
        <div className="mx-auto w-full max-w-3xl px-5 sm:px-8">
          <div className="flex h-16 items-center justify-between gap-4">
            <Logo />
            <Button variant="ghost" size="lg" asChild className="text-muted-foreground">
              <Link href="/">Save &amp; exit</Link>
            </Button>
          </div>
          <div className="pb-3.5">
            <ProgressRail
              current={phaseOf(step)}
              onJump={(phase) => setStep(PHASE_ENTRY[phase])}
            />
          </div>
        </div>
      </header>

      <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col px-5 pt-10 sm:px-8 sm:pt-14">
        {hydrated ? (
          <AnimatePresence mode="wait" initial={false}>
            {step === "business" ? (
              <BusinessStep key="business" onNext={goNext} />
            ) : null}
            {step === "source" ? (
              <SourceStep key="source" onNext={goNext} onBack={goBack} />
            ) : null}
            {step === "source-detail" && profile.source === "website" ? (
              <WebsiteStep key="website" onNext={goNext} onBack={goBack} />
            ) : null}
            {step === "source-detail" && profile.source === "upload" ? (
              <UploadStep key="upload" onNext={goNext} onBack={goBack} />
            ) : null}
            {step === "goals" ? (
              <GoalsStep key="goals" onNext={goNext} onBack={goBack} />
            ) : null}
            {step === "addons" ? (
              <AddonsStep key="addons" onNext={goNext} onBack={goBack} />
            ) : null}
            {step === "contact" ? (
              <ContactStep key="contact" onSubmit={finish} onBack={goBack} />
            ) : null}
          </AnimatePresence>
        ) : (
          <WizardSkeleton />
        )}
      </main>
    </div>
  );
}

function WizardSkeleton() {
  return (
    <div className="animate-pulse space-y-8" aria-hidden>
      <div className="space-y-3">
        <div className="h-3 w-24 rounded bg-muted" />
        <div className="h-9 w-3/4 rounded bg-muted" />
        <div className="h-5 w-1/2 rounded bg-muted" />
      </div>
      <div className="space-y-4">
        <div className="h-12 rounded-xl bg-muted" />
        <div className="h-24 rounded-xl bg-muted" />
        <div className="h-12 rounded-xl bg-muted" />
      </div>
    </div>
  );
}
