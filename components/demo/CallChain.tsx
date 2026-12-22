"use client";

import type { CSSProperties } from "react";
import { demo } from "@/content/demo";
import { useRevealOnce } from "@/lib/useRevealOnce";
import { DotNumber } from "@/components/ui/DotNumber";
import { Led } from "@/components/ui/Led";

const { call } = demo;
const SEGMENTS = 6;

/** Round arrow between two stage cards: right on desktop, down on mobile. */
function Connector() {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      width="20"
      height="20"
      viewBox="0 0 20 20"
      className="absolute -bottom-[17px] left-[calc(50%-10px)] z-[2] rotate-90 lg:top-[38px] lg:-right-[17px] lg:bottom-auto lg:left-auto lg:rotate-0"
    >
      <circle cx="10" cy="10" r="9" fill="var(--color-espresso)" stroke="var(--color-bark)" />
      <path d="M8 6l4 4-4 4" fill="none" stroke="var(--color-tan)" strokeWidth="1.6" />
    </svg>
  );
}

/**
 * The three layers a reply passes through, each with the console's meter
 * explained, then the round trip they add up to. Meters fill once in view.
 */
export function CallChain() {
  const { ref, phase } = useRevealOnce<HTMLDivElement>(0.25);
  const stages = call.stages.map((stage) => {
    const meter = call.meters.find((m) => m.layer === stage.layer);
    if (!meter) throw new Error(`No console meter for ${stage.layer}`);
    return { ...stage, meter };
  });
  const total = stages.reduce((sum, stage) => sum + stage.meter.ms, 0);

  return (
    <section aria-labelledby="call-title" className="border-t border-bark pt-14 lg:pt-[88px]">
      <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_480px] lg:items-end lg:gap-[60px]">
        <h2
          id="call-title"
          className="font-display text-display-s font-medium text-balance sm:text-[52px] sm:leading-none sm:tracking-[-0.035em]"
        >
          {call.title}
        </h2>
        <p className="max-w-[520px] text-[17px] leading-[1.6] text-tan lg:pb-1">{call.lead}</p>
      </div>

      <div ref={ref} data-reveal={phase}>
        <ol aria-label={call.chainLabel} className="mt-10 grid gap-[14px] lg:mt-14 lg:grid-cols-3">
          {stages.map((stage, i) => {
            const last = i === stages.length - 1;
            return (
              <li
                key={stage.layer}
                className="relative flex flex-col rounded-[22px] bg-roast p-6 shadow-[inset_0_0_0_1px_var(--color-bark)] sm:p-7"
              >
                <p className="font-mono text-label text-tan uppercase">
                  {stage.layer}
                  <span aria-hidden="true"> · </span>
                  <span className="sr-only">, </span>
                  {stage.name}
                </p>

                <div className="mt-6 flex items-end justify-between gap-4">
                  <DotNumber value={String(stage.meter.ms)} unit={call.unit} className="text-[48px] text-cream" unitClassName="text-[18px]" />
                  <span className="mb-2 font-mono text-[11px] tracking-[0.06em] text-tan uppercase">{stage.meter.provider}</span>
                </div>
                <span aria-hidden="true" className="mt-3 flex gap-1">
                  {Array.from({ length: SEGMENTS }, (_, s) => (
                    <i
                      key={s}
                      data-lit={s < stage.meter.level}
                      style={{ "--i": i, "--s": s } as CSSProperties}
                      className="meter-seg h-2 flex-1 rounded-[2px]"
                    />
                  ))}
                </span>

                <h3 className="mt-7 text-[21px] leading-[normal] font-semibold">{stage.title}</h3>
                <p className="mt-2 text-[15.5px] leading-[1.55] text-tan">{stage.body}</p>
                {!last && <Connector />}
              </li>
            );
          })}
        </ol>

        {/* Round trip: the three layers side by side, to scale. */}
        <div className="mt-[14px] grid gap-6 rounded-[22px] bg-roast p-6 shadow-[inset_0_0_0_1px_var(--color-bark)] sm:p-7 lg:grid-cols-[240px_1fr] lg:items-center lg:gap-10">
          <div>
            <p className="font-mono text-label text-tan uppercase">{call.total.label}</p>
            <DotNumber as="p" value={String(total)} unit={call.unit} className="mt-3 text-[56px] text-signal" unitClassName="text-[20px]" />
          </div>
          <div className="min-w-0">
            <div aria-hidden="true" className="flex h-3 gap-1">
              {stages.map((stage, i) => (
                <span key={stage.layer} className="h-full" style={{ width: `${(stage.meter.ms / total) * 100}%` }}>
                  <i
                    className="fee-bar block h-full rounded-[3px] bg-signal"
                    style={{ width: "100%", "--i": i } as CSSProperties}
                  />
                </span>
              ))}
            </div>
            <div aria-hidden="true" className="mt-2.5 flex gap-1 font-mono text-[11px] tracking-[0.06em] text-tan uppercase">
              {stages.map((stage) => (
                <span key={stage.layer} className="truncate" style={{ width: `${(stage.meter.ms / total) * 100}%` }}>
                  {stage.layer} {stage.meter.ms}
                </span>
              ))}
            </div>
            <p className="mt-5 text-[15.5px] leading-[1.55] text-oat">{call.total.body}</p>
            <p className="mt-2 flex items-baseline gap-2.5 text-[15.5px] leading-[1.55] text-tan">
              <Led tone="signal" size={7} className="relative -top-px flex-none" />
              {call.fallback}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
