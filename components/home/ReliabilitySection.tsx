import { home, type ReliabilityGauge } from "@/content/home";
import { DotGrid } from "@/components/ui/DotGrid";
import { SectionIndex } from "@/components/ui/SectionIndex";
import { ReliabilityGauges } from "./ReliabilityGauges";

export type ReliabilitySectionContent = {
  index: string;
  label: string;
  uptime: string;
  /** Two lines on desktop. */
  title: string[];
  lead: string;
  gauges: ReliabilityGauge[];
};

/**
 * Reliability: big Doto uptime and heading left, four gauge tiles right.
 * Defaults to the homepage 04 · Reliability section.
 */
export function ReliabilitySection({ content = home.reliability }: { content?: ReliabilitySectionContent }) {
  return (
    <DotGrid
      as="section"
      id="reliability"
      aria-labelledby="reliability-title"
      className="py-[88px] lg:py-[140px]"
    >
      <div className="wrap grid items-center gap-12 xl:grid-cols-[440px_1fr] xl:gap-[60px]">
        <div className="leading-5">
          <SectionIndex index={content.index} label={content.label} className="leading-4" />
          <p className="mt-6 font-dot text-[104px] leading-[0.9] font-extrabold tracking-[-0.02em] text-espresso sm:text-[150px]">
            {content.uptime}
            <span className="text-ember">%</span>
          </p>
          <h2
            id="reliability-title"
            className="mt-3 font-display text-display-s font-medium sm:text-[44px] sm:leading-none"
          >
            {content.title[0]} <span className="sm:block">{content.title[1]}</span>
          </h2>
          <p className="mt-[18px] max-w-[440px] text-[17px] leading-[1.6] text-cocoa lg:text-lead">
            {content.lead}
          </p>
        </div>
        <ReliabilityGauges gauges={content.gauges} />
      </div>
    </DotGrid>
  );
}
