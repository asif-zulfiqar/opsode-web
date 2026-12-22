import { cn } from "@/lib/cn";
import { DotGrid } from "@/components/ui/DotGrid";
import { Led } from "@/components/ui/Led";

export type DocHeaderProps = {
  badge?: string;
  title: { lead: string; accent?: string };
  subline?: string;
  /** Mono line under the subline, e.g. "Last updated December 2026". */
  meta?: string;
  /** Classes for the inner column, e.g. a narrower reading width. */
  innerClassName?: string;
};

/**
 * Calm header for document pages (/faq, /privacy, /terms): cream dot grid,
 * badge, H1 and subline, no visual and no keys. Same type as the /security header.
 */
export function DocHeader({ badge, title, subline, meta, innerClassName }: DocHeaderProps) {
  return (
    <DotGrid as="header" className="pt-[104px] pb-12 sm:pt-[132px] lg:pt-[170px] lg:pb-[72px]">
      <div className={cn("wrap", innerClassName)}>
        {badge && (
          <p className="mb-6 inline-flex items-center gap-2 rounded-full border border-line bg-bone px-3 py-2 font-mono text-[10.5px] leading-[1.3] tracking-[0.06em] text-cocoa uppercase sm:mb-7 sm:px-3.5 sm:text-label">
            <Led tone="live" />
            {badge}
          </p>
        )}
        <h1 className="max-w-[820px] font-display text-display-m font-medium sm:text-[60px] sm:leading-[0.98] sm:tracking-[-0.035em] xl:text-display-xl">
          <span className="block">{title.lead}</span>
          {title.accent && (
            <>
              {" "}
              <span className="block text-ember">{title.accent}</span>
            </>
          )}
        </h1>
        {subline && <p className="mt-6 max-w-[620px] text-[17px] leading-[1.6] text-cocoa sm:mt-7 sm:text-lead">{subline}</p>}
        {meta && <p className="mt-6 font-mono text-[12px] tracking-[0.06em] text-cocoa uppercase">{meta}</p>}
      </div>
    </DotGrid>
  );
}
