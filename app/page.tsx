import type { Metadata } from "next";
import { StructuredData } from "@/components/structured-data";
import { SITE_IDENTITY } from "@/lib/site-identity";
import { Navigation } from "@/components/landing/navigation";
import { HeroSection } from "@/components/landing/hero-section";
import { FeaturesSection } from "@/components/landing/features-section";
import { HowItWorksSection } from "@/components/landing/how-it-works-section";
import { MetricsSection } from "@/components/landing/metrics-section";
import { WhitepaperSection } from "@/components/landing/whitepaper-section";
import { IntegrationsSection } from "@/components/landing/integrations-section";
import { SecuritySection } from "@/components/landing/security-section";
import { PricingSection } from "@/components/landing/pricing-section";
import { CtaSection } from "@/components/landing/cta-section";
import { FooterSection } from "@/components/landing/footer-section";

export const metadata: Metadata = { alternates: { canonical: "https://www.xo.builders/" } };

export default function Home() {
  return (
    <main className="relative min-h-screen overflow-x-hidden">
      <StructuredData data={SITE_IDENTITY} />
      <Navigation />
      <HeroSection />
      <FeaturesSection />
      <WhitepaperSection />
      <MetricsSection />
      <IntegrationsSection />
      <HowItWorksSection />
      <SecuritySection />
      <PricingSection />
      <CtaSection />
      <FooterSection />
    </main>
  );
}
