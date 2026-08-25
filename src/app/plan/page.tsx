"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "motion/react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Logo } from "@/components/common/logo";
import { Processing } from "@/components/plan/processing";
import { PlanDashboard } from "@/components/plan/plan-dashboard";
import { EASE_OUT } from "@/components/common/motion";
import { useOnboarding } from "@/lib/onboarding-store";
import { requestPlan } from "@/lib/plan-engine";
import { isBusinessStepValid } from "@/lib/wizard";
import type { WebsitePlan } from "@/lib/types";

export default function PlanPage() {
  const router = useRouter();
  const { profile, hydrated } = useOnboarding();
  const [plan, setPlan] = useState<WebsitePlan | null>(null);
  const [animationDone, setAnimationDone] = useState(false);

  const hasDetails = isBusinessStepValid(profile);

  useEffect(() => {
    if (!hydrated || !hasDetails) return;
    let cancelled = false;
    // The request runs alongside the processing animation rather than after
    // it, so a slower real API in phase 2 simply extends the same screen.
    void requestPlan(profile).then((result) => {
      if (!cancelled) setPlan(result);
    });
    return () => {
      cancelled = true;
    };
    // Generated once per visit: editing details elsewhere shouldn't restart
    // the animation while the merchant is reading their plan.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [hydrated, hasDetails]);

  useEffect(() => {
    router.prefetch("/onboarding");
  }, [router]);

  if (!hydrated) {
    return (
      <div className="flex min-h-dvh items-center justify-center">
        <span className="sr-only">Loading your plan</span>
      </div>
    );
  }

  if (!hasDetails) return <EmptyState />;

  // Show the dashboard only once the plan has arrived AND the processing
  // animation has played out — whichever finishes last.
  if (!plan || !animationDone) {
    return (
      <Processing
        businessName={profile.businessName}
        onDone={() => setAnimationDone(true)}
      />
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.35, ease: EASE_OUT }}
    >
      <PlanDashboard profile={profile} plan={plan} />
    </motion.div>
  );
}

function EmptyState() {
  return (
    <div className="flex min-h-dvh flex-col">
      <div className="mx-auto flex w-full max-w-3xl items-center px-5 py-5 sm:px-8">
        <Logo />
      </div>
      <main className="mx-auto flex w-full max-w-md flex-1 flex-col justify-center px-5 pb-24 text-center sm:px-8">
        <h1 className="text-balance font-heading text-2xl font-semibold sm:text-3xl">
          We need a few details first
        </h1>
        <p className="mt-3 text-pretty leading-relaxed text-muted-foreground">
          Tell us your business name and what you do, and we&rsquo;ll build your
          website plan.
        </p>
        <Button size="2xl" asChild className="mt-8">
          <Link href="/onboarding">Get Started</Link>
        </Button>
      </main>
    </div>
  );
}
