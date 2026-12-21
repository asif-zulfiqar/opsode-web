import { cn } from "@/lib/cn";

export type SectionIndexProps = {
  /** Two-digit section number, e.g. "01". */
  index: string;
  label: string;
  tone?: "light" | "dark";
  className?: string;
};

/** Mono section label: "01 · Bring your own keys". */
export function SectionIndex({ index, label, tone = "light", className }: SectionIndexProps) {
  return (
    <p
      className={cn(
        "inline-flex items-center gap-2 font-mono text-label uppercase",
        tone === "dark" ? "text-tan" : "text-cocoa",
        className,
      )}
    >
      <span>{index}</span>
      <span aria-hidden="true">·</span>
      <span>{label}</span>
    </p>
  );
}
