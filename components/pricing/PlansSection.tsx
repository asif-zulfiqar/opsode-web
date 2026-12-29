import { pricing } from "@/content/pricing";
import { PricingCards } from "@/components/home/PricingCards";

const { plans: content } = pricing;

/** The two plan cards. */
export function PlansSection() {
  return (
    <section
      id="plans"
      aria-labelledby="plans-title"
      className="bg-espresso py-[88px] text-cream lg:py-[140px]"
    >
      <div className="wrap">
        <div className="grid items-end gap-5 xl:grid-cols-[1fr_1fr] xl:gap-[60px]">
            <h2 id="plans-title" className="font-display text-display-m font-medium text-balance sm:text-display-l lg:text-[84px] lg:leading-[0.96]">
              {content.title}
            </h2>
          <p className="max-w-[560px] text-[17px] leading-[1.6] text-oat lg:text-lead">{content.lead}</p>
        </div>
        <PricingCards />
      </div>
    </section>
  );
}
