import type { CSSProperties } from "react";
import { cn } from "@/lib/cn";

export type LedProps = {
  /** signal: orange, live: green (live / ready / systems normal only), off: unlit. */
  tone?: "signal" | "live" | "off";
  /** Soft breathing glow. Stops under prefers-reduced-motion. */
  pulse?: boolean;
  /** Diameter in px. Default 8. */
  size?: number;
  className?: string;
};

/** Status LED. Decorative: put the status in text next to it. */
export function Led({ tone = "signal", pulse = false, size = 8, className }: LedProps) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "led",
        tone === "live" && "led-live",
        tone === "off" && "led-off",
        pulse && tone !== "off" && "animate-led-pulse",
        className,
      )}
      style={{ "--led-size": `${size}px` } as CSSProperties}
    />
  );
}
