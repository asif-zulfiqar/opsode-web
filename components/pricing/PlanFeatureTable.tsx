import { Fragment } from "react";
import { pricing, type PlanCell } from "@/content/pricing";

const { features: content } = pricing;

function Cell({ value }: { value: PlanCell }) {
  if (value === true) {
    return (
      <span className="text-ember">
        <svg aria-hidden="true" focusable="false" width="18" height="18" viewBox="0 0 14 14">
          <path d="M2.5 7.4l3 3 6-6.6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        <span className="sr-only">{content.included}</span>
      </span>
    );
  }
  if (value === false) return <span className="text-cocoa">{content.notIncluded}</span>;
  return <span className="font-semibold">{value}</span>;
}

/** Standard and Enterprise side by side: an open table beside a heading that stays put. */
export function PlanFeatureTable() {
  return (
    <section id="plan-features" aria-labelledby="plan-features-title" className="bg-bone py-[88px] lg:py-[130px]">
      <div className="wrap grid gap-10 lg:grid-cols-[320px_1fr] lg:gap-20">
        <h2 id="plan-features-title" className="self-start font-display text-display-s font-medium sm:text-[46px] sm:leading-none sm:tracking-[-0.035em] lg:sticky lg:top-[130px]">
          {content.title}
        </h2>
        <table className="w-full table-fixed border-collapse text-left text-[15px] leading-[1.4] sm:text-[17px]">
          <caption className="sr-only">{content.scrollLabel}</caption>
          <colgroup>
            <col className="w-[40%] sm:w-[46%]" />
            <col />
            <col />
          </colgroup>
          <thead>
            <tr>
              <td />
              {content.plans.map((plan) => (
                <th key={plan.id} scope="col" className="pr-2 pb-6 align-bottom font-normal">
                  <span className="block font-display text-[19px] leading-[1.1] font-medium tracking-[-0.02em] sm:text-[28px]">{plan.name}</span>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {content.groups.map((group) => (
              <Fragment key={group.title}>
                <tr>
                  <th scope="colgroup" colSpan={3} className="pt-10 pb-3 text-[19px] font-semibold sm:text-[21px]">
                    {group.title}
                  </th>
                </tr>
                {group.rows.map((row) => (
                  <tr key={row.feature} className="border-t border-line">
                    <th scope="row" className="py-3.5 pr-4 font-normal">
                      {row.feature}
                    </th>
                    <td className="py-3.5 pr-2">
                      <Cell value={row.standard} />
                    </td>
                    <td className="py-3.5">
                      <Cell value={row.enterprise} />
                    </td>
                  </tr>
                ))}
              </Fragment>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
