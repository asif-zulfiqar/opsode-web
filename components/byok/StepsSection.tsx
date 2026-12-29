"use client";

import { byok } from "@/content/byok";
import { cn } from "@/lib/cn";
import { useRevealOnce } from "@/lib/useRevealOnce";

const { steps: content } = byok;

function Jack({ last }: { last: boolean }) {
  return (
    <span
      aria-hidden="true"
      className="absolute top-0 left-0 grid size-[34px] place-items-center rounded-full bg-espresso shadow-[inset_0_0_0_3px_var(--color-socket)]"
    >
      <span className={cn("size-3.5 rounded-full", last ? "bg-cream" : "bg-signal")} />
    </span>
  );
}

/** Four steps on one cable. After the last step the cable goes on dashed: the fallback. */
export function StepsSection() {
  const { ref, phase } = useRevealOnce<HTMLOListElement>(0.4);

  return (
    <section id="steps" aria-labelledby="steps-title" className="overflow-hidden bg-bone py-[88px] lg:py-[130px]">
      <div className="wrap">
        <h2 id="steps-title" className="font-display text-display-m font-medium sm:text-display-l lg:text-[84px] lg:leading-[0.96]">
          {content.title}
        </h2>
        <p className="mt-5 max-w-[520px] text-[17px] leading-[1.6] text-cocoa lg:mt-7 lg:text-lead">{content.lead}</p>

        <ol ref={ref} data-reveal={phase} className="relative mt-12 grid gap-10 lg:mt-20 lg:grid-cols-4 lg:gap-8">
          {/* From the left page edge to the last jack, then dashed off the right edge. */}
          <li aria-hidden="true" role="presentation" className="run-cable pointer-events-none absolute inset-y-0 left-[14px] w-1.5 lg:inset-x-0 lg:top-[14px] lg:bottom-auto lg:h-1.5 lg:w-auto">
            <span className="absolute inset-x-0 top-0 bottom-20 rounded-full bg-signal lg:inset-y-0 lg:right-[calc(25%-41px)] lg:left-[-50vw] lg:shadow-[inset_0_1.5px_0_#ffb08a,0_7px_8px_-3px_rgb(30_22_18/0.35)]" />
            <span className="absolute inset-y-0 right-[-50vw] left-[calc(75%+58px)] hidden bg-[radial-gradient(circle,var(--color-ember)_2.5px,transparent_3px)] bg-size-[14px_6px] lg:block" />
          </li>
          {content.steps.map((step, i) => (
            <li key={step.title} className="relative pl-14 lg:pt-16 lg:pl-0">
              <Jack last={i === content.steps.length - 1} />
              <h3 className="font-display text-[26px] leading-[1.1] font-medium tracking-[-0.03em] lg:text-[28px]">{step.title}</h3>
              <p className="mt-2 max-w-[280px] text-[16px] leading-[1.55] text-cocoa lg:mt-3">{step.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
