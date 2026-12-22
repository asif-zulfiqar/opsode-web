import Image from "next/image";
import { cn } from "@/lib/cn";

/**
 * Decorative signal-ring image for dark surfaces. The radial mask hides the
 * square edge of the 2400² source. Centre it inside a relatively positioned
 * box and size it with className (e.g. w-[640px]).
 */
export function SignalRing({ sizes, className }: { sizes: string; className?: string }) {
  return (
    <Image
      src="/images/brand/signal-rings-dark.webp"
      alt=""
      width={2400}
      height={2400}
      sizes={sizes}
      className={cn("ring-mask pointer-events-none absolute top-1/2 max-w-none -translate-y-1/2 select-none", className)}
    />
  );
}
