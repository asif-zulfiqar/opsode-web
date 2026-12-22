"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { home } from "@/content/home";
import { cn } from "@/lib/cn";
import { Led } from "@/components/ui/Led";
import { Panel } from "@/components/ui/Panel";
import { MicIcon } from "./MicIcon";

const { console: content } = home;
const SEGMENTS = 6;
const COUNT_DELAY = 250;
const COUNT_DURATION = 1100;

const easeOutCubic = (t: number) => 1 - (1 - t) ** 3;

/**
 * 0 → 1 once after mount, for the meter count-up. Jumps straight to 1
 * under prefers-reduced-motion.
 */
function useLoadProgress() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let frame = 0;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      frame = requestAnimationFrame(() => setProgress(1));
      return () => cancelAnimationFrame(frame);
    }
    let start: number | null = null;
    const tick = (now: number) => {
      start ??= now + COUNT_DELAY;
      const t = Math.min(Math.max((now - start) / COUNT_DURATION, 0), 1);
      setProgress(easeOutCubic(t));
      if (t < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, []);

  return progress;
}

export function LiveConsole({ className }: { className?: string }) {
  const [selected, setSelected] = useState(content.agents[0].id);
  const progress = useLoadProgress();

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
      <div className="flex items-center px-2 pt-1.5 pb-3 font-mono text-[12px] leading-[1.35] uppercase text-tan sm:px-3 sm:pb-3.5">
        <span className="tracking-[0.08em]">{content.title}</span>
        <span className="ml-auto flex items-center gap-2 tracking-[0.06em]">
          <Led tone="live" pulse />
          {content.status}
        </span>
      </div>

      {/* Screen */}
      <div className="relative isolate h-[280px] overflow-hidden rounded-[20px] bg-espresso sm:h-[330px]">
        <div className="absolute inset-0 -z-10 animate-breathe motion-reduce:animate-none">
          <Image
            src="/images/brand/signal-rings-dark.webp"
            alt=""
            width={2400}
            height={2400}
            preload
            loading="eager"
            fetchPriority="high"
            sizes="620px"
            className="absolute top-1/2 left-1/2 w-[540px] max-w-none -translate-x-1/2 -translate-y-1/2 sm:w-[620px]"
          />
        </div>
        <Link
          href={content.talk.href}
          className="group absolute top-1/2 left-1/2 flex -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-3 rounded-[20px] px-3 pt-2 pb-1.5 text-center text-[15px] font-medium leading-none text-cream"
        >
          <span className="grid size-[70px] place-items-center rounded-full bg-signal text-espresso shadow-[0_0_40px_rgb(255_90_31/0.6),inset_0_-4px_0_rgb(0_0_0/0.2),inset_0_1px_0_rgb(255_255_255/0.35)] transition-[transform,box-shadow] duration-150 ease-out-soft group-hover:-translate-y-px group-hover:shadow-[0_0_56px_rgb(255_90_31/0.8),inset_0_-4px_0_rgb(0_0_0/0.2),inset_0_1px_0_rgb(255_255_255/0.35)] group-active:translate-y-px group-active:shadow-[0_0_32px_rgb(255_90_31/0.55),inset_0_-1px_0_rgb(0_0_0/0.2),inset_0_1px_0_rgb(255_255_255/0.3)] sm:size-[78px]">
            <MicIcon size={26} strokeWidth={2.4} />
          </span>
          {content.talk.label}
        </Link>
      </div>

      {/* Agent picker */}
      <div role="group" aria-label={content.pickerLabel} className="mt-3 grid grid-cols-3 gap-2">
        {content.agents.map((agent) => {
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
                  "mt-1.5 block font-mono text-[10px] leading-[1.3] sm:truncate sm:text-[11px]",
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
          {content.meters.map((meter) => {
            const lit = Math.ceil(meter.level * progress);
            const ms = Math.round(meter.ms * progress);
            return (
              <li key={meter.layer} className="min-w-0">
                <p className="font-mono text-[10.5px] leading-[1.35] uppercase text-tan">
                  <span>{meter.layer}</span>
                  <span aria-hidden="true" className="hidden sm:inline">
                    {" · "}
                  </span>
                  <span className="sr-only sm:hidden">: </span>
                  <span className="block truncate sm:inline">{meter.provider}</span>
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
