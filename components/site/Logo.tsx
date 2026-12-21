import { cn } from "@/lib/cn";
import { site } from "@/content/site";

/** Orange ring with a waveform. Decorative: pair it with the wordmark or a label. */
export function LogoMark({ size = 32, className }: { size?: number; className?: string }) {
  return (
    <svg
      aria-hidden="true"
      width={size}
      height={size}
      viewBox="0 0 32 32"
      className={cn("flex-none", className)}
    >
      <circle cx="16" cy="16" r="13" fill="none" stroke="#FF5A1F" strokeWidth="3" />
      <path
        d="M5 16h5l2-4 3 9 3-12 3 9 2-2h4"
        fill="none"
        stroke="#F4EEE3"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** Mark + "opsode" wordmark, for dark surfaces. */
export function Logo({ size = 32, className }: { size?: number; className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-2.5 text-cream", className)}>
      <LogoMark size={size} />
      <span className="font-display text-[20px] font-medium leading-none tracking-[-0.02em]">
        {site.wordmark}
      </span>
    </span>
  );
}
