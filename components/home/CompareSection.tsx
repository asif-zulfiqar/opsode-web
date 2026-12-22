import { home } from "@/content/home";
import { site } from "@/content/site";
import { cn } from "@/lib/cn";
import { Led } from "@/components/ui/Led";
import { SectionIndex } from "@/components/ui/SectionIndex";

const { compare: content } = home;

/* Under md the feature and Opsode columns stay put and the competitors
   scroll sideways inside the card. LABEL_W must match the first <col>. */
const stickyLabel = "sticky left-0 z-[2] bg-bone";
const stickyOpsode =
  "sticky left-[116px] z-[2] bg-espresso shadow-[10px_0_14px_-10px_rgb(30_22_18/0.45)] md:left-0 md:shadow-none";

function Check() {
  return (
    <svg aria-hidden="true" focusable="false" width="13" height="13" viewBox="0 0 14 14" className="mt-[0.35em] flex-none">
      <path d="M2.5 7.4l3 3 6-6.6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** 06 · Compare: centred heading, comparison table in a bone card. */
export function CompareSection() {
  const lastRow = content.rows.length - 1;

  return (
    <section id="compare" aria-labelledby="compare-title" className="py-[88px] lg:py-[140px]">
      <div className="wrap">
        <div className="text-center leading-5">
          <SectionIndex index={content.index} label={content.label} className="leading-4" />
          <h2 id="compare-title" className="mt-5 font-display text-display-s font-medium lg:text-display-l">
            {content.title}
          </h2>
        </div>

        <div className="mt-10 overflow-hidden rounded-card bg-bone shadow-[inset_0_0_0_1px_var(--color-line)] lg:mt-14">
          <div
            role="region"
            aria-label={content.scrollLabel}
            tabIndex={0}
            className="overflow-x-auto overscroll-x-contain rounded-card focus-visible:outline-offset-[-3px]"
          >
            <table className="w-full min-w-[660px] table-fixed border-separate border-spacing-0 text-left text-[14px] leading-[1.45] md:text-[15px] md:leading-[1.3]">
              <colgroup>
                <col className="w-[116px] md:w-[22.6%]" />
                <col className="w-[136px] md:w-[20.8%]" />
                <col />
                <col />
                <col />
              </colgroup>
              <thead>
                <tr className="text-[13.5px] font-semibold md:text-[14px]">
                  <th
                    scope="col"
                    className={cn(stickyLabel, "rounded-tl-card shadow-[inset_1px_1px_0_var(--color-line)]")}
                  >
                    <span className="sr-only">{content.featureHeader}</span>
                  </th>
                  <th scope="col" className={cn(stickyOpsode, "px-4 py-5 text-cream md:px-6 md:py-[22px]")}>
                    <span className="flex items-center gap-2.5">
                      <Led pulse />
                      {site.name}
                    </span>
                  </th>
                  {content.competitors.map((name) => (
                    <th key={name} scope="col" className="px-4 py-5 text-cocoa md:px-6 md:py-[22px]">
                      {name}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {content.rows.map((row, r) => (
                  <tr key={row.feature}>
                    <th
                      scope="row"
                      className={cn(
                        stickyLabel,
                        "border-t border-sand px-4 py-4 font-medium md:px-6 md:py-[18px]",
                        r === lastRow
                          ? "rounded-bl-card shadow-[inset_1px_-1px_0_var(--color-line)]"
                          : "shadow-[inset_1px_0_0_var(--color-line)]",
                      )}
                    >
                      {row.feature}
                    </th>
                    <td
                      className={cn(
                        stickyOpsode,
                        "border-t border-[#2C221C] px-4 py-4 font-semibold text-[#FF8A5C] md:px-6 md:py-[18px]",
                      )}
                    >
                      <span className="flex gap-1.5">
                        <Check />
                        {row.opsode}
                      </span>
                    </td>
                    {row.others.map((value, c) => (
                      <td
                        key={content.competitors[c]}
                        className="border-t border-sand px-4 py-4 text-cocoa md:px-6 md:py-[18px]"
                      >
                        {value}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <p className="mt-5 text-[13px] leading-[1.5] text-cocoa">{content.footnote}</p>
      </div>
    </section>
  );
}
