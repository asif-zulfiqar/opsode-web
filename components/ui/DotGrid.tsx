import type { ComponentPropsWithoutRef, ElementType, ReactNode } from "react";
import { cn } from "@/lib/cn";

type DotGridProps<T extends ElementType> = {
  as?: T;
  /** light: espresso dots at 13%. dark: cream dots at 7%. */
  tone?: "light" | "dark";
  className?: string;
  children?: ReactNode;
} & Omit<ComponentPropsWithoutRef<T>, "as" | "className" | "children">;

/**
 * Element with the 22px dot-grid background. Use it as the section itself:
 * <DotGrid as="section" tone="dark" className="bg-espresso">…</DotGrid>
 */
export function DotGrid<T extends ElementType = "div">({
  as,
  tone = "light",
  className,
  children,
  ...rest
}: DotGridProps<T>) {
  const Component: ElementType = as ?? "div";
  return (
    <Component className={cn(tone === "dark" ? "dot-grid-dark" : "dot-grid", className)} {...rest}>
      {children}
    </Component>
  );
}
