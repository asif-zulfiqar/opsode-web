import Image from "next/image";
import type { CSSProperties } from "react";
import { home } from "@/content/home";
import { cn } from "@/lib/cn";

const { image } = home.onPrem;

/**
 * The server render with a breathing glow over each node's row of LEDs, kept on
 * the hardware by the render's own outline.
 */
export function Rack({ loading, className, imageClassName }: { loading: "eager" | "lazy"; className?: string; imageClassName?: string }) {
  return (
    <div className={cn("relative", className)}>
      <Image src={image.src} alt={image.alt} width={2400} height={1600} loading={loading} className={cn("block h-auto w-full", imageClassName)} />
      <div aria-hidden="true" className="rack-glows" style={{ "--rack": `url(${image.src})` } as CSSProperties}>
        <span style={{ left: "20.4%", top: "35.6%" }} />
        <span style={{ left: "21.2%", top: "51.2%", animationDelay: "-0.9s" }} />
        <span style={{ left: "21.9%", top: "65.9%", animationDelay: "-1.7s" }} />
      </div>
    </div>
  );
}
