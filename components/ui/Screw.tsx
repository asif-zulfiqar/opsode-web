import type { CSSProperties } from "react";
import { cn } from "@/lib/cn";

export type ScrewProps = {
  /** Diameter in px. Default 10. */
  size?: number;
  className?: string;
  style?: CSSProperties;
};

/** Decorative panel screw. Position it with className or style. */
export function Screw({ size = 10, className, style }: ScrewProps) {
  return (
    <span
      aria-hidden="true"
      className={cn("screw", className)}
      style={{ "--screw-size": `${size}px`, ...style } as CSSProperties}
    />
  );
}

export type ScrewCorner = "tl" | "tr" | "bl" | "br";

/** Screws in the corners of a relatively positioned parent. */
export function CornerScrews({
  inset = 14,
  size = 10,
  corners = ["tl", "tr", "bl", "br"],
}: {
  inset?: number;
  size?: number;
  corners?: ScrewCorner[];
}) {
  const position: Record<ScrewCorner, CSSProperties> = {
    tl: { left: inset, top: inset },
    tr: { right: inset, top: inset },
    bl: { left: inset, bottom: inset },
    br: { right: inset, bottom: inset },
  };
  return (
    <>
      {corners.map((corner) => (
        <Screw key={corner} size={size} style={position[corner]} />
      ))}
    </>
  );
}
