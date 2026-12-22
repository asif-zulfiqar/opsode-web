import type { ReactNode } from "react";
import type { HeroStat } from "@/content/home";
import { cn } from "@/lib/cn";
import { Button } from "@/components/ui/Button";
import { DotGrid } from "@/components/ui/DotGrid";
import { DotNumber } from "@/components/ui/DotNumber";
import { Led } from "@/components/ui/Led";
import { MicIcon } from "@/components/home/MicIcon";

type Cta = { label: string; href: string };

export type PageHeroProps = {
  /** light: cream dot grid. dark: espresso dot grid. */
  tone?: "light" | "dark";
  /**
   * split: copy left, visual right (the homepage hero).
   * stacked: badge and H1 left, subline and keys right, the visual full width
   * below, for wide visuals such as the patch bay.
   */
  layout?: "split" | "stacked";
  badge: string;
  title: { lead: string; accent: string };
  subline: string;
  /** Leave both keys out when the visual is the action, as on /demo. */
  primaryCta?: Cta & { mic?: boolean };
  secondaryCta?: Cta;
  stats?: HeroStat[];
  /** The visual: the console, the ring image, the patch bay, ... */
  visual: ReactNode;
  /** Grid columns at xl for the split layout, e.g. "xl:grid-cols-[1fr_540px]". */
  columnsClassName?: string;
};

/**
 * Inner-page hero: the homepage hero's badge, H1, subline, keys and Doto stats,
 * with a visual beside them (split) or below them (stacked).
 */
export function PageHero({
  tone = "light",
  layout = "split",
  badge,
  title,
  subline,
  primaryCta,
  secondaryCta,
  stats,
  visual,
  columnsClassName = "xl:grid-cols-[1fr_540px]",
}: PageHeroProps) {
  const dark = tone === "dark";
  const stacked = layout === "stacked";

  const heading = (
    <>
      <p
        className={cn(
          "inline-flex items-center gap-2 rounded-full border px-3 py-2 font-mono text-[10.5px] leading-[1.3] tracking-[0.06em] uppercase sm:px-3.5 sm:text-label",
          dark ? "border-bark bg-roast text-tan" : "border-line bg-bone text-cocoa",
        )}
      >
        <Led tone="live" />
        {badge}
      </p>

      <h1
        id="page-title"
        className="mt-6 max-w-[620px] font-display text-display-m font-medium sm:mt-7 sm:text-[60px] sm:leading-[0.98] sm:tracking-[-0.035em] xl:text-display-xl"
      >
        <span className="block">{title.lead}</span>{" "}
        <span className={cn("block", dark ? "text-signal" : "text-ember")}>{title.accent}</span>
      </h1>
    </>
  );

  const body = (
    <>
      <p
        className={cn(
          "max-w-[540px] text-[17px] leading-[1.6] sm:text-lead",
          !stacked && "mt-6 sm:mt-7",
          dark ? "text-oat" : "text-cocoa",
        )}
      >
        {subline}
      </p>

      {(primaryCta || secondaryCta) && (
        <div className="mt-8 flex flex-wrap gap-3 sm:mt-9">
          {primaryCta && (
            <Button href={primaryCta.href} className="max-sm:w-full">
              {primaryCta.mic && <MicIcon />}
              {primaryCta.label}
            </Button>
          )}
          {secondaryCta && (
            <Button href={secondaryCta.href} variant="ghost" tone={tone} className="max-sm:w-full">
              {secondaryCta.label}
            </Button>
          )}
        </div>
      )}

      {stats && (
        <dl
          className={cn(
            "mt-10 flex flex-wrap gap-x-7 gap-y-5 border-t pt-[26px] sm:mt-11",
            dark ? "border-bark" : "border-line",
          )}
        >
          {stats.map((stat) => (
            <div key={stat.label} className="flex flex-col-reverse">
              <dt className={cn("mt-0.5 text-[13px] leading-4", dark ? "text-tan" : "text-cocoa")}>{stat.label}</dt>
              <dd>
                <DotNumber
                  value={stat.value}
                  unit={stat.unit}
                  unitClassName="text-[18px]"
                  className="text-[34px] leading-[1.206]!"
                />
              </dd>
            </div>
          ))}
        </dl>
      )}
    </>
  );

  return (
    <DotGrid
      as="section"
      tone={tone}
      aria-labelledby="page-title"
      className={cn(
        "overflow-hidden pt-[104px] pb-14 sm:pt-[132px] lg:pt-[170px] lg:pb-[90px]",
        dark && "bg-espresso text-cream",
      )}
    >
      {stacked ? (
        <div className="wrap">
          <div className="grid items-end gap-6 lg:grid-cols-2 lg:gap-[60px]">
            <div className="min-w-0">{heading}</div>
            <div className="min-w-0 lg:pb-1">{body}</div>
          </div>
          <div className="mt-10 lg:mt-16">{visual}</div>
        </div>
      ) : (
        <div className={cn("wrap grid items-center gap-12 xl:gap-14", columnsClassName)}>
          <div className="relative z-[1] min-w-0">
            {heading}
            {body}
          </div>
          {visual}
        </div>
      )}
    </DotGrid>
  );
}
