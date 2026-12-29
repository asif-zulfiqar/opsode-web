import SignalRings from "@/components/brand/SignalRings";
import { home } from "@/content/home";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/cn";

const { finalCta: content } = home;

/**
 * Closing call to action: the live ring fills the section and frames the
 * heading and the button in its open centre. dots adds the dot grid (homepage).
 */
export function FinalCta({ dots = false }: { dots?: boolean }) {
  return (
    <section
      aria-labelledby="final-cta-title"
      className={cn(
        "relative isolate grid min-h-[640px] place-items-center overflow-hidden bg-espresso text-cream sm:min-h-[860px] lg:min-h-[940px]",
        dots && "dot-grid-dark",
      )}
    >
      <div className="ring-fade pointer-events-none absolute top-1/2 left-1/2 -z-10 aspect-square w-[600px] -translate-x-1/2 -translate-y-1/2 sm:w-[900px]">
        <SignalRings tone="dark" inner={0.29} />
      </div>
      <div className="flex flex-col items-center text-center">
        <h2
          id="final-cta-title"
          className="font-display text-display-m font-medium sm:text-[72px] sm:leading-[0.96] sm:tracking-[-0.04em] lg:text-[80px]"
        >
          <span className="block">{content.title[0]}</span> <span className="block">{content.title[1]}</span>
        </h2>
        <Button href={content.primaryCta.href} className="mt-7 sm:mt-9">
          {content.primaryCta.label}
        </Button>
      </div>
    </section>
  );
}
