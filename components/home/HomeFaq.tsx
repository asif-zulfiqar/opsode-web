import { home } from "@/content/home";
import { Button } from "@/components/ui/Button";
import { FaqAccordion } from "./FaqAccordion";

const { faq: content } = home;

/** Homepage FAQ: full-width rows, large questions left, the open answer beside its question. */
export function HomeFaq() {
  return (
    <section id="faq" aria-labelledby="faq-title" className="border-t border-line bg-bone py-[88px] lg:py-[140px]">
      <div className="wrap">
        <h2
          id="faq-title"
          className="font-display text-display-m font-medium text-balance sm:text-display-l lg:text-[84px] lg:leading-[0.96]"
        >
          {content.title}
        </h2>
        <div className="mt-10 lg:mt-16">
          <FaqAccordion items={content.items} layout="board" />
        </div>
        <Button href={content.cta.href} variant="dark" className="mt-8 max-sm:w-full lg:mt-12">
          {content.cta.label}
        </Button>
      </div>
    </section>
  );
}
