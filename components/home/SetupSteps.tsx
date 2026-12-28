"use client";

import type { CSSProperties } from "react";
import { home, type SetupStep } from "@/content/home";
import { cn } from "@/lib/cn";
import { useRevealOnce } from "@/lib/useRevealOnce";

/**
 * Round arrow between two step cards: right on desktop, down on mobile.
 * Sits in the middle of the 14px gap.
 */
function Connector() {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      width="20"
      height="20"
      viewBox="0 0 20 20"
      className="absolute -bottom-[17px] left-[calc(50%-10px)] z-[2] rotate-90 lg:top-[46px] lg:-right-[17px] lg:bottom-auto lg:left-auto lg:rotate-0"
    >
      <circle cx="10" cy="10" r="9" fill="var(--color-bone)" stroke="var(--color-line)" />
      <path d="M8 6l4 4-4 4" fill="none" stroke="var(--color-cocoa)" strokeWidth="1.6" />
    </svg>
  );
}

/**
 * Four step cards that fade up in sequence when they scroll into view.
 * Defaults to the homepage setup steps.
 */
export function SetupSteps({ steps = home.setup.steps }: { steps?: SetupStep[] }) {
  const { ref, phase } = useRevealOnce<HTMLOListElement>(0.25);

  return (
    <ol
      ref={ref}
      data-reveal={phase}
      className="mt-10 grid gap-[14px] lg:mt-[60px] lg:grid-cols-4"
    >
      {steps.map((step, i) => {
        const last = i === steps.length - 1;
        return (
          <li
            key={step.number}
            style={{ "--i": i } as CSSProperties}
            className={cn(
              "reveal-item relative flex flex-col rounded-[22px] p-6 sm:p-7 lg:min-h-[270px]",
              last
                ? "bg-espresso text-cream shadow-[inset_0_0_0_1px_var(--color-espresso)]"
                : "bg-cream text-espresso shadow-[inset_0_0_0_1px_var(--color-line)]",
            )}
          >
            <span
              aria-hidden="true"
              className={cn(
                "font-display text-[52px] leading-none font-medium tracking-[-0.035em] lg:text-[64px]",
                last ? "text-signal" : "text-ember",
              )}
            >
              {step.number}
            </span>
            <h3 className="mt-8 text-[21px] leading-[normal] font-semibold lg:mt-auto">
              {step.title}
            </h3>
            <p className={cn("mt-2 text-[15px] leading-[1.55]", last ? "text-tan" : "text-cocoa")}>
              {step.body}
            </p>
            {!last && <Connector />}
          </li>
        );
      })}
    </ol>
  );
}
