"use client";

import Link from "next/link";
import { FileText, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Logo } from "@/components/common/logo";
import { PlanSectionShell } from "@/components/plan/section";
import { BusinessSummary } from "@/components/plan/business-summary";
import { RecommendedWebsite } from "@/components/plan/recommended-website";
import { HomepageStructure } from "@/components/plan/homepage-structure";
import { RecommendedFeatures } from "@/components/plan/recommended-features";
import { AddonPanels } from "@/components/plan/addon-panels";
import { GrowthSuggestions } from "@/components/plan/growth-suggestions";
import { BuildCta } from "@/components/plan/build-cta";
import { BriefDialog } from "@/components/plan/brief-dialog";
import { useOnboarding } from "@/lib/onboarding-store";
import type { MerchantProfile, WebsitePlan } from "@/lib/types";

export function PlanDashboard({
  profile,
  plan,
}: {
  profile: MerchantProfile;
  plan: WebsitePlan;
}) {
  const { reset } = useOnboarding();
  const showAddons = plan.backendTools.length > 0 || plan.marketingPlan.length > 0;

  return (
    <div className="flex min-h-dvh flex-col">
      <header className="sticky top-0 z-30 border-b border-border/70 bg-background/85 backdrop-blur-md">
        <div className="mx-auto flex h-16 w-full max-w-5xl items-center justify-between gap-4 px-5 sm:px-8">
          <Logo />
          <div className="flex items-center gap-2">
            <BriefDialog profile={profile} plan={plan}>
              <Button variant="ghost" size="lg" className="hidden sm:inline-flex">
                <FileText data-icon="inline-start" />
                View brief
              </Button>
            </BriefDialog>
            <Button variant="outline" size="lg" asChild>
              <Link href="/onboarding" onClick={reset}>
                <RotateCcw data-icon="inline-start" />
                <span className="hidden sm:inline">Start over</span>
                <span className="sm:hidden">Reset</span>
              </Link>
            </Button>
          </div>
        </div>
      </header>

      <main className="mx-auto w-full max-w-5xl flex-1 px-5 py-10 sm:px-8 sm:py-14">
        <div className="space-y-14 sm:space-y-20">
          <div>
            <p className="mb-4 text-xs font-medium tracking-wide text-primary uppercase">
              Your business website plan
            </p>
            <BusinessSummary profile={profile} plan={plan} />
          </div>

          <PlanSectionShell
            eyebrow="Recommended website"
            index={0}
            title="The pages your website needs"
            description="Each page has a job. Together they cover everything a customer needs before they get in touch."
          >
            <RecommendedWebsite plan={plan} />
          </PlanSectionShell>

          <PlanSectionShell
            eyebrow="Homepage"
            index={1}
            title="How your homepage should be laid out"
            description="Top to bottom, in the order that turns a visitor into a customer."
          >
            <HomepageStructure plan={plan} />
          </PlanSectionShell>

          <PlanSectionShell
            eyebrow="Features"
            index={2}
            title="What your website should be able to do"
            description="Chosen for your kind of business and what you told us you want."
          >
            <RecommendedFeatures plan={plan} />
          </PlanSectionShell>

          {showAddons ? (
            <PlanSectionShell
              eyebrow="Add-ons"
              index={3}
              title="The extras you asked for"
              description="Included in your plan because you selected them."
            >
              <AddonPanels plan={plan} />
            </PlanSectionShell>
          ) : null}

          <PlanSectionShell
            eyebrow="Growth"
            index={4}
            title="How to get more customers online"
            description="A short list of things that reliably work for local businesses like yours."
          >
            <GrowthSuggestions plan={plan} />
          </PlanSectionShell>

          <BuildCta profile={profile} plan={plan} />
        </div>
      </main>
    </div>
  );
}
