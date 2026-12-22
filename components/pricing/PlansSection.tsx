import { pricing } from "@/content/pricing";
import { DotGrid } from "@/components/ui/DotGrid";
import { SectionIndex } from "@/components/ui/SectionIndex";
import { PricingCards } from "@/components/home/PricingCards";

const { plans: content, providerCosts } = pricing;

/** 01 · Plans: the homepage pricing cards, then the large fee calculator. */
export function PlansSection() {
  return (
    <DotGrid
      as="section"
      id="plans"
      tone="dark"
      aria-labelledby="plans-title"
      className="bg-espresso py-[88px] text-cream lg:py-[140px]"
    >
      <div className="wrap">
        <div className="grid items-end gap-5 xl:grid-cols-[1fr_1fr] xl:gap-[60px]">
          <div className="leading-5">
            <SectionIndex index={content.index} label={content.label} tone="dark" className="leading-4" />
            <h2 id="plans-title" className="mt-5 font-display text-display-s font-medium sm:text-display-l">
              {content.title}
            </h2>
          </div>
          <p className="max-w-[560px] text-[17px] leading-[1.6] text-oat lg:text-lead">{content.lead}</p>
        </div>
        <PricingCards layout="stacked" providerCosts={providerCosts} />
      </div>
    </DotGrid>
  );
}
