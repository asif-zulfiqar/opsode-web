"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import SignalRings from "@/components/brand/SignalRings";
import { home } from "@/content/home";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { useSimulatedVoice } from "@/hooks/useSimulatedVoice";
import { cn } from "@/lib/cn";
import { Led } from "@/components/ui/Led";
import { Panel } from "@/components/ui/Panel";
import { MicIcon } from "./MicIcon";

const { console: content } = home;
export const SEGMENTS = 6;
/** Added to the voice level per meter, so the three bars do not move in lockstep. */
const METER_OFFSET = [0.07, 0, -0.07];
const FLICKER_MS = 15;
export const TALKING = 0.3;

export const litSegments = (level: number, meter: number) =>
  Math.min(SEGMENTS, Math.max(0, Math.round((level + METER_OFFSET[meter % METER_OFFSET.length]) * SEGMENTS)));

/** Within ±15 ms, and different per meter. Changes when the level moves a step, not on every tick. */
export const flicker = (level: number, meter: number) =>
  Math.round(FLICKER_MS * Math.sin(Math.round(level * 20) * 2.3 + meter * 1.7));

/** The homepage hero console. /demo has its own, larger one (components/demo/DemoConsole). */
export function LiveConsole({ className }: { className?: string }) {
  const { agents } = content;
  const [selected, setSelected] = useState(agents[0].id);
  const screenRef = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(true);
  const reduced = useReducedMotion();
  const level = useSimulatedVoice(inView);
  const talking = level > TALKING && !reduced;
  const current = agents.find((agent) => agent.id === selected) ?? agents[0];

  // Stop the voice once the whole console, meters included, has scrolled away.
  useEffect(() => {
    const node = screenRef.current;
    if (!node) return;
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { rootMargin: "400px" });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <Panel
      role="group"
      aria-label={content.label}
      screws
      screwInset={14}
      screwSize={10}
      className={cn("px-3.5 pt-4 pb-[22px] sm:p-[22px]", className)}
    >
      {/* Header */}
      <div className="flex items-center px-2 pt-1.5 pb-3 text-[14px] leading-[1.35] text-tan sm:px-3 sm:pb-3.5">
        <span>{content.title}</span>
        <span className="ml-auto flex items-center gap-2">
          <Led tone="live" pulse />
          {content.status}
        </span>
      </div>

      {/* Screen */}
      <div
        ref={screenRef}
        className="relative isolate h-[280px] overflow-hidden rounded-[20px] bg-espresso sm:h-[330px]"
      >
        {/* Larger than the screen, so the outer rings bleed off its edges */}
        <div className="pointer-events-none absolute top-1/2 left-1/2 -z-10 aspect-square w-[540px] -translate-x-1/2 -translate-y-1/2 sm:w-[620px]">
          <SignalRings level={level} />
        </div>
        <Link
          href={content.talk.href}
          className="group absolute top-1/2 left-1/2 flex -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-3 rounded-[20px] px-3 pt-2 pb-1.5 text-center text-[15px] font-medium leading-none text-cream"
        >
          <span className="grid size-[70px] place-items-center rounded-full bg-signal text-espresso shadow-[0_0_40px_rgb(255_90_31/0.6),inset_0_-4px_0_rgb(0_0_0/0.2),inset_0_1px_0_rgb(255_255_255/0.35)] transition-[transform,box-shadow] duration-150 ease-out-soft group-hover:-translate-y-px group-hover:shadow-[0_0_56px_rgb(255_90_31/0.8),inset_0_-4px_0_rgb(0_0_0/0.2),inset_0_1px_0_rgb(255_255_255/0.35)] group-active:translate-y-px group-active:shadow-[0_0_32px_rgb(255_90_31/0.55),inset_0_-1px_0_rgb(0_0_0/0.2),inset_0_1px_0_rgb(255_255_255/0.3)] sm:size-[78px]">
            <MicIcon size={26} strokeWidth={2.4} />
          </span>
          {current.talkLabel ?? content.talk.label}
        </Link>
      </div>

      {/* Agent picker */}
      <div role="group" aria-label={content.pickerLabel} className="mt-3 grid grid-cols-3 gap-2">
        {agents.map((agent) => {
          const active = agent.id === selected;
          return (
            <button
              key={agent.id}
              type="button"
              aria-pressed={active}
              onClick={() => setSelected(agent.id)}
              className={cn(
                "flex min-w-0 cursor-pointer flex-col justify-start rounded-[12px] bg-roast px-2 py-2.5 text-left sm:py-3 transition-[box-shadow,background-color] duration-150 sm:px-3.5",
                active
                  ? "shadow-[inset_0_0_0_1.5px_var(--color-signal)]"
                  : "hover:bg-[#31261f] hover:shadow-[inset_0_0_0_1px_var(--color-bark)]",
              )}
            >
              <span
                className={cn(
                  "flex items-center gap-1.5 text-[13px] leading-tight sm:gap-2 sm:text-[14px]",
                  active ? "text-cream" : "text-oat",
                )}
              >
                <Led tone={active ? "signal" : "off"} size={7} className="sm:size-2" />
                <span className="truncate">{agent.name}</span>
              </span>
              <span
                className={cn(
                  "mt-1.5 block text-[11.5px] leading-[1.3] sm:truncate sm:text-[13px]",
                  // Unselected: dust lifted to #9E8F81 for 4.5:1 on the roast card.
                  active ? "text-tan" : "text-[#9e8f81]",
                )}
              >
                {agent.task}
              </span>
            </button>
          );
        })}
      </div>

      {/* Meter strip */}
      <div className="mt-2 rounded-[14px] bg-roast px-3.5 py-3.5 sm:px-4">
        <p className="sr-only">{content.metersLabel}</p>
        <ul className="grid grid-cols-3 gap-3 sm:gap-4">
          {content.meters.map((meter, m) => {
            const lit = litSegments(level, m);
            const ms = meter.ms + (talking ? flicker(level, m) : 0);
            return (
              <li key={meter.layer} className="min-w-0">
                <p className="flex flex-col text-[13px] leading-[1.35] sm:flex-row sm:justify-between sm:gap-2">
                  <span className="truncate text-cream">{meter.provider}</span>{" "}
                  <span className="text-tan">{meter.layer}</span>
                </p>
                <span aria-hidden="true" className="mt-2 flex gap-0.5">
                  {Array.from({ length: SEGMENTS }, (_, i) => (
                    <i
                      key={i}
                      className={cn(
                        "h-1.5 flex-1 rounded-[2px] transition-colors duration-150",
                        i < lit ? "bg-signal" : "bg-socket",
                      )}
                    />
                  ))}
                </span>
                <p className="mt-1 font-dot text-[22px] leading-[1.2] font-extrabold tracking-[-0.02em] text-cream tabular-nums">
                  <span aria-hidden="true">{ms}</span>
                  <span className="sr-only">{meter.ms}</span>
                  <span className="text-[12px]"> {content.unit}</span>
                </p>
              </li>
            );
          })}
        </ul>
      </div>
    </Panel>
  );
}
