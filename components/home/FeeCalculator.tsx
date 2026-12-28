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
  /** compact: the homepage card. large: two columns on wide screens. */
  size?: "compact" | "large";
  /** Adds an off-by-default toggle that shows provider usage as its own bar. */
  providerCosts?: ProviderCosts;
};

/** Bone card: minutes slider and the monthly platform fee on three bars. */
export function FeeCalculator({ className, style, size = "compact", providerCosts }: FeeCalculatorProps) {
  const id = useId();
  const [minutes, setMinutes] = useState(calculator.initial);
  const [withProviders, setWithProviders] = useState(false);
  const progress = (minutes - calculator.min) / (calculator.max - calculator.min);
  const large = size === "large";
  const showProviders = Boolean(providerCosts && withProviders);
  const axisMax = calculator.max * Math.max(MAX_RATE, showProviders ? providerCosts!.perMinute : 0);

  const minutesControl = (
    <div>
      <div className={cn("flex items-baseline justify-between gap-4", large && "lg:flex-col lg:gap-1")}>
        <label htmlFor={id} className="text-[15px] leading-[normal]">
          {calculator.sliderLabel}
        </label>
        <span
          aria-hidden="true"
          className={cn(
            "font-display leading-[1.2] font-medium tracking-[-0.035em] tabular-nums",
            large ? "text-[40px] sm:text-[56px] lg:text-[72px]" : "text-[34px] sm:text-[40px]",
          )}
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
      <ul aria-label={calculator.totalsLabel} className={cn("flex flex-col", large ? "gap-5" : "gap-3.5")}>
        {calculator.rates.map((rate, i) => {
          const fee = minutes * rate.perMinute;
          return (
            <li key={rate.id}>
              <div
                className={cn(
                  "flex items-baseline justify-between gap-4 leading-[normal]",
                  large ? "text-[16px]" : "text-[15px]",
                  rate.highlight && "font-semibold",
                )}
              >
                <span>{rate.label}</span>
                <span className="font-mono tabular-nums">{moneyFormat.format(fee)}</span>
              </div>
              <div
                aria-hidden="true"
                className={cn("mt-[7px] rounded-[4px] bg-sand/45", large ? "h-4" : "h-3")}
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
            <span className="font-mono tabular-nums">{moneyFormat.format(minutes * providerCosts.perMinute)}</span>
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

  if (!large) {
    return (
      <div
        className={cn("flex flex-col gap-[18px] rounded-card bg-bone p-6 text-espresso sm:p-8", className)}
        style={style}
      >
        <h3 className="font-mono text-label tracking-[0.08em] text-cocoa uppercase">{calculator.title}</h3>
        {minutesControl}
        {bars}
        <p className="mt-auto text-[12.5px] leading-[1.5] text-cocoa">{calculator.footnote}</p>
      </div>
    );
  }

  return (
    <div
      className={cn(
        "grid gap-8 rounded-card bg-bone p-6 text-espresso sm:p-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:grid-rows-[1fr_auto] lg:gap-x-14 lg:gap-y-6 lg:p-12",
        className,
      )}
      style={style}
    >
      <div className="flex flex-col gap-6">
        <h3 className="font-mono text-label tracking-[0.08em] text-cocoa uppercase">{calculator.title}</h3>
        {minutesControl}
        {providerCosts && (
          <Toggle checked={withProviders} onChange={setWithProviders} label={providerCosts.toggleLabel} />
        )}
      </div>
      <div className="lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:flex lg:flex-col lg:justify-center lg:border-l lg:border-line lg:pl-14">
        {bars}
      </div>
      {/* Under the bars on small screens, under the controls on wide ones. */}
      <p className="-mt-2 text-[12.5px] leading-[1.5] text-cocoa lg:col-start-1 lg:row-start-2 lg:mt-0 lg:self-end">
        {calculator.footnote}
      </p>
    </div>
  );
}
