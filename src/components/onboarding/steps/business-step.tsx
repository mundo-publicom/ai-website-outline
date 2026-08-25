"use client";

import { useMemo, useState } from "react";
import { Sparkles } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { StepFrame } from "@/components/onboarding/step-frame";
import { useOnboarding } from "@/lib/onboarding-store";
import { BUSINESS_CATEGORIES, guessCategory } from "@/lib/catalog";
import { isBusinessStepValid } from "@/lib/wizard";
import { cn } from "@/lib/utils";

export function BusinessStep({ onNext }: { onNext: () => void }) {
  const { profile, update, loadSample } = useOnboarding();
  const [touched, setTouched] = useState(false);
  // Tracks whether the current category came from us rather than the merchant,
  // so we can keep refining it while they type but never overwrite their pick.
  const [autoPicked, setAutoPicked] = useState(false);

  const suggestion = useMemo(
    () => guessCategory(`${profile.businessName} ${profile.description}`),
    [profile.businessName, profile.description],
  );

  /**
   * Quietly pre-fill the category from what the merchant is typing, so most of
   * them find this question already answered.
   */
  function updateWithGuess(patch: Partial<typeof profile>) {
    const merged = { ...profile, ...patch };
    if (profile.businessType && !autoPicked) {
      update(patch);
      return;
    }
    const guess = guessCategory(`${merged.businessName} ${merged.description}`);
    if (guess) {
      setAutoPicked(true);
      update({ ...patch, businessType: guess.id });
    } else {
      update(patch);
    }
  }

  const valid = isBusinessStepValid(profile);

  return (
    <StepFrame
      eyebrow="Step 1 of 4"
      title="Tell us about your business"
      helper="Just the basics. This is everything we need to get started."
      onNext={() => {
        setTouched(true);
        if (valid) onNext();
      }}
      nextDisabled={touched && !valid}
      secondary={
        <Button
          variant="ghost"
          size="lg"
          onClick={loadSample}
          className="hidden text-muted-foreground sm:inline-flex"
        >
          <Sparkles data-icon="inline-start" />
          Use the example business
        </Button>
      }
    >
      <div className="space-y-8">
        <Field
          label="Business name"
          hint="What your customers call you"
          htmlFor="businessName"
          error={touched && profile.businessName.trim().length < 2 ? "Add your business name" : undefined}
        >
          <Input
            id="businessName"
            value={profile.businessName}
            onChange={(e) => updateWithGuess({ businessName: e.target.value })}
            placeholder="Fresh Cuts Barber Shop"
            autoComplete="organization"
            className="h-12 text-base"
          />
        </Field>

        <Field
          label="What does your business do?"
          hint="One or two sentences, in your own words"
          htmlFor="description"
          error={
            touched && profile.description.trim().length < 10
              ? "Tell us a little more — one sentence is enough"
              : undefined
          }
        >
          <Textarea
            id="description"
            value={profile.description}
            onChange={(e) => updateWithGuess({ description: e.target.value })}
            placeholder="Neighborhood barber shop offering haircuts, beard trims, fades, and grooming services."
            rows={3}
            className="resize-none text-base leading-relaxed"
          />
        </Field>

        <fieldset>
          <div className="mb-3 flex flex-wrap items-baseline justify-between gap-2">
            <legend className="text-sm font-medium">Business type</legend>
            {autoPicked && suggestion && profile.businessType === suggestion.id ? (
              <span className="inline-flex items-center gap-1.5 text-xs text-primary">
                <Sparkles className="size-3.5" />
                Picked for you — change it if we got it wrong
              </span>
            ) : (
              <span className="text-xs text-muted-foreground">Pick the closest one</span>
            )}
          </div>
          <div
            role="radiogroup"
            aria-label="Business type"
            className="grid grid-cols-2 gap-2 sm:grid-cols-3"
          >
            {BUSINESS_CATEGORIES.map((category) => {
              const selected = profile.businessType === category.id;
              return (
                <button
                  key={category.id}
                  type="button"
                  role="radio"
                  aria-checked={selected}
                  onClick={() => {
                    setAutoPicked(false);
                    update({ businessType: category.id });
                  }}
                  className={cn(
                    "flex items-center gap-2.5 rounded-xl border px-3 py-3 text-left text-sm font-medium",
                    "transition-[border-color,background-color,box-shadow] duration-200",
                    "hover:border-primary/40 focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/40",
                    selected
                      ? "border-primary/70 bg-accent/50"
                      : "border-border bg-card",
                  )}
                >
                  <span aria-hidden className="text-lg leading-none">
                    {category.emoji}
                  </span>
                  <span className="min-w-0 truncate">{category.label}</span>
                </button>
              );
            })}
          </div>
          {touched && !profile.businessType ? (
            <p className="mt-2 text-sm text-destructive">Pick a business type</p>
          ) : null}
        </fieldset>

        <Field
          label="City or location"
          hint="Optional — but it helps local customers find you"
          htmlFor="location"
        >
          <Input
            id="location"
            value={profile.location}
            onChange={(e) => update({ location: e.target.value })}
            placeholder="Miami, Florida"
            autoComplete="address-level2"
            className="h-12 text-base"
          />
        </Field>
      </div>
    </StepFrame>
  );
}

function Field({
  label,
  hint,
  htmlFor,
  error,
  children,
}: {
  label: string;
  hint?: string;
  htmlFor: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <div className="mb-3 flex flex-wrap items-baseline justify-between gap-2">
        <Label htmlFor={htmlFor} className="text-sm font-medium">
          {label}
        </Label>
        {hint ? <span className="text-xs text-muted-foreground">{hint}</span> : null}
      </div>
      {children}
      {error ? <p className="mt-2 text-sm text-destructive">{error}</p> : null}
    </div>
  );
}
