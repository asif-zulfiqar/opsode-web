"use client";

import { useEffect, useState } from "react";
import { home, type NumberStat } from "@/content/home";
import { cn } from "@/lib/cn";
import { useRevealOnce } from "@/lib/useRevealOnce";

const { numbers } = home;

const DURATION = 1400;

function Counter({ stat, t }: { stat: NumberStat; t: number }) {
  const final = stat.value.toFixed(stat.decimals ?? 0);
  return (
    <>
      <span className="sr-only">
        {stat.prefix}
        {final} {stat.suffix}
      </span>
      <span aria-hidden="true" className="whitespace-nowrap">
        {stat.prefix}
        {/* The final value holds the width, so nothing shifts while counting. */}
        <span className="relative inline-block tabular-nums">
          <span className="invisible">{final}</span>
          <span className="absolute inset-y-0 right-0">{(stat.value * t).toFixed(stat.decimals ?? 0)}</span>
        </span>
        {stat.suffix && <span className={cn("text-[0.46em] tracking-[-0.02em]", stat.suffix === "%" ? "ml-[0.08em]" : "ml-[0.28em]")}>
            {stat.suffix}
          </span>}
      </span>
    </>
  );
}

/** Full-bleed signal band: four figures that count up once, when in view. */
export function NumbersBand() {
  const { ref, phase } = useRevealOnce<HTMLDListElement>(0.4);
  const [t, setT] = useState(0);

  useEffect(() => {
    if (phase !== "played") return;
    let frame = 0;
    let start = 0;
    const tick = (now: number) => {
      start ||= now;
      const p = Math.min(1, (now - start) / DURATION);
      setT(1 - (1 - p) ** 4);
      if (p < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [phase]);

  return (
    <section aria-labelledby="numbers-title" className="bg-signal text-espresso">
      <h2 id="numbers-title" className="sr-only">
        {numbers.title}
      </h2>
      <dl
        ref={ref}
        className="flex flex-col px-5 py-12 md:grid md:grid-cols-2 md:gap-y-14 md:px-[4vw] md:py-20 xl:flex xl:flex-row xl:items-end xl:justify-between xl:py-[104px]"
      >
        {numbers.stats.map((stat) => (
          <div
            key={stat.label}
            className="flex items-baseline justify-between gap-4 border-espresso/25 py-4 not-first:border-t md:flex-col-reverse md:justify-start md:gap-3 md:border-0! md:py-0"
          >
            <dt className="text-[17px] leading-[1.3] font-medium md:text-[21px]">{stat.label}</dt>
            <dd className="-order-1 font-display text-[68px] leading-[0.9] font-medium tracking-[-0.055em] md:order-none md:text-[clamp(96px,8.4vw,150px)]">
              <Counter stat={stat} t={phase === "static" ? 1 : t} />
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
