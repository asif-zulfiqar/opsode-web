"use client";

import { useId, useState, type CSSProperties } from "react";
import { home } from "@/content/home";
import type { ProviderCosts } from "@/content/pricing";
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
const MAX_RATE = Math.max(...calculator.rates.map((r) => r.perMinute));

/** Hardware toggle: sand track, espresso knob; signal track when on. */
function Toggle({
  checked,
  onChange,
  label,
}: {
  checked: boolean;
  onChange: (checked: boolean) => void;
  label: string;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      onClick={() => onChange(!checked)}
      className="group inline-flex min-h-11 cursor-pointer items-center gap-3 rounded-[10px] text-left text-[15px] leading-[1.3] font-medium"
    >
      <span
        aria-hidden="true"
        className={cn(
          "relative h-[26px] w-[46px] flex-none rounded-full transition-colors duration-200 ease-out-soft",
          checked
            ? "bg-signal shadow-[inset_0_-2px_0_rgb(0_0_0/0.15)]"
            : "bg-sand shadow-[inset_0_0_0_1px_var(--color-line)] group-hover:bg-[#dccfbb]",
        )}
      >
        <span
          className={cn(
            "absolute top-[3px] left-[3px] size-5 rounded-full bg-espresso shadow-[0_1px_3px_rgb(0_0_0/0.3),inset_0_1px_0_rgb(255_255_255/0.12)] transition-transform duration-200 ease-out-soft",
            checked && "translate-x-5",
          )}
        />
      </span>
      {label}
    </button>
  );
}

/** Hatched grey: money that goes to the providers, not to a platform. */
const providerBarStyle = {
  backgroundImage:
    "repeating-linear-gradient(135deg, #9c8f84 0 6px, #b3a79c 6px 12px)",
} satisfies CSSProperties;

export type FeeCalculatorProps = {
  className?: string;
  style?: CSSProperties;
  /** Adds an off-by-default toggle that shows provider usage as its own bar. */
  providerCosts?: ProviderCosts;
};

/** The /pricing hero visual: minutes slider and the monthly platform fee on three bars. */
export function FeeCalculator({ className, style, providerCosts }: FeeCalculatorProps) {
  const id = useId();
  const [minutes, setMinutes] = useState(calculator.initial);
  const [withProviders, setWithProviders] = useState(false);
  const progress = (minutes - calculator.min) / (calculator.max - calculator.min);
  const showProviders = Boolean(providerCosts && withProviders);
  const axisMax = calculator.max * Math.max(MAX_RATE, showProviders ? providerCosts!.perMinute : 0);

  const minutesControl = (
    <div>
      <div className="flex items-baseline justify-between gap-4">
        <label htmlFor={id} className="text-[15px] leading-[normal]">
          {calculator.sliderLabel}
        </label>
        <span
          aria-hidden="true"
          className="font-display text-[40px] leading-[1.2] font-medium tracking-[-0.035em] tabular-nums sm:text-[60px]"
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
  );

  const bars = (
    <div className="flex flex-col gap-3.5">
      <ul aria-label={calculator.totalsLabel} className="flex flex-col gap-5">
        {calculator.rates.map((rate, i) => {
          const fee = minutes * rate.perMinute;
          return (
            <li key={rate.id}>
              <div
                className={cn(
                  "flex items-baseline justify-between gap-4 text-[16px] leading-[normal]",
                  rate.highlight && "font-semibold",
                )}
              >
                <span>{rate.label}</span>
                <span className="font-semibold tabular-nums">{moneyFormat.format(fee)}</span>
              </div>
              <div
                aria-hidden="true"
                className="mt-[7px] h-4 rounded-[4px] bg-sand/45"
              >
                <div
                  className={cn("fee-bar h-full rounded-[4px]", rate.highlight ? "bg-signal" : "bg-oat")}
                  style={{ width: `${(fee / axisMax) * 100}%`, "--i": i } as CSSProperties}
                />
              </div>
            </li>
          );
        })}
      </ul>

      {showProviders && providerCosts && (
        <div className="mt-2 animate-fade-up border-t border-dashed border-line pt-5">
          <div className="flex items-baseline justify-between gap-4 text-[16px] leading-[normal]">
            <span>{providerCosts.label}</span>
            <span className="font-semibold tabular-nums">{moneyFormat.format(minutes * providerCosts.perMinute)}</span>
          </div>
          <div aria-hidden="true" className="mt-[7px] h-4 rounded-[4px] bg-sand/45">
            <div
              className="h-full rounded-[4px] transition-[width] duration-150 ease-out-soft"
              style={{ ...providerBarStyle, width: `${((minutes * providerCosts.perMinute) / axisMax) * 100}%` }}
            />
          </div>
          <p className="mt-3 max-w-[560px] text-[13px] leading-[1.5] text-cocoa">{providerCosts.note}</p>
        </div>
      )}
    </div>
  );

  return (
    <div
      className={cn(
        "grid gap-7 rounded-panel bg-bone p-6 text-espresso shadow-[0_0_0_1px_var(--color-line),0_40px_70px_-45px_rgb(30_22_18/0.55)] sm:p-10",
        className,
      )}
      style={style}
    >
      <div className="flex flex-col gap-6">
        <h2 className="text-[19px] leading-none font-semibold">{calculator.title}</h2>
        {minutesControl}
        {providerCosts && (
          <Toggle checked={withProviders} onChange={setWithProviders} label={providerCosts.toggleLabel} />
        )}
      </div>
      {bars}
      <p className="text-[13px] leading-[1.5] text-cocoa">
        {calculator.footnote}
      </p>
    </div>
  );
}
