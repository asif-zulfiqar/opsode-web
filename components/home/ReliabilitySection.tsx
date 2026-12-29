import type { ReliabilityGauge } from "@/content/home";
import { ReliabilityGauges } from "./ReliabilityGauges";

export type ReliabilitySectionContent = {
  uptime: string;
  /** Two lines on desktop. */
  title: string[];
  lead: string;
  gauges: ReliabilityGauge[];
};

/**
 * Reliability: big uptime figure and heading left, the instrument panel right (/enterprise).
 */
export function ReliabilitySection({ content }: { content: ReliabilitySectionContent }) {
  return (
    <section
      id="reliability"
      aria-labelledby="reliability-title"
      className="bg-bone py-[88px] lg:py-[130px]"
    >
      <div className="wrap grid items-center gap-12 xl:grid-cols-[440px_1fr] xl:gap-[60px]">
        <div>
          <p className="font-display text-[104px] leading-[0.9] font-medium tracking-[-0.055em] text-espresso sm:text-[148px]">
            {content.uptime}
            <span className="text-ember">%</span>
          </p>
          <h2
            id="reliability-title"
            className="mt-5 font-display text-display-s font-medium sm:text-[44px] sm:leading-none"
          >
            {content.title[0]} <span className="sm:block">{content.title[1]}</span>
          </h2>
          <p className="mt-[18px] max-w-[440px] text-[17px] leading-[1.6] text-cocoa lg:text-lead">
            {content.lead}
          </p>
        </div>
        <ReliabilityGauges gauges={content.gauges} />
      </div>
    </section>
  );
}
