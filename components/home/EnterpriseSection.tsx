import { home } from "@/content/home";
import { Button } from "@/components/ui/Button";
import { Panel } from "@/components/ui/Panel";
import { SectionIndex } from "@/components/ui/SectionIndex";
import { SignalRing } from "./SignalRing";

const { enterprise: content } = home;

/** 07 · Enterprise: espresso panel on cream, on-prem pitch left, signal ring right. */
export function EnterpriseSection() {
  return (
    <section id="enterprise" aria-labelledby="enterprise-title" className="pb-[88px] lg:pb-[140px]">
      <div className="wrap">
        <Panel
          screws={["tl", "bl"]}
          screwInset={16}
          className="grid overflow-hidden lg:min-h-[440px] lg:grid-cols-[1fr_400px] xl:grid-cols-[1fr_520px]"
        >
          <div className="relative z-[1] flex flex-col justify-center px-7 pt-12 sm:px-12 sm:pt-16 lg:py-[70px] lg:pr-0 xl:px-16">
            <SectionIndex index={content.index} label={content.label} tone="dark" className="self-start leading-4" />
            <h2
              id="enterprise-title"
              className="mt-5 font-display text-display-s font-medium sm:text-[52px] sm:leading-none sm:tracking-[-0.035em]"
            >
              <span className="sm:block">{content.title[0]}</span> <span className="sm:block">{content.title[1]}</span>
            </h2>
            <p className="mt-[18px] max-w-[480px] text-[17px] leading-[1.6] text-oat lg:text-lead">{content.lead}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button href={content.primaryCta.href} className="max-sm:w-full">
                {content.primaryCta.label}
              </Button>
              <Button href={content.secondaryCta.href} variant="ghost" tone="dark" className="max-sm:w-full">
                {content.secondaryCta.label}
              </Button>
            </div>
          </div>

          <div className="relative h-[300px] sm:h-[380px] lg:h-auto">
            <SignalRing
              sizes="(min-width: 1280px) 760px, 560px"
              className="left-1/2 w-[480px] -translate-x-1/2 sm:w-[560px] lg:left-[-80px] lg:w-[640px] lg:translate-x-0 xl:left-[-40px] xl:w-[760px]"
            />
          </div>
        </Panel>
      </div>
    </section>
  );
}
