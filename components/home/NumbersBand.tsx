"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { home, type NumberStat } from "@/content/home";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { cn } from "@/lib/cn";
import { useCountUp } from "@/lib/useCountUp";

const { numbers } = home;

/** Where the stats hang on the line, 0 to 1. Wide: along the width. Phones: the middle of each row. */
const MARKS = { wide: [0.153, 0.389, 0.625, 0.854], tall: [0.125, 0.375, 0.625, 0.875] };
type Layout = keyof typeof MARKS;

const PULSE_MS = 2800;
/** Length of the highlight as a share of the line. */
const PULSE_LENGTH = 0.062;
/** Phase shift per second once running. */
const DRIFT = 0.55;

/**
 * Height of the wave at u (0 to 1), about -70 to 70. It is pinned to zero at
 * every marker, so the stats stay on the line however far the phase drifts.
 */
function wave(u: number, phase: number, marks: number[]) {
  const pinned = marks.reduce((all, mark) => all * (1 - Math.exp(-(((u - mark) / 0.032) ** 2))), 1);
  const swell = 0.3 + 0.7 * Math.sin(Math.PI * u) ** 1.5;
  return (
    pinned *
    swell *
    (40 * Math.sin(u * 27 - phase) + 20 * Math.sin(u * 58 + 1.1 - phase * 1.7) + 9 * Math.sin(u * 113 + 0.4 - phase * 2.3))
  );
}

/** The line between two points of its length, in the viewBox of its layout. */
function linePath(layout: Layout, phase: number, from = 0, to = 1) {
  const steps = Math.max(2, Math.round((to - from) * 260));
  let d = "";
  for (let i = 0; i <= steps; i++) {
    const u = from + ((to - from) * i) / steps;
    const h = wave(u, phase, MARKS[layout]);
    const [x, y] = layout === "wide" ? [u * 1440, 360 + h] : [32 + h * 0.34, u * 1000];
    d += `${i ? "L" : "M"}${x.toFixed(1)} ${y.toFixed(1)}`;
  }
  return d;
}

function Line({ layout, className }: { layout: Layout; className: string }) {
  return (
    <svg
      aria-hidden="true"
      data-line={layout}
      viewBox={layout === "wide" ? "0 0 1440 620" : "0 0 64 1000"}
      preserveAspectRatio="none"
      fill="none"
      strokeWidth="3"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={cn("pointer-events-none absolute", className)}
    >
      <path d={linePath(layout, 0)} vectorEffect="non-scaling-stroke" className="stroke-espresso" />
      <path vectorEffect="non-scaling-stroke" className="stroke-cream" />
    </svg>
  );
}

function Counter({ stat, run, still }: { stat: NumberStat; run: boolean; still: boolean }) {
  const t = useCountUp(run && !still, 1100);
  const final = stat.value.toFixed(stat.decimals ?? 0);
  return (
    <>
      <span className="sr-only">
        {stat.prefix}
        {final}
        {stat.tail} {stat.suffix}
      </span>
      <span aria-hidden="true" className="whitespace-nowrap">
        {stat.prefix}
        {/* The final value holds the width, so nothing shifts while counting. */}
        <span className="relative inline-block">
          <span className="invisible">{final}</span>
          <span className="absolute inset-y-0 right-0">{still ? final : (stat.value * t).toFixed(stat.decimals ?? 0)}</span>
        </span>
        {stat.tail}
        {stat.suffix && <span className="ml-[0.12em] text-[0.42em] tracking-[-0.02em]">{stat.suffix}</span>}
      </span>
    </>
  );
}

/**
 * Signal line: one waveform across the orange band with the four stats hanging
 * on it. A cream pulse runs along it once, each stat counts up as it passes,
 * then the wave keeps drifting. Phones turn the line to run down the left.
 */
export function NumbersBand() {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  /** Stats the pulse has reached. null: final state (server HTML, no JS). */
  const [reached, setReached] = useState<number | null>(null);

  useEffect(() => {
    const section = ref.current;
    if (!section || reduced) return;
    const lines = Array.from(section.querySelectorAll<SVGSVGElement>("[data-line]"), (svg) => ({
      svg,
      layout: svg.dataset.line as Layout,
      base: svg.children[0],
      pulse: svg.children[1],
    }));
    let frame = 0;
    let last = 0;
    let phase = 0;
    let pulse = -1; // -1: waiting to enter

    const draw = (now: number) => {
      const dt = last ? Math.min(100, now - last) : 0;
      last = now;
      phase += (dt / 1000) * DRIFT;
      if (pulse >= 0 && pulse <= 1 + PULSE_LENGTH) {
        pulse += (dt / PULSE_MS) * (1 + PULSE_LENGTH);
      }
      for (const { svg, layout, base, pulse: highlight } of lines) {
        if (svg.getClientRects().length === 0) continue; // the other layout
        base.setAttribute("d", linePath(layout, phase));
        const from = Math.max(0, pulse - PULSE_LENGTH);
        const to = Math.min(1, pulse);
        if (pulse > 0 && from < to) highlight.setAttribute("d", linePath(layout, phase, from, to));
        else highlight.removeAttribute("d");
        if (pulse >= 0) setReached(MARKS[layout].filter((mark) => pulse >= mark).length);
      }
      frame = requestAnimationFrame(draw);
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (pulse < 0) {
          if (entry.intersectionRatio >= 0.35) pulse = 0;
          else setReached(0);
        }
        if (entry.isIntersecting && !frame) {
          last = 0;
          frame = requestAnimationFrame(draw);
        } else if (!entry.isIntersecting) {
          cancelAnimationFrame(frame);
          frame = 0;
        }
      },
      { threshold: [0, 0.35] },
    );
    observer.observe(section);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      for (const { pulse: highlight } of lines) highlight.removeAttribute("d");
    };
  }, [reduced]);

  const still = reduced || reached === null;

  return (
    <section ref={ref} aria-labelledby="numbers-title" className="relative overflow-hidden bg-signal text-espresso">
      <h2 id="numbers-title" className="sr-only">
        {numbers.title}
      </h2>
      <Line layout="wide" className="inset-0 h-full w-full max-lg:hidden" />
      <Line layout="tall" className="inset-y-0 left-3 h-full w-16 lg:hidden" />
      <dl className="relative grid h-[760px] grid-rows-4 lg:block lg:h-[620px]">
        {numbers.stats.map((stat, i) => (
          <div
            key={stat.label}
            style={{ "--x": `${MARKS.wide[i] * 100}%` } as CSSProperties}
            className={cn(
              "signal-stat flex flex-col-reverse justify-center",
              i % 2 ? "signal-below" : "signal-above",
            )}
          >
            <dt className="mt-1.5 text-[17px] leading-[1.3] font-medium lg:text-[18px]">{stat.label}</dt>
            <dd className="font-display text-[72px] leading-none font-bold tracking-[-0.045em] tabular-nums lg:text-[clamp(72px,6.2vw,116px)]">
              <Counter stat={stat} run={(reached ?? 0) > i} still={still} />
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
