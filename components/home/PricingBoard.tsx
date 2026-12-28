"use client";

import { useId, useState, type CSSProperties } from "react";
import { home } from "@/content/home";
import { cn } from "@/lib/cn";
import { useRevealOnce } from "@/lib/useRevealOnce";
import { Button } from "@/components/ui/Button";
import { DotNumber } from "@/components/ui/DotNumber";

const { plans, calculator, monthly } = home.pricing;

const minutesFormat = new Intl.NumberFormat("en-US");
const moneyFormat = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
});

/* The three bars share one dollar axis: $0 to the highest fee at the top of
   the slider. */
const AXIS_MAX = calculator.max * Math.max(...calculator.rates.map((r) => r.perMinute));

const progressOf = (minutes: number) => (minutes - calculator.min) / (calculator.max - calculator.min);

/**
 * Two tall plan cards with the fee calculator as a wide strip under them. The
 * slider drives all three: each plan shows its own fee for those minutes.
 */
export function PricingBoard() {
  const id = useId();
  const { ref, phase } = useRevealOnce<HTMLDivElement>(0.15);
  const [minutes, setMinutes] = useState(calculator.initial);
  const minutesText = minutesFormat.format(minutes);

  return (
    <div ref={ref} data-reveal={phase} className="mt-10 grid gap-3 md:grid-cols-2 lg:mt-16 lg:gap-4">
      {plans.map((plan, i) => {
        const dark = plan.id === "enterprise";
        return (
          <article
            key={plan.id}
            aria-labelledby={`plan-${plan.id}`}
            style={{ "--i": i } as CSSProperties}
            className={cn(
              "reveal-item flex flex-col rounded-card p-6 sm:p-8 lg:p-11",
              dark ? "bg-roast text-cream shadow-[inset_0_0_0_1px_var(--color-bark)]" : "bg-cream text-espresso",
            )}
          >
            <h3 id={`plan-${plan.id}`} className="font-display text-[26px] leading-[1.1] font-medium tracking-[-0.025em] lg:text-[32px]">
              {plan.name}
            </h3>
            <p className="mt-7 flex items-baseline gap-x-2 sm:gap-x-3 lg:mt-10">
              <DotNumber
                value={plan.price}
                className="-ml-[0.01em] text-[clamp(64px,21vw,120px)] tracking-[-0.06em]! md:text-[clamp(84px,11.4vw,164px)]"
              />
              <span className={cn("text-[18px] lg:text-[21px]", dark ? "text-tan" : "text-cocoa")}>{plan.unit}</span>
            </p>
            <p
              className={cn(
                "mt-7 flex items-baseline justify-between gap-4 border-t pt-5 text-[15px] lg:mt-9 lg:text-[17px]",
                dark ? "border-umber text-oat" : "border-line text-cocoa",
              )}
            >
              <span className="tabular-nums">
                {minutesText} {monthly}
              </span>
              <span
                className={cn(
                  "font-display text-[28px] leading-none font-medium tracking-[-0.03em] tabular-nums lg:text-[34px]",
                  dark ? "text-cream" : "text-espresso",
                )}
              >
                {moneyFormat.format(minutes * plan.perMinute)}
              </span>
            </p>
            <div className="mt-auto flex flex-col gap-7 pt-9 lg:grow lg:flex-row lg:justify-between lg:gap-4">
              <ul className="text-[16px] leading-[1.5] lg:text-[17px]">
                {plan.features.map((feature) => (
                  <li key={feature} className="py-[4px]">
                    {feature}
                  </li>
                ))}
              </ul>
              <Button href={plan.cta.href} variant={dark ? "ghost" : "primary"} tone="dark" className="flex-none lg:self-end">
                {plan.cta.label}
              </Button>
            </div>
          </article>
        );
      })}

      <div
        style={{ "--i": plans.length } as CSSProperties}
        className="reveal-item rounded-card bg-bone p-6 text-espresso sm:p-8 md:col-span-2 lg:px-11 lg:py-10"
      >
        <h3 className="sr-only">{calculator.title}</h3>
        <div className="grid gap-x-14 gap-y-3 lg:grid-cols-[auto_1fr] lg:items-end">
          <div className="flex items-baseline justify-between gap-4 lg:block lg:w-[210px]">
            <label htmlFor={id} className="text-[15px] leading-[1.3] text-cocoa">
              {calculator.sliderLabel}
            </label>
            <span
              aria-hidden="true"
              className="block font-display text-[40px] leading-[1.1] font-medium tracking-[-0.04em] tabular-nums lg:text-[60px]"
            >
              {minutesText}
            </span>
          </div>
          <div>
            <input
              id={id}
              type="range"
              min={calculator.min}
              max={calculator.max}
              step={calculator.step}
              value={minutes}
              onChange={(e) => setMinutes(Number(e.target.value))}
              aria-valuetext={`${minutesText} ${calculator.valueSuffix}`}
              className="fee-slider"
              style={{ "--p": progressOf(minutes) } as CSSProperties}
            />
            <div aria-hidden="true" className="fee-ticks text-[13px] leading-[1.3] text-cocoa tabular-nums">
              {calculator.ticks.map((tick) => (
                <span key={tick} style={{ "--p": progressOf(tick) } as CSSProperties}>
                  {tick / 1000}k
                </span>
              ))}
            </div>
          </div>
        </div>

        <ul aria-label={calculator.totalsLabel} className="mt-8 grid gap-4 md:gap-2.5 lg:mt-10">
          {calculator.rates.map((rate, i) => {
            const fee = minutes * rate.perMinute;
            return (
              <li
                key={rate.id}
                className="grid gap-y-2 md:grid-cols-[210px_1fr] md:items-center lg:gap-x-14"
              >
                <span className={cn("text-[15px] leading-[1.3]", rate.highlight ? "font-semibold" : "text-cocoa")}>
                  {rate.label}
                </span>
                {/* The amount rides at the end of its bar; 104px keeps room for it at the maximum. */}
                <div className="flex items-center gap-3">
                  <div
                    aria-hidden="true"
                    className={cn("fee-bar h-6 flex-none rounded-[4px] md:h-8", rate.highlight ? "bg-signal" : "bg-tan")}
                    style={{ width: `calc((100% - 104px) * ${fee / AXIS_MAX})`, "--i": i } as CSSProperties}
                  />
                  <span className="font-display text-[22px] leading-none font-medium tracking-[-0.02em] tabular-nums">
                    {moneyFormat.format(fee)}
                  </span>
                </div>
              </li>
            );
          })}
        </ul>
        <p className="mt-6 text-[13px] leading-[1.5] text-cocoa">{calculator.footnote}</p>
      </div>
    </div>
  );
}
