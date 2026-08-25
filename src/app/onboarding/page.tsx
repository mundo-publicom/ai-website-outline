import type { Metadata } from "next";
import { Wizard } from "@/components/onboarding/wizard";

export const metadata: Metadata = {
  title: "Tell us about your business — SiteReady",
};

export default function OnboardingPage() {
  return <Wizard />;
}
