import { home } from "@/content/home";
import { cn } from "@/lib/cn";

const { providerRail } = home;

/* The track is COPIES lists wide and slides by half of itself, so half the
   lists must be wider than any screen for the loop to have no gap. */
const COPIES = 4;

/**
 * Bone band: label in the content column, provider names running off the right
 * edge of the page. Hover pauses it. Reduced motion: one static list.
 */
export function ProviderRail() {
  return (
    <section
      aria-labelledby="provider-rail-label"
      className="provider-rail flex flex-col gap-5 overflow-hidden border-y border-line bg-bone pt-[calc(var(--reach)+28px)] pb-7 lg:flex-row lg:items-center lg:gap-10 lg:pt-[calc(var(--reach)+36px)] lg:pb-9"
    >
      <h2
        id="provider-rail-label"
        className="flex-none px-5 text-[16px] leading-[1.4] font-normal text-cocoa lg:ml-[max(20px,(100vw-1240px)/2)] lg:w-[210px] lg:px-0"
      >
        {providerRail.label}
      </h2>

      <div className="marquee-mask group min-w-0 flex-1 overflow-hidden motion-reduce:px-5 motion-reduce:[mask-image:none] motion-reduce:lg:px-0">
        <div className="flex w-max animate-marquee group-hover:[animation-play-state:paused] motion-reduce:w-auto motion-reduce:animate-none">
          {Array.from({ length: COPIES }, (_, copy) => (
            <ul
              key={copy}
              aria-hidden={copy > 0 || undefined}
              className={cn(
                "flex flex-none gap-12 pr-12 lg:gap-16 lg:pr-16",
                copy === 0
                  ? "motion-reduce:flex-1 motion-reduce:flex-wrap motion-reduce:gap-x-8 motion-reduce:gap-y-3 motion-reduce:pr-0 motion-reduce:lg:gap-x-8 motion-reduce:lg:pr-0"
                  : "motion-reduce:hidden",
              )}
            >
              {providerRail.providers.map(({ name, role }) => (
                <li
                  key={name} className="whitespace-nowrap">
                  <span className="block font-display text-[26px] leading-[1.2] font-bold tracking-[-0.045em] text-espresso lg:text-[34px] motion-reduce:text-[22px] motion-reduce:lg:text-[22px]">
                    {name}
                  </span>
                  <span className="mt-0.5 block text-[14px] leading-[1.4] text-cocoa">{role}</span>
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </section>
  );
}
