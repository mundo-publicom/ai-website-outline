import type { ExtractedSignal, MerchantProfile, UploadedFile } from "@/lib/types";

/**
 * PHASE 1 MOCK of the ingestion services.
 *
 * `analyzeWebsite` stands in for a crawler + extraction model, and
 * `analyzeDocuments` for document parsing. Both are already async and already
 * return the shape the real services will return, so phase 2 swaps the body
 * for a fetch and the UI is untouched.
 */

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export function normalizeUrl(input: string): string {
  const trimmed = input.trim();
  if (!trimmed) return "";
  return /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
}

export function isPlausibleUrl(input: string): boolean {
  const trimmed = input.trim();
  if (!trimmed) return false;
  try {
    const url = new URL(normalizeUrl(trimmed));
    return url.hostname.includes(".") && !url.hostname.endsWith(".");
  } catch {
    return false;
  }
}

export function domainOf(input: string): string {
  try {
    return new URL(normalizeUrl(input)).hostname.replace(/^www\./, "");
  } catch {
    return input;
  }
}

export async function analyzeWebsite(
  url: string,
  profile: MerchantProfile,
): Promise<ExtractedSignal[]> {
  await wait(1400);
  const domain = domainOf(url);
  const signals: ExtractedSignal[] = [
    { label: "Site scanned", value: domain },
    { label: "Pages found", value: "6 pages crawled" },
    { label: "Services detected", value: "Service list found on /services" },
    { label: "Contact details", value: "Phone number and email found" },
  ];
  if (profile.location.trim()) {
    signals.push({ label: "Address", value: profile.location.trim() });
  }
  signals.push(
    { label: "Opening hours", value: "Found in the page footer" },
    { label: "Photos", value: "12 images worth reusing" },
    { label: "Reviews", value: "Google reviews linked from the homepage" },
  );
  return signals;
}

export async function analyzeDocuments(
  files: UploadedFile[],
): Promise<ExtractedSignal[]> {
  await wait(1400);
  if (files.length === 0) return [];
  const signals: ExtractedSignal[] = [
    {
      label: "Documents read",
      value: `${files.length} file${files.length === 1 ? "" : "s"}`,
    },
  ];
  const hasImages = files.some((f) => f.type.startsWith("image/"));
  const hasDocs = files.some((f) => !f.type.startsWith("image/"));
  if (hasDocs) {
    signals.push(
      { label: "Service list", value: "Extracted from your price list" },
      { label: "Pricing", value: "Prices matched to services" },
      { label: "Business details", value: "Name, contact and hours identified" },
    );
  }
  if (hasImages) {
    signals.push({ label: "Photos", value: "Images ready to use in your gallery" });
  }
  return signals;
}

export const ACCEPTED_FILE_TYPES =
  ".pdf,.doc,.docx,.txt,.rtf,.csv,.xls,.xlsx,.png,.jpg,.jpeg,.webp,.heic";

export const MAX_FILE_SIZE = 20 * 1024 * 1024;

export function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${Math.round(bytes / 1024)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}
