"use client";

import { Globe, Upload, Wand2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { SelectCard } from "@/components/common/select-card";
import { StepFrame } from "@/components/onboarding/step-frame";
import { useOnboarding } from "@/lib/onboarding-store";
import { stepLabel } from "@/lib/wizard";
import type { InfoSource } from "@/lib/types";

const OPTIONS: {
  id: InfoSource;
  icon: React.ReactNode;
  title: string;
  description: string;
  meta: string;
  recommended?: boolean;
}[] = [
  {
    id: "scratch",
    icon: <Wand2 className="size-5" />,
    title: "Start from scratch",
    description:
      "You've told us enough already. We'll build your plan from what you just wrote.",
    meta: "Fastest — nothing else needed",
    recommended: true,
  },
  {
    id: "website",
    icon: <Globe className="size-5" />,
    title: "I already have a website",
    description:
      "Give us the address and we'll pull out your services, hours and contact details.",
    meta: "Takes about 30 seconds",
  },
  {
    id: "upload",
    icon: <Upload className="size-5" />,
    title: "Upload what I have",
    description:
      "A menu, price list, brochure or photos. We'll read them so you don't have to retype anything.",
    meta: "PDFs, documents and images",
  },
];

export function SourceStep({
  onNext,
  onBack,
}: {
  onNext: () => void;
  onBack: () => void;
}) {
  const { profile, setSource } = useOnboarding();

  return (
    <StepFrame
      eyebrow={stepLabel("source")}
      title="Do you have anything we can look at?"
      helper="Anything you already have makes your plan sharper. If you don't, that's completely fine."
      onBack={onBack}
      onNext={onNext}
      nextDisabled={!profile.source}
    >
      <div
        role="radiogroup"
        aria-label="How would you like to give us more information?"
        className="grid gap-3 sm:grid-cols-3"
      >
        {OPTIONS.map((option) => (
          <SelectCard
            key={option.id}
            selected={profile.source === option.id}
            onSelect={() => setSource(option.id)}
            icon={option.icon}
            title={option.title}
            description={option.description}
            badge={
              option.recommended ? (
                <Badge variant="secondary" className="shrink-0">
                  Recommended
                </Badge>
              ) : undefined
            }
            meta={
              <span className="text-xs text-muted-foreground">{option.meta}</span>
            }
            className="h-full"
          />
        ))}
      </div>
    </StepFrame>
  );
}
