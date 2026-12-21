import type { ElementType } from "react";
import { cn } from "@/lib/cn";

export type DotNumberProps = {
  /** Numerals only: "99.9", "$0.04", "<500", "01". */
  value: string;
  /** Short unit after the number, e.g. "ms", "%", "layers". */
  unit?: string;
  /** Classes for the unit. Default: about half the numeral size. */
  unitClassName?: string;
  as?: ElementType;
  className?: string;
};

/**
 * Doto dot-matrix numerals for prices, latency, uptime and step numbers.
 * Set the size with a text-[…] class on className.
 */
export function DotNumber({
  value,
  unit,
  unitClassName,
  as: Component = "span",
  className,
}: DotNumberProps) {
  return (
    <Component className={cn("font-dot font-extrabold leading-none tracking-[-0.02em]", className)}>
      {value}
      {unit && <span className={cn("text-[0.53em]", unitClassName)}> {unit}</span>}
    </Component>
  );
}
