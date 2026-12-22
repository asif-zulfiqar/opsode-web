import { ByokSection } from "@/components/home/ByokSection";
import { CompareSection } from "@/components/home/CompareSection";
import { EnterpriseSection } from "@/components/home/EnterpriseSection";
import { FaqSection } from "@/components/home/FaqSection";
import { FinalCta } from "@/components/home/FinalCta";
import { Hero } from "@/components/home/Hero";
import { PlatformSection } from "@/components/home/PlatformSection";
import { PricingSection } from "@/components/home/PricingSection";
import { ProviderRail } from "@/components/home/ProviderRail";
import { ReliabilitySection } from "@/components/home/ReliabilitySection";
import { SetupSection } from "@/components/home/SetupSection";

export default function HomePage() {
  return (
    <main>
      <Hero />
      <ProviderRail />
      <ByokSection />
      <PlatformSection />
      <SetupSection />
      <ReliabilitySection />
      <PricingSection />
      <CompareSection />
      <EnterpriseSection />
      <FaqSection />
      <FinalCta />
    </main>
  );
}
