import Image from "next/image";
import { cn } from "@/lib/cn";

export type ProductFrameProps = {
  src: string;
  alt: string;
  /** Intrinsic image size. Product screens are 3200 × 1760. */
  width?: number;
  height?: number;
  /** Set for an above-the-fold screen so it is not lazy-loaded. */
  eager?: boolean;
  className?: string;
};

/**
 * Sand frame for real product screens: radius 32px on top, and the screen
 * bleeds off the bottom edge (cropped to 1232 × 600 at desktop size).
 */
export function ProductFrame({
  src,
  alt,
  width = 3200,
  height = 1760,
  eager = false,
  className,
}: ProductFrameProps) {
  return (
    <div
      className={cn(
        "relative mx-auto w-full max-w-[1320px] rounded-t-[20px] bg-sand px-3 pt-3 shadow-[inset_0_0_0_1px_var(--color-line)]",
        "sm:rounded-t-frame sm:px-6 sm:pt-6 lg:px-11 lg:pt-11",
        className,
      )}
    >
      <div className="aspect-[1232/600] overflow-hidden rounded-t-[10px] shadow-[0_30px_70px_-30px_rgb(30_22_18/0.6),0_0_0_1px_rgb(30_22_18/0.2)] sm:rounded-t-[18px]">
        <Image
          src={src}
          alt={alt}
          width={width}
          height={height}
          loading={eager ? "eager" : "lazy"}
          fetchPriority={eager ? "high" : undefined}
          sizes="(min-width: 1320px) 1232px, 100vw"
          className="block h-auto w-full"
        />
      </div>
    </div>
  );
}
