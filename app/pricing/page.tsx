import type { Metadata } from "next";
import { pricing } from "@/content/pricing";
import { site } from "@/content/site";
import { FaqSection } from "@/components/home/FaqSection";
import { FinalCta } from "@/components/home/FinalCta";
import { PlanFeatureTable } from "@/components/pricing/PlanFeatureTable";
import { PlansSection } from "@/components/pricing/PlansSection";
import { PricingHeroRing } from "@/components/pricing/PricingHeroRing";
import { PageHero } from "@/components/site/PageHero";

export const metadata: Metadata = { title: site.pages.pricing, description: pricing.description };

const { hero } = pricing;

export default function PricingPage() {
  return (
    <main>
      <PageHero
        badge={hero.badge}
        title={hero.title}
        subline={hero.subline}
        primaryCta={hero.primaryCta}
        secondaryCta={hero.secondaryCta}
        stats={hero.stats}
        visual={<PricingHeroRing />}
        columnsClassName="xl:grid-cols-[1fr_560px]"
      />
      <PlansSection />
      <PlanFeatureTable />
      <FaqSection content={pricing.faq} />
      <FinalCta />
    </main>
  );
}
