import { home } from "@/content/home";
import { PricingBoard } from "./PricingBoard";

const { pricing: content } = home;

/** Pricing: heading, two tall plan cards, the fee calculator as a wide strip. */
export function PricingSection() {
  return (
    <section id="pricing" aria-labelledby="pricing-title" className="bg-espresso py-[88px] text-cream lg:py-[140px]">
      <div className="wrap">
        <h2 id="pricing-title" className="font-display text-display-s font-medium sm:text-display-l lg:text-[84px] lg:leading-[0.96]">
          {content.title.map((line) => (
            <span key={line} className="block text-balance">
              {line}
            </span>
          ))}
        </h2>
        <p className="mt-6 max-w-[600px] text-[17px] leading-[1.6] text-oat lg:mt-8 lg:text-lead">{content.lead}</p>
        <PricingBoard />
      </div>
    </section>
  );
}
