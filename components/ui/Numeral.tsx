import type { ElementType } from "react";
import { cn } from "@/lib/cn";

export type NumeralProps = {
  /** Numerals only: "99.9", "$0.04", "<500", "01". */
  value: string;
  as?: ElementType;
  className?: string;
};

/**
 * Large figures (prices, latency, uptime, step numbers): Satoshi 700 with
 * tabular numerals. Set the size with a text-[…] class on className.
 */
export function Numeral({ value, as: Component = "span", className }: NumeralProps) {
  return (
    <Component className={cn("font-display leading-none font-bold tracking-[-0.045em] tabular-nums", className)}>
      {value}
    </Component>
  );
}
