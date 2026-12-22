import { home } from "@/content/home";
import { cn } from "@/lib/cn";

const { providerRail } = home;

function ProviderList({ hidden = false, className }: { hidden?: boolean; className?: string }) {
  return (
    <ul aria-hidden={hidden || undefined} className={cn("items-center", className)}>
      {providerRail.providers.map((name) => (
        <li
          key={name}
          className="flex items-center gap-2 font-display text-[19px] leading-none font-medium tracking-[-0.01em] whitespace-nowrap text-bark"
        >
          <span aria-hidden="true" className="size-1.5 flex-none rounded-full bg-line" />
          {name}
        </li>
      ))}
    </ul>
  );
}

export function ProviderRail() {
  return (
    <section aria-labelledby="provider-rail-label" className="border-y border-line bg-bone">
      <div className="wrap flex flex-col gap-4 py-6 xl:h-24 xl:flex-row xl:items-center xl:gap-0 xl:py-0">
        <h2
          id="provider-rail-label"
          className="text-[14px] leading-[1.4] font-normal text-cocoa xl:w-[220px] xl:flex-none"
        >
          {providerRail.label[0]} <span className="xl:block">{providerRail.label[1]}</span>
        </h2>

        {/* Desktop: one row, spread across the column */}
        <ProviderList className="hidden flex-1 justify-between xl:flex" />

        {/* Below xl: slow marquee. Reduced motion: a static, wrapping list. */}
        <div className="marquee-mask -mx-5 overflow-hidden xl:hidden motion-reduce:mx-0 motion-reduce:[mask-image:none]">
          <div className="flex w-max animate-marquee motion-reduce:w-auto motion-reduce:animate-none">
            <ProviderList className="flex flex-none gap-9 pr-9 motion-reduce:flex-1 motion-reduce:flex-wrap motion-reduce:gap-x-6 motion-reduce:gap-y-3 motion-reduce:pr-0" />
            <ProviderList hidden className="flex flex-none gap-9 pr-9 motion-reduce:hidden" />
          </div>
        </div>
      </div>
    </section>
  );
}
