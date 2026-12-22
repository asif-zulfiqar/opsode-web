"use client";

import { useId, useState, type CSSProperties } from "react";
import { home } from "@/content/home";
import { cn } from "@/lib/cn";

const { calculator } = home.pricing;

const minutesFormat = new Intl.NumberFormat("en-US");
const moneyFormat = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
});

/* Bars share one fixed dollar axis, from $0 to the highest fee at the top of
   the slider, so they grow and shrink with the minutes. */
const AXIS_MAX = calculator.max * Math.max(...calculator.rates.map((r) => r.perMinute));

/** Bone card: minutes slider and the monthly platform fee on three bars. */
export function FeeCalculator({ className, style }: { className?: string; style?: CSSProperties }) {
  const id = useId();
  const [minutes, setMinutes] = useState(calculator.initial);
  const progress = (minutes - calculator.min) / (calculator.max - calculator.min);

  return (
    <div
      className={cn("flex flex-col gap-[18px] rounded-card bg-bone p-6 text-espresso sm:p-8", className)}
      style={style}
    >
      <h3 className="font-mono text-label tracking-[0.08em] text-cocoa uppercase">{calculator.title}</h3>

      <div>
        <div className="flex items-baseline justify-between gap-4">
          <label htmlFor={id} className="text-[15px] leading-[normal]">
            {calculator.sliderLabel}
          </label>
          <span
            aria-hidden="true"
            className="font-dot text-[34px] leading-[1.2] font-extrabold tracking-[-0.02em] tabular-nums sm:text-[40px]"
          >
            {minutesFormat.format(minutes)}
          </span>
        </div>
        <input
          id={id}
          type="range"
          min={calculator.min}
          max={calculator.max}
          step={calculator.step}
          value={minutes}
          onChange={(e) => setMinutes(Number(e.target.value))}
          aria-valuetext={`${minutesFormat.format(minutes)} ${calculator.valueSuffix}`}
          className="fee-slider mt-0.5 -mb-2.5"
          style={{ "--p": progress } as CSSProperties}
        />
      </div>

      <ul aria-label={calculator.totalsLabel} className="flex flex-col gap-3.5">
        {calculator.rates.map((rate, i) => {
          const fee = minutes * rate.perMinute;
          return (
            <li key={rate.id}>
              <div
                className={cn(
                  "flex items-baseline justify-between gap-4 text-[15px] leading-[normal]",
                  rate.highlight && "font-semibold",
                )}
              >
                <span>{rate.label}</span>
                <span className="font-mono tabular-nums">{moneyFormat.format(fee)}</span>
              </div>
              <div aria-hidden="true" className="mt-[7px] h-3 rounded-[4px] bg-sand/45">
                <div
                  className={cn("fee-bar h-full rounded-[4px]", rate.highlight ? "bg-signal" : "bg-oat")}
                  style={{ width: `${(fee / AXIS_MAX) * 100}%`, "--i": i } as CSSProperties}
                />
              </div>
            </li>
          );
        })}
      </ul>

      <p className="mt-auto text-[12.5px] leading-[1.5] text-cocoa">{calculator.footnote}</p>
    </div>
  );
}
