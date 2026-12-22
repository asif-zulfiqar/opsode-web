import { byok } from "@/content/byok";
import { DotGrid } from "@/components/ui/DotGrid";
import { Panel } from "@/components/ui/Panel";
import { SectionIndex } from "@/components/ui/SectionIndex";
import { FallbackCable } from "./FallbackCable";

const { switching: content } = byok;

/** 03 · Switching providers: copy and three facts left, the fallback cable right. */
export function SwitchingSection() {
  return (
    <DotGrid
      as="section"
      id="switching"
      tone="dark"
      aria-labelledby="switching-title"
      className="bg-espresso py-[88px] text-cream lg:py-[140px]"
    >
      <div className="wrap grid items-center gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-14">
        <div>
          <div className="leading-5">
            <SectionIndex index={content.index} label={content.label} tone="dark" className="leading-4" />
          </div>
          <h2 id="switching-title" className="mt-5 font-display text-display-s font-medium lg:text-display-l">
            {content.title[0]} <span className="sm:block">{content.title[1]}</span>
          </h2>
          <p className="mt-5 max-w-[480px] text-[17px] leading-[1.6] text-oat lg:text-lead">{content.lead}</p>

          <ul className="mt-8 border-b border-bark">
            {content.points.map((point) => (
              <li key={point.title} className="border-t border-bark py-5">
                <h3 className="text-[19px] leading-[1.2] font-semibold">{point.title}</h3>
                <p className="mt-1.5 text-[16px] leading-[1.6] text-tan">{point.body}</p>
              </li>
            ))}
          </ul>
        </div>

        <Panel
          screws
          screwInset={16}
          className="bg-[#17110E]! px-4 pt-10 pb-7 shadow-[inset_0_0_0_1px_#2C221C]! sm:px-8 sm:pt-12 lg:px-10 lg:pt-14 lg:pb-9"
        >
          <FallbackCable />
        </Panel>
      </div>
    </DotGrid>
  );
}
