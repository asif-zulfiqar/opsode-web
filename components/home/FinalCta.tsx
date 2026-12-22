import { home } from "@/content/home";
import { Button } from "@/components/ui/Button";
import { DotGrid } from "@/components/ui/DotGrid";
import { SignalRing } from "./SignalRing";

const { finalCta: content } = home;

/**
 * Closing call to action. The site footer follows on the same espresso dot
 * grid; the grid is anchored to the bottom edge so its rows run on into the
 * footer without a seam.
 */
export function FinalCta() {
  return (
    <DotGrid
      as="section"
      tone="dark"
      aria-labelledby="final-cta-title"
      className="overflow-hidden bg-espresso bg-bottom-left pt-[88px] pb-14 text-cream lg:pt-[130px] lg:pb-[90px]"
    >
      <div className="wrap grid items-center gap-4 lg:grid-cols-2 lg:gap-10">
        <div className="relative z-[1]">
          <h2
            id="final-cta-title"
            className="font-display text-display-m font-medium sm:text-[64px] sm:leading-[0.95] sm:tracking-[-0.035em] xl:text-[76px]"
          >
            <span className="sm:block">{content.title[0]}</span> <span className="sm:block">{content.title[1]}</span>
          </h2>
          <p className="mt-[22px] max-w-[460px] text-[17px] leading-[1.6] text-oat lg:text-lead">{content.lead}</p>
          <div className="mt-[34px] flex flex-wrap gap-3">
            <Button href={content.primaryCta.href} className="max-sm:w-full">
              {content.primaryCta.label}
            </Button>
            <Button href={content.secondaryCta.href} variant="ghost" tone="dark" className="max-sm:w-full">
              {content.secondaryCta.label}
            </Button>
          </div>
        </div>

        <div className="relative h-[320px] sm:h-[400px] lg:h-[440px]">
          <SignalRing
            sizes="(min-width: 1024px) 640px, 480px"
            className="left-1/2 w-[480px] -translate-x-1/2 sm:w-[560px] lg:w-[640px]"
          />
        </div>
      </div>
    </DotGrid>
  );
}
