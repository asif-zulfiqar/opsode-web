"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import SignalRings from "@/components/brand/SignalRings";
import { home, type ConsoleAgent } from "@/content/home";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { useSimulatedVoice } from "@/hooks/useSimulatedVoice";
import { cn } from "@/lib/cn";
import { Led } from "@/components/ui/Led";
import { Panel } from "@/components/ui/Panel";
import { MicIcon } from "./MicIcon";

const { console: content } = home;
const SEGMENTS = 6;
/** Added to the voice level per meter, so the three bars do not move in lockstep. */
const METER_OFFSET = [0.07, 0, -0.07];
const FLICKER_MS = 15;
const TALKING = 0.3;

const litSegments = (level: number, meter: number) =>
  Math.min(SEGMENTS, Math.max(0, Math.round((level + METER_OFFSET[meter % METER_OFFSET.length]) * SEGMENTS)));

/** Within ±15 ms, and different per meter. Changes when the level moves a step, not on every tick. */
const flicker = (level: number, meter: number) =>
  Math.round(FLICKER_MS * Math.sin(Math.round(level * 20) * 2.3 + meter * 1.7));

export type LiveConsoleProps = {
  className?: string;
  /** md: the homepage hero console. lg: the /demo console, with a wider screen and a picker that shows what to try saying. */
  size?: "md" | "lg";
  /** Sample agents. Default: the homepage agents. */
  agents?: ConsoleAgent[];
  /** Where the mic links. Default: content.talk.href. */
  talkHref?: string;
  /** Label above each agent's prompt line on the large console. */
  tryLabel?: string;
};

export function LiveConsole({
  className,
  size = "md",
  agents = content.agents,
  talkHref = content.talk.href,
  tryLabel,
}: LiveConsoleProps) {
  const [selected, setSelected] = useState(agents[0].id);
  const screenRef = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(true);
  const reduced = useReducedMotion();
  const level = useSimulatedVoice(inView);
  const talking = level > TALKING && !reduced;
  const large = size === "lg";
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
      className={cn(large ? "px-3.5 pt-4 pb-4 sm:p-[26px]" : "px-3.5 pt-4 pb-[22px] sm:p-[22px]", className)}
    >
      {/* Header */}
      <div className="flex items-center px-2 pt-1.5 pb-3 text-[14px] leading-[1.35] text-tan sm:px-3 sm:pb-3.5">
        <span>{content.title}</span>
        <span className="ml-auto flex items-center gap-2">
          <Led tone="live" pulse />
          {content.status}
        </span>
      </div>

      <div className={cn(large && "grid gap-3 lg:grid-cols-[minmax(0,1fr)_340px]")}>
      {/* Screen */}
      <div
        ref={screenRef}
        className={cn(
          "relative isolate overflow-hidden rounded-[20px] bg-espresso",
          large ? "h-[300px] sm:h-[420px] lg:h-auto lg:min-h-[440px]" : "h-[280px] sm:h-[330px]",
        )}
      >
        {/* Larger than the screen, so the outer rings bleed off its edges */}
        <div
          className={cn(
            "pointer-events-none absolute top-1/2 left-1/2 -z-10 aspect-square -translate-x-1/2 -translate-y-1/2",
            large ? "w-[560px] sm:w-[760px] lg:w-[820px]" : "w-[540px] sm:w-[620px]",
          )}
        >
          <SignalRings level={level} />
        </div>
        <Link
          href={talkHref}
          className="group absolute top-1/2 left-1/2 flex -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-3 rounded-[20px] px-3 pt-2 pb-1.5 text-center text-[15px] font-medium leading-none text-cream"
        >
          <span className="grid size-[70px] place-items-center rounded-full bg-signal text-espresso shadow-[0_0_40px_rgb(255_90_31/0.6),inset_0_-4px_0_rgb(0_0_0/0.2),inset_0_1px_0_rgb(255_255_255/0.35)] transition-[transform,box-shadow] duration-150 ease-out-soft group-hover:-translate-y-px group-hover:shadow-[0_0_56px_rgb(255_90_31/0.8),inset_0_-4px_0_rgb(0_0_0/0.2),inset_0_1px_0_rgb(255_255_255/0.35)] group-active:translate-y-px group-active:shadow-[0_0_32px_rgb(255_90_31/0.55),inset_0_-1px_0_rgb(0_0_0/0.2),inset_0_1px_0_rgb(255_255_255/0.3)] sm:size-[78px]">
            <MicIcon size={26} strokeWidth={2.4} />
          </span>
          {current.talkLabel ?? content.talk.label}
        </Link>
      </div>

      {large ? (
        <LargePicker agents={agents} selected={selected} onSelect={setSelected} tryLabel={tryLabel} />
      ) : (

      /* Agent picker */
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
      )}
      </div>

      {/* Meter strip */}
      <div className={cn("rounded-[14px] bg-roast px-3.5 py-3.5 sm:px-4", large ? "mt-3 sm:px-5 sm:py-4" : "mt-2")}>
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
                <p
                  className={cn(
                    "mt-1 font-dot leading-[1.2] font-extrabold tracking-[-0.02em] text-cream tabular-nums",
                    large ? "text-[22px] sm:text-[30px]" : "text-[22px]",
                  )}
                >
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

/** The /demo picker: one card per agent, with what to try saying. */
function LargePicker({
  agents,
  selected,
  onSelect,
  tryLabel,
}: {
  agents: ConsoleAgent[];
  selected: string;
  onSelect: (id: string) => void;
  tryLabel?: string;
}) {
  return (
    <div role="group" aria-label={content.pickerLabel} className="grid gap-2 sm:grid-cols-2 lg:grid-cols-1 lg:content-start">
      {agents.map((agent) => {
        const active = agent.id === selected;
        return (
          <button
            key={agent.id}
            type="button"
            aria-pressed={active}
            onClick={() => onSelect(agent.id)}
            className={cn(
              "flex min-w-0 cursor-pointer flex-col rounded-[14px] bg-roast px-4 py-3.5 text-left transition-[box-shadow,background-color] duration-150",
              active
                ? "shadow-[inset_0_0_0_1.5px_var(--color-signal)]"
                : "hover:bg-[#31261f] hover:shadow-[inset_0_0_0_1px_var(--color-bark)]",
            )}
          >
            <span className="flex items-center gap-2">
              <Led tone={active ? "signal" : "off"} size={8} />
              <span className={cn("text-[16px] leading-tight font-medium", active ? "text-cream" : "text-oat")}>
                {agent.name}
              </span>
              <span className={cn("ml-auto text-[13px] leading-[1.3]", active ? "text-tan" : "text-[#9e8f81]")}>
                {agent.task}
              </span>
            </span>
            {agent.prompt && (
              <span className="mt-2.5 block text-[14.5px] leading-[1.45] text-tan">
                {tryLabel && <span>{tryLabel} </span>}
                <span className={active ? "text-cream" : "text-oat"}>{agent.prompt}</span>
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}
