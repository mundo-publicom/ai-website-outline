import type { MerchantProfile } from "@/lib/types";
import { isValidUsPhone } from "@/lib/phone";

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
  "contact",
] as const;

export type StepId = (typeof STEP_IDS)[number];

export const PHASES = ["Business", "Information", "Goals", "Contact"] as const;
export type Phase = (typeof PHASES)[number];

const STEP_PHASE: Record<StepId, Phase> = {
  business: "Business",
  source: "Information",
  "source-detail": "Information",
  goals: "Goals",
  addons: "Goals",
  contact: "Contact",
};

/**
 * What the merchant is told, which is not the same as the screen count:
 * picking a source and filling it in read as one step, and the source detail
 * screen is skipped altogether when they start from scratch.
 */
export const TOTAL_STEPS = 5;

const STEP_NUMBER: Record<StepId, number> = {
  business: 1,
  source: 2,
  "source-detail": 2,
  goals: 3,
  addons: 4,
  contact: 5,
};

export function stepLabel(step: StepId): string {
  return `Step ${STEP_NUMBER[step]} of ${TOTAL_STEPS}`;
}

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

/** Forgiving: enough to catch a typo, not enough to argue about an address. */
export function isValidEmail(value: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value.trim());
}

/** The field is pinned to the US, so the check can be a real NANP one. */
export function isValidPhone(value: string): boolean {
  return isValidUsPhone(value);
}

export function isValidFullName(value: string): boolean {
  return value.trim().length > 1;
}

export function isContactStepValid(profile: MerchantProfile): boolean {
  const { fullName, email, phone } = profile.contact;
  return isValidFullName(fullName) && isValidEmail(email) && isValidPhone(phone);
}
