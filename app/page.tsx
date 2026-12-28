import { CompareSection } from "@/components/home/CompareSection";
import { EnterpriseSection } from "@/components/home/EnterpriseSection";
import { FaqSection } from "@/components/home/FaqSection";
import { FinalCta } from "@/components/home/FinalCta";
import { Hero } from "@/components/home/Hero";
import { HorizontalStory } from "@/components/home/HorizontalStory";
import { NumbersBand } from "@/components/home/NumbersBand";
import { PlatformSection } from "@/components/home/PlatformSection";
import { PricingSection } from "@/components/home/PricingSection";
import { ProviderRail } from "@/components/home/ProviderRail";

export default function HomePage() {
  return (
    <main>
      <Hero />
      <ProviderRail />
      <HorizontalStory />
      <div className="defer-render">
        <PlatformSection />
      </div>
      <div className="defer-render">
        <NumbersBand />
      </div>
      <div className="defer-render">
        <PricingSection />
      </div>
      <div className="defer-render">
        <CompareSection />
      </div>
      <div className="defer-render">
        <EnterpriseSection />
      </div>
      <div className="defer-render">
        <FaqSection />
      </div>
      <div className="defer-render">
        <FinalCta />
      </div>
    </main>
  );
}
