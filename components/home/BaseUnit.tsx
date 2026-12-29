import Image from "next/image";
import { cn } from "@/lib/cn";

/**
 * The base-unit render as two clipped layers of one file, so the lifted LLM
 * cartridge can move on its own: bob keeps hovering, rise lifts it out once on
 * load. The parent is positioned and sets the width.
 */
export function BaseUnit({
  src,
  alt,
  loading,
  motion = "bob",
}: {
  src: string;
  alt: string;
  loading: "eager" | "lazy";
  motion?: "bob" | "rise";
}) {
  return (
    <>
      <Image src={src} alt={alt} width={2400} height={1600} loading={loading} className="base-rest block h-auto w-full" />
      <Image
        src={src}
        alt=""
        width={2400}
        height={1600}
        loading={loading}
        className={cn("base-llm absolute inset-0 block h-auto w-full", motion === "rise" ? "base-llm-rise" : "base-llm-bob")}
      />
    </>
  );
}
