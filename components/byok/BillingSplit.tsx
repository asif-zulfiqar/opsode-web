import { byok } from "@/content/byok";
import { DotGrid } from "@/components/ui/DotGrid";
import { DotNumber } from "@/components/ui/DotNumber";
import { Led } from "@/components/ui/Led";
import { Panel } from "@/components/ui/Panel";
import { SectionIndex } from "@/components/ui/SectionIndex";

const { billing: content } = byok;
const { providers, opsode } = content;

function Check() {
  return (
    <svg aria-hidden="true" focusable="false" width="14" height="14" viewBox="0 0 14 14" className="mt-[0.4em] flex-none text-signal">
      <path d="M2.5 7.4l3 3 6-6.6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/**
 * The line between the two bills: a solid espresso rule with a terminal at
 * each end and a label in the middle. Horizontal when the bills stack,
 * vertical when they sit side by side.
 */
function Divider() {
  return (
    <div className="relative flex h-[76px] items-center justify-center lg:h-auto">
      <span
        aria-hidden="true"
        className="absolute inset-x-0 top-1/2 h-[2px] -translate-y-1/2 bg-espresso lg:inset-x-auto lg:top-0 lg:bottom-0 lg:left-1/2 lg:h-auto lg:w-[2px] lg:translate-x-[-50%] lg:translate-y-0"
      />
      <span aria-hidden="true" className="absolute top-1/2 left-0 size-2.5 -translate-y-1/2 rounded-full bg-espresso lg:top-0 lg:left-1/2 lg:-translate-x-1/2 lg:translate-y-0" />
      <span aria-hidden="true" className="absolute top-1/2 right-0 size-2.5 -translate-y-1/2 rounded-full bg-espresso lg:top-auto lg:right-auto lg:bottom-0 lg:left-1/2 lg:-translate-x-1/2 lg:translate-y-0" />
      <p className="relative rounded-full bg-espresso px-3.5 py-2 font-mono text-[11px] leading-none tracking-[0.08em] whitespace-nowrap text-cream uppercase lg:[writing-mode:vertical-rl] lg:px-2 lg:py-3.5">
        {content.dividerLabel}
      </p>
    </div>
  );
}

/** 02 · What you pay, to whom: your providers' bills on the left, Opsode's fee on the right. */
export function BillingSplit() {
  return (
    <DotGrid as="section" id="billing" aria-labelledby="billing-title" className="py-[88px] lg:py-[130px]">
      <div className="wrap">
        <div className="grid items-end gap-5 lg:grid-cols-2 lg:gap-[60px]">
          <div className="leading-5">
            <SectionIndex index={content.index} label={content.label} className="leading-4" />
            <h2 id="billing-title" className="mt-5 font-display text-display-s font-medium lg:text-display-l">
              {content.title}
            </h2>
          </div>
          <p className="max-w-[540px] text-[17px] leading-[1.6] text-pretty text-cocoa lg:text-lead">{content.lead}</p>
        </div>

        <div className="mt-10 grid lg:mt-16 lg:grid-cols-[minmax(0,1fr)_96px_minmax(0,1fr)]">
          {/* Left: your providers */}
          <article
            aria-labelledby="billing-providers"
            className="flex flex-col rounded-card bg-bone p-6 shadow-[inset_0_0_0_1px_var(--color-line)] sm:p-8"
          >
            <p className="font-mono text-label text-cocoa uppercase">{providers.eyebrow}</p>
            <h3 id="billing-providers" className="mt-3 font-display text-[30px] leading-none font-medium tracking-[-0.03em] sm:text-[36px]">
              {providers.title}
            </h3>
            <p className="mt-3 text-[16px] leading-[1.6] text-cocoa">{providers.body}</p>

            <ul className="mt-6 border-b border-line">
              {providers.lines.map((line) => (
                <li
                  key={line.layer}
                  className="grid grid-cols-[58px_minmax(0,1fr)] items-center gap-x-3 gap-y-1 border-t border-line py-3.5 sm:grid-cols-[64px_minmax(0,1fr)_auto]"
                >
                  <span className="font-mono text-[11.5px] tracking-[0.06em] text-cocoa">{line.layer}</span>
                  <span className="min-w-0">
                    <span className="block text-[17px] leading-tight font-semibold">{line.provider}</span>
                    <span className="block text-[14px] leading-snug text-cocoa">{line.name}</span>
                  </span>
                  <span className="col-start-2 font-mono text-[12px] text-cocoa sm:col-start-3 sm:text-right">
                    {providers.per} {line.unit}
                  </span>
                </li>
              ))}
            </ul>
            <p className="mt-5 text-[14px] leading-[1.5] text-cocoa">{providers.note}</p>
          </article>

          <Divider />

          {/* Right: Opsode */}
          <Panel as="article" screws aria-labelledby="billing-opsode" className="flex flex-col p-6 sm:p-8">
            <p className="flex items-center gap-2 font-mono text-label text-tan uppercase">
              <Led pulse size={7} />
              {opsode.eyebrow}
            </p>
            <h3 id="billing-opsode" className="mt-3 font-display text-[30px] leading-none font-medium tracking-[-0.03em] sm:text-[36px]">
              {opsode.title}
            </h3>
            <p className="mt-6">
              <DotNumber value={opsode.price} className="text-[64px] text-signal sm:text-[88px] lg:text-[104px]" />
              <span className="ml-2 text-[18px] text-tan">{opsode.unit}</span>
            </p>
            <p className="mt-3 mb-6 text-[16px] leading-[1.6] text-tan">{opsode.body}</p>
            <ul className="mt-auto border-b border-bark pt-0 text-[16px] leading-[1.5] text-[#E6DCCB]">
              {opsode.covers.map((item) => (
                <li key={item} className="flex gap-2.5 border-t border-bark py-3.5">
                  <Check />
                  {item}
                </li>
              ))}
            </ul>
          </Panel>
        </div>
      </div>
    </DotGrid>
  );
}
