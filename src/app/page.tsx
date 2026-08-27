import { SiteHeader } from "@/components/landing/site-header";
import { SiteFooter } from "@/components/landing/site-footer";
import { Hero } from "@/components/landing/hero";
import { HowItWorks } from "@/components/landing/how-it-works";
import { ExampleSection } from "@/components/landing/example";
import { ClosingCta } from "@/components/landing/closing-cta";

export default function LandingPage() {
  return (
    <>
      <SiteHeader overlay />
      <main className="flex-1">
        <Hero />
        <HowItWorks />
        <ExampleSection />
        <ClosingCta />
      </main>
      <SiteFooter />
    </>
  );
}
