"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import SignalRings from "@/components/brand/SignalRings";
import { MicIcon } from "@/components/home/MicIcon";
import { flicker, litSegments, SEGMENTS, TALKING } from "@/components/home/LiveConsole";
import { CornerScrews } from "@/components/ui/Screw";
import { Led } from "@/components/ui/Led";
import { demo } from "@/content/demo";
import { home } from "@/content/home";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { useSimulatedVoice } from "@/hooks/useSimulatedVoice";
import { cn } from "@/lib/cn";

const { header, console: content } = demo;
const { pickerLabel, metersLabel, unit, meters, status } = home.console;

/**
 * The /demo page as one instrument: the live ring fills the screen behind the
 * heading, the mic and the agent keys, and the layer meters run along its foot.
 */
export function DemoConsole() {
  const [selected, setSelected] = useState(content.agents[0].id);
  const rootRef = useRef<HTMLElement>(null);
  const [inView, setInView] = useState(true);
  const reduced = useReducedMotion();
  const level = useSimulatedVoice(inView);
  const talking = level > TALKING && !reduced;
  const current = content.agents.find((agent) => agent.id === selected) ?? content.agents[0];

  useEffect(() => {
    const node = rootRef.current;
    if (!node) return;
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting));
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={rootRef} aria-labelledby="page-title" className="bg-espresso px-2.5 pt-[84px] pb-2.5 text-cream lg:px-5 lg:pt-[104px] lg:pb-5">
      <div className="demo-console relative isolate mx-auto flex max-w-[1880px] flex-col overflow-hidden rounded-panel bg-[#17110e] shadow-[inset_0_0_0_1px_var(--color-bark)]">
        <CornerScrews />

        <div className="relative flex-1 max-lg:contents">
          <div className="px-6 pt-10 lg:absolute lg:top-10 lg:left-11 lg:z-[1] lg:p-0">
            <h1 id="page-title" className="font-display text-[52px] leading-[0.92] font-medium tracking-[-0.045em] lg:text-[clamp(56px,6.1vw,104px)]">
              <span className="block">{header.title.lead}</span> <span className="block text-signal">{header.title.accent}</span>
            </h1>
            <p className="mt-5 max-w-[330px] text-[17px] leading-[1.55] text-oat lg:max-w-[290px]">{header.subline}</p>
          </div>

          {/* Ring and mic: the centre of the console */}
          <div className="relative -z-10 max-lg:h-[420px] lg:absolute lg:inset-0">
            <div className="ring-fade pointer-events-none absolute top-1/2 left-1/2 aspect-square w-[860px] -translate-x-1/2 -translate-y-1/2 lg:w-[max(1000px,78vw)]">
              <SignalRings level={level} rings={48} inner={0.15} />
            </div>
            {/* Keeps the words and keys at the sides clear of the waves */}
            <div className="absolute inset-0 bg-[linear-gradient(90deg,#17110e_4%,rgb(23_17_14/0.72)_24%,transparent_38%,transparent_66%,rgb(23_17_14/0.6)_80%)] max-lg:hidden" />
          </div>
          <Link
            href={content.talkHref}
            className="group absolute top-1/2 left-1/2 z-[1] flex -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-4 rounded-[20px] p-2 text-center text-[17px] leading-none font-medium max-lg:relative max-lg:top-auto max-lg:left-auto max-lg:-mt-[272px] max-lg:mb-[148px] max-lg:translate-none max-lg:self-center"
          >
            <span className="grid size-[88px] place-items-center rounded-full bg-signal text-espresso shadow-[0_0_56px_rgb(255_90_31/0.6),inset_0_-5px_0_rgb(0_0_0/0.2),inset_0_1px_0_rgb(255_255_255/0.35)] transition-[transform,box-shadow] duration-150 ease-out-soft group-hover:-translate-y-px group-hover:shadow-[0_0_76px_rgb(255_90_31/0.85),inset_0_-5px_0_rgb(0_0_0/0.2),inset_0_1px_0_rgb(255_255_255/0.35)] group-active:translate-y-0.5 group-active:shadow-[0_0_40px_rgb(255_90_31/0.55),inset_0_-1px_0_rgb(0_0_0/0.2)] lg:size-[112px]">
              <MicIcon size={34} strokeWidth={2.2} />
            </span>
            {current.talkLabel}
          </Link>

          <div className="px-3.5 lg:absolute lg:right-9 lg:bottom-6 lg:w-[330px] lg:p-0">
            <div role="group" aria-label={pickerLabel} className="grid grid-cols-2 gap-2 lg:grid-cols-1">
              {content.agents.map((agent) => {
                const active = agent.id === selected;
                return (
                  <button
                    key={agent.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setSelected(agent.id)}
                    className={cn(
                      "flex min-w-0 cursor-pointer items-center gap-3 rounded-[14px] px-4 py-3.5 text-left transition-[box-shadow,background-color,transform] duration-150",
                      active
                        ? "translate-y-px bg-espresso shadow-[inset_0_0_0_1.5px_var(--color-signal)]"
                        : "bg-roast shadow-[inset_0_1px_0_rgb(255_255_255/0.07),inset_0_-3px_0_rgb(0_0_0/0.35)] hover:bg-bark",
                    )}
                  >
                    <Led tone={active ? "signal" : "off"} size={9} />
                    <span className="min-w-0">
                      <span className="block text-[17px] leading-tight font-semibold">{agent.name}</span>
                      <span className="mt-0.5 block truncate text-[14px] leading-[1.35] text-tan">{agent.task}</span>
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <p aria-live="polite" className="px-6 pt-6 pb-1 lg:absolute lg:bottom-6 lg:left-11 lg:z-[1] lg:max-w-[330px] lg:p-0">
            <span className="block text-[15px] text-tan">{content.tryLabel}</span>
            <span key={current.id} className="mt-1.5 block animate-fade-up font-display text-[24px] leading-[1.2] font-medium tracking-[-0.02em] motion-reduce:animate-none lg:text-[28px]">
              {current.prompt}
            </span>
          </p>
        </div>

        <div className="m-3.5 mt-5 rounded-[18px] bg-roast px-4 py-4 lg:m-5 lg:mt-0 lg:grid lg:grid-cols-[auto_1fr] lg:items-center lg:gap-10 lg:px-7 lg:py-5">
          <p className="flex items-center gap-2.5 text-[15px] text-oat max-lg:mb-4">
            <Led tone="live" pulse />
            {status}
          </p>
          <p className="sr-only">{metersLabel}</p>
          <ul className="grid grid-cols-3 gap-4 lg:gap-9">
            {meters.map((meter, m) => {
              const lit = litSegments(level, m);
              return (
                <li key={meter.layer} className="min-w-0 lg:grid lg:grid-cols-[1fr_auto] lg:items-center lg:gap-x-5">
                  <p className="truncate text-[14px] leading-[1.35] lg:text-[16px]">
                    {meter.provider} <span className="text-tan max-lg:block">{meter.layer}</span>
                  </p>
                  <span aria-hidden="true" className="mt-2 flex gap-0.5 lg:col-start-1 lg:gap-1">
                    {Array.from({ length: SEGMENTS }, (_, i) => (
                      <i key={i} className={cn("h-2 flex-1 rounded-[2px] transition-colors duration-150 lg:h-2.5", i < lit ? "bg-signal" : "bg-socket")} />
                    ))}
                  </span>
                  <p className="mt-1.5 font-dot text-[24px] leading-none font-extrabold tracking-[-0.02em] tabular-nums lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:mt-0 lg:text-[46px]">
                    <span aria-hidden="true">{meter.ms + (talking ? flicker(level, m) : 0)}</span>
                    <span className="sr-only">{meter.ms}</span>
                    <span className="text-[0.5em]"> {unit}</span>
                  </p>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
