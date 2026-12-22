import { home } from "@/content/home";
import { DotGrid } from "@/components/ui/DotGrid";
import { SectionIndex } from "@/components/ui/SectionIndex";
import { PlatformScreens } from "./PlatformScreens";

const { platform: content } = home;

/** 02 · Platform: centred heading, screen switch, product screen in the sand frame. */
export function PlatformSection() {
  return (
    <DotGrid
      as="section"
      id="platform"
      aria-labelledby="platform-title"
      className="overflow-hidden pt-[88px] lg:pt-[140px]"
    >
      <div className="wrap text-center leading-5">
        <SectionIndex index={content.index} label={content.label} className="leading-4" />
        <h2 id="platform-title" className="mt-5 font-display text-display-s font-medium lg:text-display-l">
          {content.title}
        </h2>
        <p className="mx-auto mt-5 max-w-[620px] text-[17px] leading-[1.6] text-cocoa lg:text-lead">
          {content.lead}
        </p>
      </div>
      <PlatformScreens />
    </DotGrid>
  );
}
