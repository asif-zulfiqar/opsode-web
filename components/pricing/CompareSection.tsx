"use client";

import type { CSSProperties } from "react";
import { pricing } from "@/content/pricing";
import { site } from "@/content/site";
import { cn } from "@/lib/cn";
import { useRevealOnce } from "@/lib/useRevealOnce";
import { Logo } from "@/components/site/Logo";
import { LayerIcon } from "@/components/ui/LayerIcon";

const { compare: content } = pricing;

/* Under md the feature and Opsode columns stay put and the competitors
   scroll sideways. The left offset must match the first <col>. */
const stickyLabel = "sticky left-0 z-[2] bg-cream pr-3 max-md:pl-5";
const stickyOpsode = "sticky left-[132px] z-[2] bg-espresso px-4 md:static md:px-8";

function Check() {
  return (
    <svg aria-hidden="true" focusable="false" width="16" height="16" viewBox="0 0 14 14" className="mt-[0.3em] flex-none">
      <path d="M2.5 7.4l3 3 6-6.6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/**
 * Opsode against three platforms, on the open page. The Opsode column is one
 * espresso module standing taller than the table; its rows switch on in turn.
 */
export function CompareSection() {
  const { ref, phase } = useRevealOnce<HTMLTableElement>(0.2);

  return (
    <section id="compare" aria-labelledby="compare-title" className="bg-cream py-[88px] lg:py-[140px]">
      <div className="wrap">
        <h2 id="compare-title" className="font-display text-[52px] leading-[0.94] font-medium tracking-[-0.045em] sm:text-[84px] lg:text-[128px]">
          {content.title.map((line) => (
            <span key={line} className="block">
              {line}{" "}
            </span>
          ))}
        </h2>

        <div
          role="region"
          aria-label={content.scrollLabel}
          tabIndex={0}
          className="mt-10 overflow-x-auto overscroll-x-contain focus-visible:outline-offset-[-3px] max-md:-mx-5 lg:mt-16"
        >
          <table
            ref={ref}
            data-reveal={phase}
            className="w-full min-w-[760px] table-fixed border-separate border-spacing-0 text-left text-[15px] leading-[1.35] md:text-[17px]"
          >
            <colgroup>
              <col className="w-[132px] md:w-[23%]" />
              <col className="w-[156px] md:w-[27%]" />
              <col />
              <col />
              <col />
            </colgroup>
            <thead>
              <tr>
                <th scope="col" className={stickyLabel}>
                  <span className="sr-only">{content.featureHeader}</span>
                </th>
                <th scope="col" className={cn(stickyOpsode, "rounded-t-[24px] pt-5 pb-3 md:rounded-t-panel md:pt-7 md:pb-5")}>
                  <Logo className="-ml-1 h-14 md:-ml-2 md:h-[84px]" />
                  <span className="sr-only">{site.name}</span>
                </th>
                {content.competitors.map((name) => (
                  <th key={name} scope="col" className="px-4 pb-5 align-bottom font-semibold md:pl-7">
                    {name}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {content.rows.map((row, r) => (
                <tr key={row.feature} className="group">
                  <th scope="row" className={cn(stickyLabel, "border-t border-line py-4 font-medium md:py-[22px]")}>
                    <span className="flex items-center gap-3">
                      {row.layer && <LayerIcon layer={row.layer} className="size-5 max-md:hidden" />}
                      {row.feature}
                    </span>
                  </th>
                  <td
                    style={{ "--i": r } as CSSProperties}
                    className={cn(stickyOpsode, "plug-row border-t border-bark py-4 font-semibold text-[#ff8a5c] md:py-[22px] md:text-[19px]")}
                  >
                    <span className="flex gap-2">
                      <Check />
                      {row.opsode}
                    </span>
                  </td>
                  {row.others.map((value, c) => (
                    <td key={content.competitors[c]} className="border-t border-line px-4 py-4 text-cocoa md:py-[22px] md:pl-7">
                      {value}
                    </td>
                  ))}
                </tr>
              ))}
              {/* The foot of the module */}
              <tr aria-hidden="true">
                <td className={stickyLabel} />
                <td className={cn(stickyOpsode, "h-5 rounded-b-[24px] md:h-8 md:rounded-b-panel")} />
                <td colSpan={3} className="border-t border-line" />
              </tr>
            </tbody>
          </table>
        </div>

        <p className="mt-6 max-w-[620px] text-[15px] leading-[1.5] text-cocoa">{content.footnote}</p>
      </div>
    </section>
  );
}
