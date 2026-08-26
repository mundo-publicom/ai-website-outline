/**
 * Domain model for the merchant onboarding flow.
 *
 * Everything a merchant tells us collapses into a single `MerchantProfile`:
 * what the business is, what they want from a website, and — the point of the
 * whole flow — how to reach them. The last step hands that over to us, so the
 * only thing we tell them back is a confirmation.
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

/** How we get back to the merchant. All three are required to submit. */
export type ContactDetails = {
  fullName: string;
  email: string;
  phone: string;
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
  addons: AddonId[];
  contact: ContactDetails;
  /**
   * ISO timestamp of the moment the merchant handed everything over. Set only
   * by the final step — the confirmation screen uses it to tell a fresh
   * visitor apart from someone who has actually submitted.
   */
  submittedAt: string | null;
};
