import type { ComponentPropsWithoutRef, ElementType, ReactNode } from "react";
import { cn } from "@/lib/cn";
import { CornerScrews, type ScrewCorner } from "./Screw";

type PanelProps<T extends ElementType> = {
  as?: T;
  /** true for all four corners, or a list of corners. */
  screws?: boolean | ScrewCorner[];
  /** Distance of the screws from the panel edge, px. */
  screwInset?: number;
  screwSize?: number;
  className?: string;
  children?: ReactNode;
} & Omit<ComponentPropsWithoutRef<T>, "as" | "className" | "children">;

/**
 * Espresso hardware panel: radius 28px, 1px inner top highlight and a large
 * soft shadow for light backgrounds. Optional corner screws.
 */
export function Panel<T extends ElementType = "div">({
  as,
  screws = false,
  screwInset = 14,
  screwSize = 10,
  className,
  children,
  ...rest
}: PanelProps<T>) {
  const Component: ElementType = as ?? "div";
  const corners: ScrewCorner[] | null =
    screws === true ? ["tl", "tr", "bl", "br"] : screws === false ? null : screws;

  return (
    <Component
      className={cn("relative rounded-panel bg-espresso text-cream shadow-panel", className)}
      {...rest}
    >
      {corners && <CornerScrews inset={screwInset} size={screwSize} corners={corners} />}
      {children}
    </Component>
  );
}
