import type { Metadata } from "next";
import { home } from "@/content/home";
import { pricing } from "@/content/pricing";
import { site } from "@/content/site";
import { FaqSection } from "@/components/home/FaqSection";
import { FeeCalculator } from "@/components/home/FeeCalculator";
import { FinalCta } from "@/components/home/FinalCta";
import { CompareSection } from "@/components/pricing/CompareSection";
import { PlanFeatureTable } from "@/components/pricing/PlanFeatureTable";
import { PlansSection } from "@/components/pricing/PlansSection";
import { PageHero } from "@/components/site/PageHero";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbLd, pageMetadata, softwareLd } from "@/lib/seo";

export const metadata: Metadata = pageMetadata(site.pages.pricing, pricing.description);

export default function PricingPage() {
  return (
    <>
      <main>
        <PageHero {...pricing.hero} visual={<FeeCalculator providerCosts={pricing.providerCosts} />} columnsClassName="xl:grid-cols-[1fr_600px]" />
        <PlansSection />
        <CompareSection />
        <PlanFeatureTable />
        <FaqSection content={pricing.faq} layout="board" />
        <FinalCta />
      </main>
      <JsonLd data={breadcrumbLd(site.pages.pricing)} />
      <JsonLd data={softwareLd(home.pricing.plans)} />
    </>
  );
}
