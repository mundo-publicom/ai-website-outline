"use client";

import { MapPin, Pencil } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { categoryEmoji, categoryLabel } from "@/lib/catalog";
import { domainOf } from "@/lib/ingest";
import type { MerchantProfile, WebsitePlan } from "@/lib/types";

export function BusinessSummary({
  profile,
  plan,
}: {
  profile: MerchantProfile;
  plan: WebsitePlan;
}) {
  const sourceLabel =
    profile.source === "website"
      ? `Analyzed ${domainOf(profile.websiteUrl)}`
      : profile.source === "upload" && profile.files.length > 0
        ? `Read ${profile.files.length} document${profile.files.length === 1 ? "" : "s"}`
        : "Built from your description";

  return (
    <section className="overflow-hidden rounded-3xl border border-border bg-card">
      <div className="border-b border-border p-6 sm:p-8">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="flex min-w-0 items-start gap-4">
            <span
              aria-hidden
              className="flex size-12 shrink-0 items-center justify-center rounded-2xl border border-border bg-canvas text-2xl"
            >
              {categoryEmoji(profile.businessType)}
            </span>
            <div className="min-w-0">
              <h1 className="text-balance font-heading text-2xl leading-tight font-semibold sm:text-3xl">
                {profile.businessName || "Your business"}
              </h1>
              <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-muted-foreground">
                <span className="font-medium text-foreground">
                  {categoryLabel(profile.businessType)}
                </span>
                {profile.location.trim() ? (
                  <>
                    <span aria-hidden className="text-border">
                      •
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="size-3.5" />
                      {profile.location}
                    </span>
                  </>
                ) : null}
              </div>
            </div>
          </div>

          <Button variant="outline" size="lg" asChild>
            <Link href="/onboarding">
              <Pencil data-icon="inline-start" />
              Edit details
            </Link>
          </Button>
        </div>

        {profile.description.trim() ? (
          <p className="mt-6 max-w-2xl text-pretty leading-relaxed text-muted-foreground">
            {profile.description}
          </p>
        ) : null}
      </div>

      <div className="grid divide-y divide-border sm:grid-cols-3 sm:divide-x sm:divide-y-0">
        <Stat label="Information source" value={sourceLabel} />
        <Stat label="Pages we recommend" value={`${plan.estimatedPages} pages`} />
        <Stat label="Tone of voice" value={plan.toneOfVoice} />
      </div>

      <div className="border-t border-border bg-canvas p-6 sm:p-8">
        <p className="text-xs font-medium tracking-wide text-muted-foreground uppercase">
          What we understand about your business
        </p>
        <p className="mt-3 max-w-3xl text-pretty leading-relaxed">{plan.positioning}</p>
      </div>
    </section>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="p-6 sm:p-7">
      <p className="text-xs font-medium text-muted-foreground">{label}</p>
      <p className="mt-1.5 text-pretty text-sm leading-relaxed font-medium">{value}</p>
    </div>
  );
}
