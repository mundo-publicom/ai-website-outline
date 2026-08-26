"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { CheckCircle2, Globe, Loader2, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { StepFrame } from "@/components/onboarding/step-frame";
import { EASE_OUT } from "@/components/common/motion";
import { useOnboarding } from "@/lib/onboarding-store";
import { stepLabel } from "@/lib/wizard";
import { analyzeWebsite, domainOf, isPlausibleUrl, normalizeUrl } from "@/lib/ingest";

type Status = "idle" | "scanning" | "done" | "error";

export function WebsiteStep({
  onNext,
  onBack,
}: {
  onNext: () => void;
  onBack: () => void;
}) {
  const { profile, update, setExtracted } = useOnboarding();
  const [status, setStatus] = useState<Status>(
    profile.extracted.length > 0 ? "done" : "idle",
  );

  const valid = isPlausibleUrl(profile.websiteUrl);

  async function scan() {
    if (!valid) {
      setStatus("error");
      return;
    }
    setStatus("scanning");
    const signals = await analyzeWebsite(profile.websiteUrl, profile);
    setExtracted(signals);
    update({ websiteUrl: normalizeUrl(profile.websiteUrl) });
    setStatus("done");
  }

  return (
    <StepFrame
      eyebrow={stepLabel("source-detail")}
      title="What's your website address?"
      helper="We'll take a look and pull out anything useful. You won't have to retype it."
      onBack={onBack}
      onNext={onNext}
      nextLabel={status === "done" ? "Continue" : "Skip for now"}
      nextDisabled={status === "scanning"}
    >
      <div className="max-w-xl space-y-6">
        <div>
          <Label htmlFor="websiteUrl" className="mb-3 block text-sm font-medium">
            Website address
          </Label>
          <div className="flex flex-col gap-2.5 sm:flex-row">
            <div className="relative flex-1">
              <Globe className="pointer-events-none absolute top-1/2 left-3.5 size-4.5 -translate-y-1/2 text-muted-foreground" />
              <Input
                id="websiteUrl"
                value={profile.websiteUrl}
                onChange={(e) => {
                  update({ websiteUrl: e.target.value });
                  if (status !== "idle") setStatus("idle");
                }}
                onKeyDown={(e) => {
                  if (e.key === "Enter") void scan();
                }}
                placeholder="freshcuts.com"
                inputMode="url"
                autoComplete="url"
                className="h-12 pl-10.5 text-base"
              />
            </div>
            <Button
              size="xl"
              variant="secondary"
              onClick={() => void scan()}
              disabled={status === "scanning" || !profile.websiteUrl.trim()}
            >
              {status === "scanning" ? (
                <Loader2 data-icon="inline-start" className="animate-spin" />
              ) : (
                <Search data-icon="inline-start" />
              )}
              {status === "scanning" ? "Looking…" : "Check my site"}
            </Button>
          </div>
          {status === "error" ? (
            <p className="mt-2 text-sm text-destructive">
              That doesn&rsquo;t look like a web address. Try something like
              freshcuts.com
            </p>
          ) : (
            <p className="mt-2 text-sm text-muted-foreground">
              No &ldquo;https&rdquo; needed — just the address.
            </p>
          )}
        </div>

        <AnimatePresence mode="wait">
          {status === "scanning" ? (
            <motion.div
              key="scanning"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.22, ease: EASE_OUT }}
              className="rounded-2xl border border-border bg-card p-5"
            >
              <p className="flex items-center gap-2.5 text-sm text-muted-foreground">
                <Loader2 className="size-4 animate-spin text-primary" />
                Reading {domainOf(profile.websiteUrl)}…
              </p>
              <div className="mt-4 space-y-2.5">
                {[0, 1, 2].map((i) => (
                  <motion.div
                    key={i}
                    className="h-9 rounded-lg bg-muted"
                    animate={{ opacity: [0.5, 1, 0.5] }}
                    transition={{
                      duration: 1.4,
                      repeat: Infinity,
                      delay: i * 0.15,
                      ease: "easeInOut",
                    }}
                  />
                ))}
              </div>
            </motion.div>
          ) : null}

          {status === "done" && profile.extracted.length > 0 ? (
            <motion.div
              key="done"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.28, ease: EASE_OUT }}
              className="rounded-2xl border border-primary/40 bg-accent/40 p-5"
            >
              <p className="flex items-center gap-2 font-heading text-sm font-semibold">
                <CheckCircle2 className="size-4.5 text-primary" />
                Here&rsquo;s what we found
              </p>
              <dl className="mt-4 grid gap-x-6 gap-y-3 sm:grid-cols-2">
                {profile.extracted.map((signal, index) => (
                  <motion.div
                    key={signal.label}
                    initial={{ opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.24, delay: index * 0.05, ease: EASE_OUT }}
                  >
                    <dt className="text-xs text-muted-foreground">{signal.label}</dt>
                    <dd className="text-sm font-medium">{signal.value}</dd>
                  </motion.div>
                ))}
              </dl>
              <p className="mt-5 text-sm text-muted-foreground">
                We&rsquo;ll use this to shape your plan. Nothing on your current site
                changes.
              </p>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </div>
    </StepFrame>
  );
}
