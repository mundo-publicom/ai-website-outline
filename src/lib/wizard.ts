import type { MerchantProfile } from "@/lib/types";

/**
 * The wizard is a flat list of screens grouped into four visible phases.
 * `source-detail` is skipped entirely when the merchant starts from scratch,
 * which is what makes that the fastest path through the flow.
 */
export const STEP_IDS = [
  "business",
  "source",
  "source-detail",
  "goals",
  "addons",
] as const;

export type StepId = (typeof STEP_IDS)[number];

export const PHASES = ["Business", "Information", "Goals", "Plan"] as const;
export type Phase = (typeof PHASES)[number];

const STEP_PHASE: Record<StepId, Phase> = {
  business: "Business",
  source: "Information",
  "source-detail": "Information",
  goals: "Goals",
  addons: "Goals",
};

export function phaseOf(step: StepId): Phase {
  return STEP_PHASE[step];
}

/** The screens actually shown, given what the merchant has chosen so far. */
export function activeSteps(profile: MerchantProfile): StepId[] {
  return STEP_IDS.filter((step) => {
    if (step === "source-detail") return profile.source === "website" || profile.source === "upload";
    return true;
  });
}

export function nextStep(current: StepId, profile: MerchantProfile): StepId | null {
  const steps = activeSteps(profile);
  const index = steps.indexOf(current);
  return index >= 0 && index < steps.length - 1 ? steps[index + 1] : null;
}

export function previousStep(current: StepId, profile: MerchantProfile): StepId | null {
  const steps = activeSteps(profile);
  const index = steps.indexOf(current);
  return index > 0 ? steps[index - 1] : null;
}

export function isBusinessStepValid(profile: MerchantProfile): boolean {
  return (
    profile.businessName.trim().length > 1 &&
    profile.businessType.trim().length > 0 &&
    profile.description.trim().length > 9
  );
}
