"use client";

import { useState } from "react";
import { Copy, Check, FileJson } from "lucide-react";
import { toast } from "sonner";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { BUSINESS_GOALS, ADDONS, categoryLabel } from "@/lib/catalog";
import { resolveGoals } from "@/lib/plan-engine";
import { formatFileSize } from "@/lib/ingest";
import type { MerchantProfile, WebsitePlan } from "@/lib/types";

/**
 * Everything we gathered plus everything we recommended, in one structured
 * document. This is the payload the generation service will eventually receive.
 */
export function BriefDialog({
  profile,
  plan,
  children,
}: {
  profile: MerchantProfile;
  plan: WebsitePlan;
  children: React.ReactNode;
}) {
  const [copied, setCopied] = useState(false);
  const goals = resolveGoals(profile);

  const goalLabels = goals.map(
    (id) => BUSINESS_GOALS.find((g) => g.id === id)?.label ?? id,
  );
  const addonLabels = profile.addons.map(
    (id) => ADDONS.find((a) => a.id === id)?.label ?? id,
  );

  async function copyBrief() {
    const payload = JSON.stringify({ profile, resolvedGoals: goals, plan }, null, 2);
    try {
      await navigator.clipboard.writeText(payload);
      setCopied(true);
      toast.success("Brief copied to your clipboard");
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      toast.error("Couldn't copy — your browser blocked clipboard access");
    }
  }

  return (
    <Dialog>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent
        showCloseButton
        className="max-h-[86dvh] gap-0 overflow-hidden p-0 sm:max-w-2xl"
      >
        <DialogHeader className="border-b border-border p-6 text-left">
          <DialogTitle className="font-heading text-xl">
            Your business brief
          </DialogTitle>
          <DialogDescription>
            Everything you told us and everything we recommend, in one place.
          </DialogDescription>
        </DialogHeader>

        <div className="max-h-[58dvh] space-y-7 overflow-y-auto p-6">
          <BriefGroup title="Business">
            <BriefRow label="Name" value={profile.businessName || "—"} />
            <BriefRow label="Category" value={categoryLabel(profile.businessType)} />
            <BriefRow label="Description" value={profile.description || "—"} />
            <BriefRow label="Location" value={profile.location || "Not provided"} />
          </BriefGroup>

          <BriefGroup title="Information we gathered">
            <BriefRow
              label="Source"
              value={
                profile.source === "website"
                  ? "Existing website"
                  : profile.source === "upload"
                    ? "Uploaded documents"
                    : "Started from scratch"
              }
            />
            {profile.websiteUrl ? (
              <BriefRow label="Website" value={profile.websiteUrl} />
            ) : null}
            {profile.files.length > 0 ? (
              <BriefRow
                label="Files"
                value={profile.files
                  .map((f) => `${f.name} (${formatFileSize(f.size)})`)
                  .join(", ")}
              />
            ) : null}
            {profile.extracted.map((signal) => (
              <BriefRow key={signal.label} label={signal.label} value={signal.value} />
            ))}
          </BriefGroup>

          <BriefGroup title="Goals">
            <BriefRow
              label={profile.goalsAutoRecommended ? "Recommended for you" : "Chosen"}
              value={goalLabels.join(" · ")}
            />
            <BriefRow label="Also wants help with" value={addonLabels.join(" · ")} />
          </BriefGroup>

          <Separator />

          <BriefGroup title="Recommended website">
            <BriefRow label="Positioning" value={plan.positioning} />
            <BriefRow label="Hero headline" value={plan.heroHeadline} />
            <BriefRow label="Hero subline" value={plan.heroSubline} />
            <BriefRow label="Tone of voice" value={plan.toneOfVoice} />
            <BriefRow
              label="Pages"
              value={plan.pages.map((p) => p.name).join(" · ")}
            />
            <BriefRow
              label="Homepage order"
              value={plan.homepageSections.map((s) => s.name).join(" → ")}
            />
            <BriefRow
              label="Features"
              value={plan.features.map((f) => f.name).join(" · ")}
            />
          </BriefGroup>

          {plan.backendTools.length > 0 ? (
            <BriefGroup title="Business tools">
              <BriefList items={plan.backendTools} />
            </BriefGroup>
          ) : null}

          {plan.marketingPlan.length > 0 ? (
            <BriefGroup title="Marketing plan">
              <BriefList items={plan.marketingPlan} />
            </BriefGroup>
          ) : null}

          <BriefGroup title="Growth suggestions">
            <BriefList items={plan.growth.map((g) => `${g.title} — ${g.detail}`)} />
          </BriefGroup>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border bg-canvas p-5">
          <p className="inline-flex items-center gap-2 text-xs text-muted-foreground">
            <FileJson className="size-3.5" />
            This is what our builder will receive.
          </p>
          <Button variant="secondary" size="lg" onClick={() => void copyBrief()}>
            {copied ? (
              <Check data-icon="inline-start" />
            ) : (
              <Copy data-icon="inline-start" />
            )}
            {copied ? "Copied" : "Copy brief"}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}

function BriefGroup({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section>
      <h3 className="text-xs font-medium tracking-wide text-primary uppercase">
        {title}
      </h3>
      <dl className="mt-3 space-y-3">{children}</dl>
    </section>
  );
}

function BriefRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="grid gap-1 sm:grid-cols-[9rem_1fr] sm:gap-4">
      <dt className="text-sm text-muted-foreground">{label}</dt>
      <dd className="text-pretty text-sm leading-relaxed">{value}</dd>
    </div>
  );
}

function BriefList({ items }: { items: string[] }) {
  return (
    <ul className="space-y-2">
      {items.map((item) => (
        <li key={item} className="flex items-start gap-2.5">
          <span aria-hidden className="mt-1.75 size-1.5 shrink-0 rounded-full bg-border" />
          <span className="text-pretty text-sm leading-relaxed">{item}</span>
        </li>
      ))}
    </ul>
  );
}
