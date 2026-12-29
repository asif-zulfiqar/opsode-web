"use client";

import type { CSSProperties } from "react";
import { home } from "@/content/home";
import { cn } from "@/lib/cn";
import { useRevealOnce } from "@/lib/useRevealOnce";
import { Button } from "@/components/ui/Button";
import { DotNumber } from "@/components/ui/DotNumber";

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
 * /pricing: Standard (roast) and Enterprise (signal) cards. They
 * fade up once in view.
 */
export function PricingCards() {
  const { ref, phase } = useRevealOnce<HTMLDivElement>(0.2);

  return (
    <div
      ref={ref}
      data-reveal={phase}
      className="mt-10 grid gap-[14px] lg:mt-16 lg:grid-cols-[5fr_7fr]"
    >
      {plans.map((plan, i) => {
        const enterprise = plan.id === "enterprise";
        return (
          <article
            key={plan.id}
            aria-labelledby={`plan-${plan.id}`}
            style={{ "--i": i } as CSSProperties}
            className={cn(
              "reveal-item flex flex-col gap-[18px] rounded-card p-6 sm:p-10",
              enterprise
                ? "bg-signal text-espresso shadow-[inset_0_-4px_0_rgb(0_0_0/0.15)]"
                : "bg-roast text-cream shadow-[inset_0_0_0_1px_var(--color-bark)]",
            )}
          >
            <h3
              id={`plan-${plan.id}`}
              className={cn(
                "text-[22px] leading-none font-semibold",
                !enterprise && "text-cream",
              )}
            >
              {plan.name}
            </h3>
            <p>
              <DotNumber value={plan.price} className="text-[72px] tracking-[-0.05em]! sm:text-[112px]" />
              <span className={cn("ml-2 text-[20px]", !enterprise && "text-tan")}>{plan.unit}</span>
            </p>
            <ul className={cn("text-[17px] leading-[1.6]", enterprise ? "font-medium lg:grid lg:grid-cols-2 lg:gap-x-6" : "text-[#E6DCCB]")}>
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
    </div>
  );
}
