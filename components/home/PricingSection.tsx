import { home } from "@/content/home";
import { DotGrid } from "@/components/ui/DotGrid";
import { SectionIndex } from "@/components/ui/SectionIndex";
import { PricingCards } from "./PricingCards";

const { pricing: content } = home;

/** 05 · Pricing: heading and lead, Standard and Enterprise cards, fee calculator. */
export function PricingSection() {
  return (
    <DotGrid
      as="section"
      id="pricing"
      tone="dark"
      aria-labelledby="pricing-title"
      className="bg-espresso py-[88px] text-cream lg:py-[140px]"
    >
      <div className="wrap">
        <div className="grid items-end gap-5 xl:grid-cols-[1fr_1fr] xl:gap-[60px]">
          <div className="leading-5">
            <SectionIndex index={content.index} label={content.label} tone="dark" className="leading-4" />
            <h2
              id="pricing-title"
              className="mt-5 font-display text-display-s font-medium sm:text-display-l xl:whitespace-nowrap"
            >
              {content.title[0]} <span className="block text-balance text-signal xl:text-nowrap">{content.title[1]}</span>
            </h2>
          </div>
          <p className="max-w-[560px] text-[17px] leading-[1.6] text-oat lg:text-lead">{content.lead}</p>
        </div>
        <PricingCards />
      </div>
    </DotGrid>
  );
}
