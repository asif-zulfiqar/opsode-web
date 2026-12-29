import type { FaqItem } from "@/content/home";
import { cn } from "@/lib/cn";
import { Button } from "@/components/ui/Button";
import { FaqAccordion } from "./FaqAccordion";

export type FaqSectionContent = {
  title: string;
  cta: { label: string; href: string };
  items: FaqItem[];
};

/**
 * FAQ on inner pages (the homepage uses HomeFaq). split: heading and key stay
 * put on the left, on bone. board: large questions across the page, on cream.
 */
export function FaqSection({ content, layout = "split" }: { content: FaqSectionContent; layout?: "split" | "board" }) {
  const board = layout === "board";
  const cta = (
    <Button href={content.cta.href} variant="dark" className={cn("mt-8", board && "max-sm:w-full lg:mt-12")}>
      {content.cta.label}
    </Button>
  );

  return (
    <section id="faq" aria-labelledby="faq-title" className={cn("py-[88px] lg:py-[130px]", board ? "bg-cream" : "bg-bone")}>
      <div className={cn("wrap", !board && "grid gap-10 lg:grid-cols-[340px_1fr] lg:gap-16 xl:grid-cols-[420px_1fr] xl:gap-20")}>
        <div className={cn(!board && "self-start lg:sticky lg:top-[120px]")}>
          <h2
            id="faq-title"
            className={cn(
              "font-display text-display-s font-medium text-balance",
              board ? "mb-10 sm:text-display-l lg:mb-16 lg:text-[84px] lg:leading-[0.96]" : "max-w-[420px] sm:text-[52px] sm:leading-none sm:tracking-[-0.035em]",
            )}
          >
            {content.title}
          </h2>
          {!board && cta}
        </div>
        <FaqAccordion items={content.items} layout={board ? "board" : "list"} />
        {board && cta}
      </div>
    </section>
  );
}
