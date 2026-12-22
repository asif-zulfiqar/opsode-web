import { pricing, type PlanCell } from "@/content/pricing";
import { cn } from "@/lib/cn";
import { DotNumber } from "@/components/ui/DotNumber";
import { Led } from "@/components/ui/Led";
import { SectionIndex } from "@/components/ui/SectionIndex";

const { features: content } = pricing;
const [standard, enterprise] = content.plans;

function Check() {
  return (
    <svg aria-hidden="true" focusable="false" width="15" height="15" viewBox="0 0 14 14" className="flex-none">
      <path d="M2.5 7.4l3 3 6-6.6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function Cell({ value, dark }: { value: PlanCell; dark: boolean }) {
  if (value === true) {
    return (
      <span className={dark ? "text-signal" : "text-ember"}>
        <Check />
        <span className="sr-only">{content.included}</span>
      </span>
    );
  }
  if (value === false) {
    return (
      <span className={dark ? "text-dust" : "text-cocoa"}>
        <span aria-hidden="true">—</span>
        <span className="sr-only">{content.notIncluded}</span>
      </span>
    );
  }
  return <span className={cn("font-medium", dark ? "text-cream" : "text-espresso")}>{value}</span>;
}

const cellPad = "px-3 py-3.5 sm:px-6 sm:py-4";
const lightCell = "border-t border-sand";
const darkCell = "border-t border-[#2C221C] bg-espresso";

/** 02 · Plan features: Standard and Enterprise side by side, grouped rows. */
export function PlanFeatureTable() {
  return (
    <section id="plan-features" aria-labelledby="plan-features-title" className="py-[88px] lg:py-[140px]">
      <div className="wrap">
        <div className="text-center leading-5">
          <SectionIndex index={content.index} label={content.label} className="leading-4" />
          <h2 id="plan-features-title" className="mt-5 font-display text-display-s font-medium lg:text-display-l">
            {content.title}
          </h2>
        </div>

        <div className="mx-auto mt-10 max-w-[1040px] overflow-hidden rounded-card border border-line bg-bone lg:mt-14">
          <table className="w-full table-fixed border-separate border-spacing-0 text-left text-[14px] leading-[1.4] sm:text-[15px]">
            <caption className="sr-only">{content.scrollLabel}</caption>
            <colgroup>
              <col className="w-[40%] sm:w-[46%]" />
              <col />
              <col />
            </colgroup>
            <thead>
              <tr>
                <th scope="col" className="px-3 py-5 sm:px-6 sm:py-6">
                  <span className="sr-only">{content.featureHeader}</span>
                </th>
                <th scope="col" className="px-3 py-5 align-bottom sm:px-6 sm:py-6">
                  <span className="block font-mono text-[10.5px] leading-[1.3] font-normal tracking-[0.04em] text-cocoa uppercase sm:text-label sm:tracking-[0.06em]">
                    {standard.name}
                  </span>
                  <span className="mt-2 block font-normal">
                    <DotNumber value={standard.price} className="text-[22px] sm:text-[40px]" />
                    <span className="block text-[13px] text-cocoa sm:ml-1 sm:inline sm:text-[15px]">{standard.unit}</span>
                  </span>
                </th>
                <th scope="col" className="bg-espresso px-3 py-5 align-bottom text-cream sm:px-6 sm:py-6">
                  <span className="flex items-center gap-2 font-mono text-[10.5px] leading-[1.3] font-normal tracking-[0.04em] text-tan uppercase sm:text-label sm:tracking-[0.06em]">
                    <Led pulse size={7} className="max-sm:hidden" />
                    {enterprise.name}
                  </span>
                  <span className="mt-2 block font-normal">
                    <DotNumber value={enterprise.price} className="text-[22px] sm:text-[40px]" />
                    <span className="block text-[13px] text-tan sm:ml-1 sm:inline sm:text-[15px]">{enterprise.unit}</span>
                  </span>
                </th>
              </tr>
            </thead>
            {content.groups.map((group) => (
              <tbody key={group.title}>
                <tr>
                  <th
                    scope="rowgroup"
                    className={cn(
                      lightCell,
                      "px-3 pt-7 pb-2 font-mono text-[11px] leading-[1.3] font-normal tracking-[0.06em] text-cocoa uppercase sm:px-6 sm:pt-8 sm:text-label",
                    )}
                  >
                    {group.title}
                  </th>
                  <td className={lightCell} />
                  <td className={darkCell} />
                </tr>
                {group.rows.map((row) => (
                  <tr key={row.feature}>
                    <th scope="row" className={cn(lightCell, cellPad, "font-medium")}>
                      {row.feature}
                    </th>
                    <td className={cn(lightCell, cellPad)}>
                      <Cell value={row.standard} dark={false} />
                    </td>
                    <td className={cn(darkCell, cellPad)}>
                      <Cell value={row.enterprise} dark />
                    </td>
                  </tr>
                ))}
              </tbody>
            ))}
          </table>
        </div>
      </div>
    </section>
  );
}
