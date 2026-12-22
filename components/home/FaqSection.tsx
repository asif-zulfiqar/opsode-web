import { home } from "@/content/home";
import { Button } from "@/components/ui/Button";
import { SectionIndex } from "@/components/ui/SectionIndex";
import { FaqAccordion } from "./FaqAccordion";

const { faq: content } = home;

/** 08 · FAQ: sticky heading and docs button left, accordion right. */
export function FaqSection() {
  return (
    <section id="faq" aria-labelledby="faq-title" className="border-t border-line bg-bone py-[88px] lg:py-[130px]">
      <div className="wrap grid gap-10 lg:grid-cols-[340px_1fr] lg:gap-16 xl:grid-cols-[420px_1fr] xl:gap-20">
        <div className="self-start lg:sticky lg:top-[120px]">
          <div className="leading-5">
            <SectionIndex index={content.index} label={content.label} className="leading-4" />
          </div>
          <h2
            id="faq-title"
            className="mt-5 max-w-[420px] font-display text-display-s font-medium sm:text-[52px] sm:leading-none sm:tracking-[-0.035em]"
          >
            {content.title}
          </h2>
          <Button href={content.docsCta.href} variant="dark" className="mt-8">
            {content.docsCta.label}
          </Button>
        </div>

        <FaqAccordion items={content.items} />
      </div>
    </section>
  );
}
