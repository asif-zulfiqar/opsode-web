"use client";

import type { CSSProperties } from "react";
import { home, type ReliabilityGauge } from "@/content/home";
import { useRevealOnce } from "@/lib/useRevealOnce";
import { Panel } from "@/components/ui/Panel";

/* Dial geometry from docs/design-refs/opsode-home-mockup.html: a 252° sweep
   from 144° (lower left) to 396° (lower right), clockwise. */
const CX = 80;
const CY = 80;
const R = 54;
const START_DEG = 144;
const SWEEP_DEG = 252;
const TICKS = 20;

const round = (n: number) => Math.round(n * 100) / 100;
const point = (deg: number, radius: number) => {
  const a = (deg * Math.PI) / 180;
  return [round(CX + radius * Math.cos(a)), round(CY + radius * Math.sin(a))] as const;
};

const [x0, y0] = point(START_DEG, R);
const [x1, y1] = point(START_DEG + SWEEP_DEG, R);
const ARC = `M${x0},${y0} A${R},${R} 0 1 1 ${x1},${y1}`;

const ticks = Array.from({ length: TICKS + 1 }, (_, i) => {
  const deg = START_DEG + (SWEEP_DEG * i) / TICKS;
  const [ax, ay] = point(deg, R + 10);
  const [bx, by] = point(deg, R + (i % 5 ? 14 : 18));
  return { key: i, ax, ay, bx, by };
});

/** Dial with ticks, a signal arc and a needle. Decorative: the value is text. */
function Gauge({ level, index }: { level: number; index: number }) {
  const style = {
    "--i": index,
    "--p": level,
    "--deg0": `${START_DEG}deg`,
    "--deg": `${round(START_DEG + SWEEP_DEG * level)}deg`,
  } as CSSProperties;

  return (
    <svg
      aria-hidden="true"
      focusable="false"
      width="140"
      height="120"
      viewBox="0 0 160 140"
      className="flex-none"
      style={style}
    >
      {ticks.map((t) => (
        <line key={t.key} x1={t.ax} y1={t.ay} x2={t.bx} y2={t.by} stroke="var(--color-umber)" strokeWidth="1.5" />
      ))}
      <path d={ARC} fill="none" stroke="var(--color-bark)" strokeWidth="8" strokeLinecap="round" />
      <path
        d={ARC}
        pathLength={1}
        fill="none"
        stroke="var(--color-signal)"
        strokeWidth="8"
        strokeLinecap="round"
        className="gauge-arc"
      />
      <g className="gauge-needle">
        <line x1={CX} y1={CY} x2={CX + R - 16} y2={CY} stroke="var(--color-cream)" strokeWidth="3" strokeLinecap="round" />
      </g>
      <circle cx={CX} cy={CY} r="6" fill="var(--color-cream)" />
    </svg>
  );
}

/** 2×2 instrument tiles. The gauges sweep from zero once in view. Defaults to the homepage gauges. */
export function ReliabilityGauges({ gauges = home.reliability.gauges }: { gauges?: ReliabilityGauge[] }) {
  const { ref, phase } = useRevealOnce<HTMLUListElement>(0.3);

  return (
    <ul ref={ref} data-reveal={phase} className="grid gap-[14px] sm:grid-cols-2">
      {gauges.map((g, i) => (
        <Panel
          key={g.title}
          as="li"
          screws={["tr"]}
          screwInset={12}
          screwSize={8}
          className="flex flex-col rounded-[22px]! p-[26px] sm:min-h-[250px]"
        >
          <div className="flex items-start justify-between gap-3">
            <div>
              <h3 className="text-[19px] leading-[normal] font-semibold">{g.title}</h3>
              <p className="mt-2.5">
                <span className="block font-display text-[40px] leading-[1.2] font-medium tracking-[-0.035em] text-signal">
                  {g.value}
                </span>
                <span className="block font-mono text-[11px] leading-[1.4] tracking-[0.06em] text-dust uppercase">
                  {g.unit}
                </span>
              </p>
            </div>
            <Gauge level={g.level} index={i} />
          </div>
          <p className="mt-3.5 text-[14.5px] leading-[1.55] text-tan">{g.body}</p>
        </Panel>
      ))}
    </ul>
  );
}
