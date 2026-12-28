"use client";

import type { CSSProperties } from "react";
import { home } from "@/content/home";
import { cn } from "@/lib/cn";
import { useRevealOnce } from "@/lib/useRevealOnce";
import { Button } from "@/components/ui/Button";
import { DotNumber } from "@/components/ui/DotNumber";
import { FeeCalculator, type FeeCalculatorProps } from "./FeeCalculator";

const { plans } = home.pricing;

function Check() {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      width="14"
      height="14"
      viewBox="0 0 14 14"
      className="mt-[0.45em] flex-none"
    >
      <path d="M2.5 7.4l3 3 6-6.6" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/**
 * /pricing: Standard (roast) and Enterprise (signal) cards, then the full-width
 * fee calculator. Cards fade up once in view; the bars fill from zero.
 */
export function PricingCards({ providerCosts }: { providerCosts?: FeeCalculatorProps["providerCosts"] }) {
  const { ref, phase } = useRevealOnce<HTMLDivElement>(0.2);

  return (
    <div
      ref={ref}
      data-reveal={phase}
      className="mt-10 grid gap-[14px] lg:mt-16 lg:grid-cols-2"
    >
      {plans.map((plan, i) => {
        const enterprise = plan.id === "enterprise";
        return (
          <article
            key={plan.id}
            aria-labelledby={`plan-${plan.id}`}
            style={{ "--i": i } as CSSProperties}
            className={cn(
              "reveal-item flex flex-col gap-[18px] rounded-card p-6 sm:p-8",
              enterprise
                ? "bg-signal text-espresso shadow-[inset_0_-4px_0_rgb(0_0_0/0.15)]"
                : "bg-roast text-cream shadow-[inset_0_0_0_1px_var(--color-bark)]",
            )}
          >
            <h3
              id={`plan-${plan.id}`}
              className={cn(
                "font-mono text-label tracking-[0.08em] uppercase",
                !enterprise && "text-tan",
              )}
            >
              {plan.name}
            </h3>
            <p>
              <DotNumber value={plan.price} className="text-[60px] sm:text-[72px]" />
              <span className={cn("ml-1.5 text-[18px]", !enterprise && "text-tan")}>{plan.unit}</span>
            </p>
            <ul className={cn("text-[15px] leading-[1.6]", enterprise ? "" : "text-[#E6DCCB]")}>
              {plan.features.map((feature) => (
                <li key={feature} className="flex gap-1.5 py-[3px]">
                  <Check />
                  {feature}
                </li>
              ))}
            </ul>
            <Button
              href={plan.cta.href}
              variant="dark"
              className={cn(
                "mt-auto w-full",
                !enterprise &&
                  "bg-cream! text-espresso! shadow-[inset_0_-3px_0_rgb(0_0_0/0.16),inset_0_1px_0_rgb(255_255_255/0.6)]!",
              )}
            >
              {plan.cta.label}
            </Button>
          </article>
        );
      })}
      <FeeCalculator
        className="reveal-item lg:col-span-2"
        style={{ "--i": plans.length } as CSSProperties}
        providerCosts={providerCosts}
      />
    </div>
  );
}
