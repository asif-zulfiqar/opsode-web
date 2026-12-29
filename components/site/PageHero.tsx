import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { Button } from "@/components/ui/Button";

type Cta = { label: string; href: string };

export type PageHeroProps = {
  /** light: cream. dark: espresso. */
  tone?: "light" | "dark";
  title: { lead: string; accent: string };
  subline: string;
  primaryCta: Cta;
  secondaryCta: Cta;
  /** Beside the copy at xl, below it on smaller screens. */
  visual: ReactNode;
  /** Grid columns at xl, e.g. "xl:grid-cols-[1fr_540px]". */
  columnsClassName: string;
};

/** Inner-page hero: H1, subline, two keys and optional with the page's own visual beside them. */
export function PageHero({ tone = "light", title, subline, primaryCta, secondaryCta, visual, columnsClassName }: PageHeroProps) {
  const dark = tone === "dark";

  return (
    <section
      aria-labelledby="page-title"
      className={cn(
        "overflow-hidden pt-[112px] pb-14 sm:pt-[140px] lg:pt-[170px] lg:pb-[96px]",
        dark ? "bg-espresso text-cream" : "bg-cream",
      )}
    >
      <div className={cn("wrap grid items-center gap-12 xl:gap-14", columnsClassName)}>
        <div className="relative z-[1] min-w-0">
          <h1
            id="page-title"
            className="font-display text-display-m font-medium sm:text-[60px] sm:leading-[0.98] sm:tracking-[-0.035em] xl:text-[84px] xl:leading-[0.94]"
          >
            <span className="block">{title.lead}</span>{" "}
            <span className={cn("block", dark ? "text-signal" : "text-ember")}>{title.accent}</span>
          </h1>
          <p className={cn("mt-6 max-w-[520px] text-[17px] leading-[1.6] sm:mt-7 sm:text-lead", dark ? "text-oat" : "text-cocoa")}>
            {subline}
          </p>
          <div className="mt-8 flex flex-wrap gap-3 sm:mt-9">
            <Button href={primaryCta.href} className="max-sm:w-full">
              {primaryCta.label}
            </Button>
            <Button href={secondaryCta.href} variant="ghost" tone={tone} className="max-sm:w-full">
              {secondaryCta.label}
            </Button>
          </div>
        </div>
        {visual}
      </div>
    </section>
  );
}
