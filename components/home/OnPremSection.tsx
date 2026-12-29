import { home } from "@/content/home";
import { Button } from "@/components/ui/Button";
import { Rack } from "./Rack";

const { onPrem: content } = home;

/** On-premises: the server render large on the left, three facts on the right. */
export function OnPremSection() {
  return (
    <section id="on-prem" aria-labelledby="on-prem-title" className="overflow-x-clip bg-cream pt-10 pb-[88px] lg:py-[96px]">
      <div className="wrap grid items-center gap-8 lg:grid-cols-[1.2fr_1fr] lg:gap-16">
        <Rack loading="lazy" className="rack-float" imageClassName="rack-fade" />

        <div>
          <h2
            id="on-prem-title"
            className="font-display text-display-s font-medium text-balance sm:text-[52px] sm:leading-none sm:tracking-[-0.035em]"
          >
            {content.title}
          </h2>
          <dl className="mt-8 lg:mt-10">
            {content.facts.map((fact) => (
              <div key={fact.title} className="border-t border-line py-4 lg:py-5">
                <dt className="text-[18px] leading-[1.3] font-semibold lg:text-[20px]">{fact.title}</dt>
                <dd className="mt-1 text-[16px] leading-[1.55] text-cocoa lg:text-body">{fact.body}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-5 flex flex-wrap gap-3">
            <Button href={content.primaryCta.href} className="max-sm:w-full">
              {content.primaryCta.label}
            </Button>
            <Button href={content.secondaryCta.href} variant="ghost" className="max-sm:w-full">
              {content.secondaryCta.label}
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
