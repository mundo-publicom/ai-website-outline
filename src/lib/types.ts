/**
 * Domain model for the merchant onboarding flow.
 *
 * Everything a merchant tells us collapses into a single `MerchantProfile`.
 * Everything we tell them back is a single `WebsitePlan`. Phase 2 replaces the
 * mock generator in `plan-engine.ts` with a real API call and nothing else in
 * the UI has to change.
 */

export type InfoSource = "website" | "upload" | "scratch";

export type BusinessGoalId =
  | "more-customers"
  | "show-services"
  | "show-prices"
  | "get-calls"
  | "get-messages"
  | "accept-bookings"
  | "sell-products"
  | "show-location"
  | "build-trust";

export type AddonId = "website" | "backend" | "marketing";

export type UploadedFile = {
  id: string;
  name: string;
  size: number;
  type: string;
};

/** A signal we "extracted" from a website or an uploaded document. */
export type ExtractedSignal = {
  label: string;
  value: string;
};

export type MerchantProfile = {
  businessName: string;
  businessType: string;
  description: string;
  location: string;
  source: InfoSource | null;
  websiteUrl: string;
  files: UploadedFile[];
  /** Populated by the simulated analysis of a URL or uploaded documents. */
  extracted: ExtractedSignal[];
  goals: BusinessGoalId[];
  /** True when the merchant picked "I'm not sure, recommend it for me". */
  goalsAutoRecommended: boolean;
  addons: AddonId[];
};

export type PlanPage = {
  name: string;
  purpose: string;
  /** Marked when the page exists because of an explicit merchant goal. */
  reason?: string;
};

export type PlanSection = {
  name: string;
  detail: string;
};

export type PlanFeature = {
  name: string;
  why: string;
};

export type GrowthSuggestion = {
  title: string;
  detail: string;
  impact: "High" | "Medium" | "Quick win";
};

export type WebsitePlan = {
  /** Short human summary of what we concluded the business is. */
  positioning: string;
  heroHeadline: string;
  heroSubline: string;
  pages: PlanPage[];
  homepageSections: PlanSection[];
  features: PlanFeature[];
  growth: GrowthSuggestion[];
  /** Only present when the merchant asked for the backend add-on. */
  backendTools: string[];
  /** Only present when the merchant asked for the marketing add-on. */
  marketingPlan: string[];
  estimatedPages: number;
  toneOfVoice: string;
};
