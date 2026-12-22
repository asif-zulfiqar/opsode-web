import { home } from "@/content/home";
import { DotGrid } from "@/components/ui/DotGrid";
import { Panel } from "@/components/ui/Panel";
import { SectionIndex } from "@/components/ui/SectionIndex";
import { PatchBay } from "./PatchBay";

const { patchBay: content } = home;

/** 01 · Bring your own keys: heading, patch bay panel, three facts. */
export function ByokSection() {
  return (
    <DotGrid
      as="section"
      id="byok"
      tone="dark"
      aria-labelledby="byok-title"
      className="bg-espresso py-[88px] text-cream lg:py-[140px]"
    >
      <div className="wrap">
        <div className="grid items-end gap-5 lg:grid-cols-2 lg:gap-[60px]">
          <div className="leading-5">
            <SectionIndex index={content.index} label={content.label} tone="dark" className="leading-4" />
            <h2
              id="byok-title"
              className="mt-5 font-display text-display-s font-medium lg:text-display-l"
            >
              {content.title[0]} <span className="lg:block">{content.title[1]}</span>
            </h2>
          </div>
          <p className="text-[17px] leading-[1.6] text-oat lg:text-lead">{content.lead}</p>
        </div>

        <Panel
          screws
          screwInset={16}
          className="mt-10 bg-[#17110E]! px-4 pt-9 pb-7 shadow-[inset_0_0_0_1px_#2C221C]! sm:px-7 lg:mt-16 lg:px-11 lg:pt-10 lg:pb-11"
        >
          <PatchBay />
        </Panel>

        <ul className="mt-10 grid border-t border-bark md:grid-cols-3">
          {content.facts.map((fact) => (
            <li
              key={fact.title}
              className="border-bark pt-6 not-first:mt-6 not-first:border-t md:pt-7 md:not-first:mt-0 md:not-first:border-t-0 md:not-first:border-l md:first:pr-7 md:nth-2:px-7 md:last:pl-7"
            >
              <h3 className="text-[19px] leading-[1.2] font-semibold">{fact.title}</h3>
              <p className="mt-2 text-[16px] leading-[1.6] text-tan">{fact.body}</p>
            </li>
          ))}
        </ul>
      </div>
    </DotGrid>
  );
}
