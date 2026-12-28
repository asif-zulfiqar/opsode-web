import { home, type FaqItem } from "@/content/home";
import { Button } from "@/components/ui/Button";
import { SectionIndex } from "@/components/ui/SectionIndex";
import { FaqAccordion } from "./FaqAccordion";

export type FaqSectionContent = {
  /** Inner pages only. The homepage has no section index. */
  index?: string;
  label?: string;
  title: string;
  cta: { label: string; href: string };
  items: FaqItem[];
};

const homeFaq: FaqSectionContent = { ...home.faq, cta: home.faq.docsCta };

/** FAQ: sticky heading and a dark button left, accordion right. Defaults to the homepage FAQ. */
export function FaqSection({ content = homeFaq }: { content?: FaqSectionContent }) {
  return (
    <section id="faq" aria-labelledby="faq-title" className="border-t border-line bg-bone py-[88px] lg:py-[130px]">
      <div className="wrap grid gap-10 lg:grid-cols-[340px_1fr] lg:gap-16 xl:grid-cols-[420px_1fr] xl:gap-20">
        <div className="self-start lg:sticky lg:top-[120px]">
          <div className="leading-5">
            {content.index && content.label && (
              <SectionIndex index={content.index} label={content.label} className="mb-5 leading-4" />
            )}
          </div>
          <h2
            id="faq-title"
            className="max-w-[420px] font-display text-display-s font-medium sm:text-[52px] sm:leading-none sm:tracking-[-0.035em]"
          >
            {content.title}
          </h2>
          <Button href={content.cta.href} variant="dark" className="mt-8">
            {content.cta.label}
          </Button>
        </div>

        <FaqAccordion items={content.items} />
      </div>
    </section>
  );
}
