import Image from "next/image";

/** Light signal-ring image for the cream inner-page heroes (/pricing, /providers). Decorative, not lazy. */
export function HeroRing() {
  return (
    <div aria-hidden="true" className="relative -my-6 h-[280px] sm:my-0 sm:h-[440px] xl:h-[540px]">
      <div className="absolute inset-0 animate-breathe motion-reduce:animate-none">
        <Image
          src="/images/brand/signal-rings-light.webp"
          alt=""
          width={2400}
          height={2400}
          preload
          loading="eager"
          fetchPriority="high"
          sizes="(min-width: 1280px) 680px, 560px"
          className="ring-mask pointer-events-none absolute top-1/2 left-1/2 w-[380px] max-w-none -translate-x-1/2 -translate-y-1/2 select-none sm:w-[600px] xl:w-[720px]"
        />
      </div>
    </div>
  );
}
