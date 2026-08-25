"use client";

import { useState } from "react";
import { ArrowRight, FileText, Hammer, Rocket } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { BriefDialog } from "@/components/plan/brief-dialog";
import type { MerchantProfile, WebsitePlan } from "@/lib/types";

export function BuildCta({
  profile,
  plan,
}: {
  profile: MerchantProfile;
  plan: WebsitePlan;
}) {
  const [open, setOpen] = useState(false);

  return (
    <section className="overflow-hidden rounded-3xl border border-border bg-card">
      <div className="relative p-8 text-center sm:p-14">
        <div
          aria-hidden
          className="bg-dotted pointer-events-none absolute inset-0 opacity-60 [mask-image:radial-gradient(ellipse_60%_70%_at_50%_50%,black,transparent)]"
        />
        <div className="relative mx-auto max-w-xl">
          <span className="mx-auto flex size-12 items-center justify-center rounded-2xl bg-primary/10 text-primary">
            <Rocket className="size-6" />
          </span>
          <h2 className="mt-5 text-balance font-heading text-2xl font-semibold sm:text-3xl">
            Ready to put {profile.businessName || "your business"} online?
          </h2>
          <p className="mt-3 text-pretty leading-relaxed text-muted-foreground">
            We&rsquo;ll build every page in this plan, wire up the features, and hand
            you a website you can update yourself.
          </p>

          <div className="mt-8 flex flex-col items-stretch gap-3 sm:flex-row sm:justify-center">
            <Button size="2xl" onClick={() => setOpen(true)}>
              Build My Website
              <ArrowRight data-icon="inline-end" />
            </Button>
            <BriefDialog profile={profile} plan={plan}>
              <Button size="2xl" variant="outline">
                <FileText data-icon="inline-start" />
                View Generated Brief
              </Button>
            </BriefDialog>
          </div>
        </div>
      </div>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <span className="mb-2 flex size-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
              <Hammer className="size-5" />
            </span>
            <DialogTitle className="font-heading text-xl">
              Website generation is coming next
            </DialogTitle>
            <DialogDescription className="text-pretty leading-relaxed">
              Your plan is ready and saved. Building the actual website is the next
              part we&rsquo;re shipping — when it lands, this plan turns into a live
              site in one click.
            </DialogDescription>
          </DialogHeader>

          <div className="rounded-xl border border-border bg-canvas p-4">
            <p className="text-xs font-medium text-muted-foreground">
              What happens when it&rsquo;s ready
            </p>
            <ul className="mt-3 space-y-2 text-sm">
              {[
                `We build all ${plan.estimatedPages} pages from this plan`,
                "Your copy, photos and prices are filled in",
                "You review it and we publish it",
              ].map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <span
                    aria-hidden
                    className="mt-1.75 size-1.5 shrink-0 rounded-full bg-primary"
                  />
                  <span className="text-pretty leading-relaxed text-muted-foreground">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <DialogFooter>
            <Button size="xl" onClick={() => setOpen(false)} className="w-full">
              Got it
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </section>
  );
}
