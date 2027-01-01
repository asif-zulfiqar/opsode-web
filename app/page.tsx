import type { Metadata } from "next";
import { home } from "@/content/home";
import { site } from "@/content/site";
import { FinalCta } from "@/components/home/FinalCta";
import { Hero } from "@/components/home/Hero";
import { HomeFaq } from "@/components/home/HomeFaq";
import { HorizontalStory } from "@/components/home/HorizontalStory";
import { NumbersBand } from "@/components/home/NumbersBand";
import { OnPremSection } from "@/components/home/OnPremSection";
import { PlatformSection } from "@/components/home/PlatformSection";
import { PricingSection } from "@/components/home/PricingSection";
import { ProviderRail } from "@/components/home/ProviderRail";
import { UseCasesSection } from "@/components/home/UseCasesSection";
import { JsonLd } from "@/components/seo/JsonLd";
import { faqLd, pageMetadata, softwareLd } from "@/lib/seo";

export const metadata: Metadata = pageMetadata(site.pages.home, site.description);

export default function HomePage() {
  return (
    <>
      <main>
        <Hero />
        <ProviderRail />
        <HorizontalStory />
        <PlatformSection />
        <div className="defer-render">
          <UseCasesSection />
        </div>
        <div className="defer-render">
          <NumbersBand />
        </div>
        <div className="defer-render">
          <PricingSection />
        </div>
        <div className="defer-render">
          <OnPremSection />
        </div>
        <div className="defer-render">
          <HomeFaq />
        </div>
        <div className="defer-render">
          <FinalCta dots />
        </div>
      </main>
      <JsonLd data={softwareLd(home.pricing.plans)} />
      <JsonLd data={faqLd(home.faq.items)} />
    </>
  );
}
