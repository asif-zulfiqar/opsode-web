import Image from "next/image";

/**
 * The base-unit render as two clipped layers of one file, so the lifted LLM
 * cartridge can bob on its own. The parent is positioned and sets the width.
 */
export function BaseUnit({ src, alt, loading }: { src: string; alt: string; loading: "eager" | "lazy" }) {
  return (
    <>
      <Image src={src} alt={alt} width={2400} height={1600} loading={loading} className="base-rest block h-auto w-full" />
      <Image src={src} alt="" width={2400} height={1600} loading={loading} className="base-llm absolute inset-0 block h-auto w-full" />
    </>
  );
}
