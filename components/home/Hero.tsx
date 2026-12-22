import { home } from "@/content/home";
import { Button } from "@/components/ui/Button";
import { DotGrid } from "@/components/ui/DotGrid";
import { DotNumber } from "@/components/ui/DotNumber";
import { Led } from "@/components/ui/Led";
import { LiveConsole } from "./LiveConsole";
import { MicIcon } from "./MicIcon";

const { hero } = home;

export function Hero() {
  return (
    <DotGrid as="section" aria-labelledby="hero-title" className="pt-[104px] pb-14 sm:pt-[132px] lg:pt-[170px] lg:pb-[90px]">
      <div className="wrap grid items-center gap-12 xl:grid-cols-[1fr_540px] xl:gap-14">
        <div className="min-w-0">
          <p className="inline-flex items-center gap-2 rounded-full border border-line bg-bone px-3 py-2 font-mono text-[10.5px] leading-[1.3] tracking-[0.06em] text-cocoa uppercase sm:px-3.5 sm:text-label">
            <Led tone="live" />
            {hero.badge}
          </p>

          <h1
            id="hero-title"
            className="mt-6 max-w-[620px] font-display text-display-m font-medium sm:mt-7 sm:text-[60px] sm:leading-[0.98] sm:tracking-[-0.035em] xl:text-display-xl"
          >
            {hero.title.lead} <span className="text-ember">{hero.title.accent}</span>
          </h1>

          <p className="mt-6 max-w-[540px] text-[17px] leading-[1.6] text-cocoa sm:mt-7 sm:text-lead">
            {hero.subline}
          </p>

          <div className="mt-8 flex flex-wrap gap-3 sm:mt-9">
            <Button href={hero.primaryCta.href} className="max-sm:w-full">
              <MicIcon />
              {hero.primaryCta.label}
            </Button>
            <Button href={hero.secondaryCta.href} variant="ghost" className="max-sm:w-full">
              {hero.secondaryCta.label}
            </Button>
          </div>

          <dl className="mt-10 flex flex-wrap gap-x-7 gap-y-5 border-t border-line pt-[26px] sm:mt-11">
            {hero.stats.map((stat) => (
              <div key={stat.label} className="flex flex-col-reverse">
                <dt className="mt-0.5 text-[13px] leading-[1.4] text-cocoa">{stat.label}</dt>
                <dd>
                  <DotNumber
                    value={stat.value}
                    unit={stat.unit}
                    unitClassName="text-[18px]"
                    className="text-[34px] leading-[1.27]!"
                  />
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <LiveConsole className="w-full max-xl:max-w-[640px]" />
      </div>
    </DotGrid>
  );
}
