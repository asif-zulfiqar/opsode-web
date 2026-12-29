import { home } from "@/content/home";
import { Led } from "@/components/ui/Led";
import { BaseUnit } from "./BaseUnit";
import { CallBar } from "./CallBar";

const { hero } = home;

/** Centred claim, the call bar, and the base unit reaching into the next section. */
export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="hero relative z-10 bg-cream pt-[104px] text-center lg:pt-[150px]">
      <div className="wrap">
        <p className="mx-auto flex w-fit items-center gap-2 rounded-full bg-bone px-4 py-2 text-[14px] leading-[1.4] font-medium text-cocoa shadow-[inset_0_0_0_1px_var(--color-line)]">
          <Led tone="live" size={7} className="shadow-none!" />
          {hero.badge}
        </p>
        <h1
          id="hero-title"
          className="mt-6 font-display text-[min(52px,13.6vw)] leading-[0.94] font-bold tracking-[-0.045em] sm:text-[72px] lg:text-[104px] lg:leading-[0.92]"
        >
          <span className="block">
            {hero.title.lead.map((line) => (
              <span key={line} className="max-sm:block">
                {line}{" "}
              </span>
            ))}
          </span>
          <span className="block text-ember">{hero.title.accent}</span>
        </h1>
        <p className="mx-auto mt-6 max-w-[640px] text-[17px] leading-[1.55] text-cocoa max-sm:text-balance sm:text-[20px] lg:mt-7">
          {hero.subline}
        </p>
        <div className="mt-8 lg:mt-10">
          <CallBar />
        </div>
        <p className="mt-3.5 text-[13.5px] leading-[1.4] text-cocoa">{hero.note}</p>
      </div>

      <div className="hero-render">
        <div className="hero-float">
          <BaseUnit src={hero.image.src} alt={hero.image.alt} loading="eager" motion="rise" />
        </div>
      </div>
    </section>
  );
}
