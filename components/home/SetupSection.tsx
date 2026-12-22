import { home } from "@/content/home";
import { SectionIndex } from "@/components/ui/SectionIndex";
import { SetupSteps } from "./SetupSteps";

const { setup: content } = home;

/** 03 · Setup: heading left, lead right, four step cards. */
export function SetupSection() {
  return (
    <section
      id="setup"
      aria-labelledby="setup-title"
      className="border-t border-line bg-bone py-[88px] lg:py-[130px]"
    >
      <div className="wrap">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between lg:gap-[60px]">
          <div className="leading-5">
            <SectionIndex index={content.index} label={content.label} className="leading-4" />
            <h2 id="setup-title" className="mt-5 font-display text-display-s font-medium lg:text-display-l">
              {content.title}
            </h2>
          </div>
          <p className="max-w-[420px] text-[17px] leading-[1.6] text-cocoa lg:text-lead">{content.lead}</p>
        </div>
        <SetupSteps />
      </div>
    </section>
  );
}
