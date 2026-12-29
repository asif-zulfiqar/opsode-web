import { cn } from "@/lib/cn";

export type DocHeaderProps = {
  title: { lead: string; accent?: string };
  subline?: string;
  /** Small line under the subline, e.g. "Last updated December 2026". */
  meta?: string;
  /** Classes for the inner column, e.g. a narrower reading width. */
  innerClassName?: string;
};

/**
 * Calm header for document pages (/faq, /privacy, /terms): H1 and
 * subline, no visual and no keys.
 */
export function DocHeader({ title, subline, meta, innerClassName }: DocHeaderProps) {
  return (
    <header className="pt-[104px] pb-12 sm:pt-[132px] lg:pt-[170px] lg:pb-[72px]">
      <div className={cn("wrap", innerClassName)}>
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
        {meta && <p className="mt-6 text-[15px] text-cocoa">{meta}</p>}
      </div>
    </header>
  );
}
