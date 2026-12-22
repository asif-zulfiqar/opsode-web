import Image from "next/image";
import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

type FrameBaseProps = {
  className?: string;
  /** Classes for the cropped screen window inside the frame. */
  screenClassName?: string;
};

type SingleScreenProps = FrameBaseProps & {
  src: string;
  alt: string;
  /** Intrinsic image size. Product screens are 3200 × 1760. */
  width?: number;
  height?: number;
  /** Set for an above-the-fold screen so it is not lazy-loaded. */
  eager?: boolean;
  children?: undefined;
};

type CustomScreenProps = FrameBaseProps & {
  /** Screen content, e.g. several stacked screens that crossfade. */
  children: ReactNode;
  src?: undefined;
  alt?: undefined;
};

export type ProductFrameProps = SingleScreenProps | CustomScreenProps;

/** `sizes` for a product screen shown inside the frame. */
export const productScreenSizes = "(min-width: 1320px) 1232px, 100vw";

/**
 * Sand frame for real product screens: radius 32px on top, and the screen
 * bleeds off the bottom edge (cropped to 1232 × 600 at desktop size).
 */
export function ProductFrame(props: ProductFrameProps) {
  const { className, screenClassName } = props;

  return (
    <div
      className={cn(
        "relative mx-auto w-full max-w-[1320px] rounded-t-[20px] bg-sand px-3 pt-3 shadow-[inset_0_0_0_1px_var(--color-line)]",
        "sm:rounded-t-frame sm:px-6 sm:pt-6 lg:px-11 lg:pt-11",
        className,
      )}
    >
      <div
        className={cn(
          "relative aspect-[1232/600] overflow-hidden rounded-t-[10px] shadow-[0_30px_70px_-30px_rgb(30_22_18/0.6),0_0_0_1px_rgb(30_22_18/0.2)] sm:rounded-t-[18px]",
          screenClassName,
        )}
      >
        {props.src !== undefined ? (
          <Image
            src={props.src}
            alt={props.alt}
            width={props.width ?? 3200}
            height={props.height ?? 1760}
            loading={props.eager ? "eager" : "lazy"}
            fetchPriority={props.eager ? "high" : undefined}
            sizes={productScreenSizes}
            className="block h-auto w-full"
          />
        ) : (
          props.children
        )}
      </div>
    </div>
  );
}
