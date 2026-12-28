import Image from "next/image";
import { cn } from "@/lib/cn";

/**
 * The original Opsode logo (mark and wordmark). surface is what it sits on:
 * espresso gets the white wordmark, light backgrounds the espresso one.
 * Decorative: the link around it carries the label. Size it by height, h-[…].
 */
export function Logo({ surface = "dark", className }: { surface?: "dark" | "light"; className?: string }) {
  return (
    <Image
      src={surface === "dark" ? "/images/brand/opsode-logo-light.svg" : "/images/brand/opsode-logo-dark.svg"}
      alt=""
      width={740}
      height={358}
      loading="eager"
      className={cn("w-auto flex-none", className ?? "h-12")}
    />
  );
}
