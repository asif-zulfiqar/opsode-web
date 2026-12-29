"use client";

import type { CSSProperties } from "react";
import { demo } from "@/content/demo";
import { useRevealOnce } from "@/lib/useRevealOnce";
import { LayerIcon } from "@/components/ui/LayerIcon";

const { call } = demo;

/** The bars play at a third of real speed, so each hand-over can be seen. */
const SLOWDOWN = 3;

let elapsed = 0;
const stages = call.stages.map((stage) => {
  const meter = call.meters.find((m) => m.layer.toLowerCase() === stage.layer);
  if (!meter) throw new Error(`No console meter for ${stage.layer}`);
  const from = elapsed;
  elapsed += meter.ms;
  return { ...stage, provider: meter.provider, ms: meter.ms, from };
});
const total = elapsed;

/**
 * One reply as a waterfall: each layer's bar starts where the one before it
 * ends, to scale, so the three rows add up to the round trip.
 */
export function CallChain() {
  const { ref, phase } = useRevealOnce<HTMLOListElement>(0.35);

  return (
    <section aria-labelledby="call-title" className="overflow-hidden bg-cream py-[88px] lg:py-[130px]">
      <div className="wrap">
        <h2 id="call-title" className="max-w-[900px] font-display text-display-m font-medium text-balance sm:text-display-l lg:text-[84px] lg:leading-[0.96]">
          {call.title}
        </h2>
        <p className="mt-5 max-w-[560px] text-[17px] leading-[1.6] text-cocoa lg:mt-7 lg:text-lead">{call.lead}</p>

        <ol ref={ref} data-reveal={phase} aria-label={call.chainLabel} className="mt-12 lg:mt-16">
          {stages.map((stage) => (
            <li
              key={stage.layer}
              className="border-t border-line py-7 lg:py-9"
              style={
                {
                  "--start": `${(stage.from / total) * 100}%`,
                  "--width": `${(stage.ms / total) * 100}%`,
                  "--from": `${stage.from * SLOWDOWN}ms`,
                  "--d": `${stage.ms * SLOWDOWN}ms`,
                } as CSSProperties
              }
            >
              <div aria-hidden="true" className="fall-bar ml-(--start) h-5 w-(--width) rounded-[5px] bg-signal shadow-[inset_0_-4px_0_rgb(0_0_0/0.16),inset_0_1px_0_rgb(255_255_255/0.35)] lg:h-9 lg:rounded-[8px]" />
              <div className="mt-5 grid gap-x-10 gap-y-3 lg:mt-6 lg:grid-cols-[minmax(0,4fr)_minmax(0,5fr)_220px] lg:items-start">
                <h3 className="flex items-center gap-3.5 font-display text-[28px] leading-none font-medium tracking-[-0.03em] lg:text-[36px]">
                  <LayerIcon layer={stage.layer} className="size-7 lg:size-8" />
                  {stage.title}
                </h3>
                <p className="max-w-[560px] text-[17px] leading-[1.6] text-cocoa">{stage.body}</p>
                <p className="lg:text-right">
                  <span className="font-display text-[28px] leading-none font-medium tracking-[-0.03em] lg:text-[36px]">
                    {stage.ms} {call.unit}
                  </span>
                  <span className="ml-3 text-[15px] text-cocoa lg:mt-1.5 lg:ml-0 lg:block">{stage.provider}</span>
                </p>
              </div>
            </li>
          ))}
        </ol>

        <div className="grid gap-x-10 gap-y-4 border-t-2 border-espresso pt-7 lg:grid-cols-[minmax(0,4fr)_minmax(0,5fr)_220px] lg:pt-9">
          <p className="font-display text-[28px] leading-none font-medium tracking-[-0.03em] lg:text-[36px]">{call.total.label}</p>
          <div className="max-w-[560px] text-[17px] leading-[1.6]">
            <p>{call.total.body}</p>
            <p className="mt-2 text-cocoa">{call.fallback}</p>
          </div>
          <p className="font-display text-[56px] leading-[0.8] font-medium tracking-[-0.05em] whitespace-nowrap text-ember lg:text-right lg:text-[84px]">
            {total} <span className="text-[0.45em] tracking-[-0.03em]">{call.unit}</span>
          </p>
        </div>
      </div>
    </section>
  );
}
