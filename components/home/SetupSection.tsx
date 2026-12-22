import { home, type SetupStep } from "@/content/home";
import { SectionIndex } from "@/components/ui/SectionIndex";
import { SetupSteps } from "./SetupSteps";

export type SetupSectionContent = {
  index: string;
  label: string;
  title: string;
  lead: string;
  steps: SetupStep[];
};

/**
 * Numbered steps: heading left, lead right, four step cards. Defaults to the
 * homepage 03 · Setup section.
 */
export function SetupSection({
  content = home.setup,
  id = "setup",
}: {
  content?: SetupSectionContent;
  id?: string;
}) {
  const titleId = `${id}-title`;

  return (
    <section id={id} aria-labelledby={titleId} className="border-t border-line bg-bone py-[88px] lg:py-[130px]">
      <div className="wrap">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between lg:gap-[60px]">
          <div className="leading-5">
            <SectionIndex index={content.index} label={content.label} className="leading-4" />
            <h2 id={titleId} className="mt-5 font-display text-display-s font-medium lg:text-display-l">
              {content.title}
            </h2>
          </div>
          <p className="max-w-[420px] text-[17px] leading-[1.6] text-cocoa lg:text-lead">{content.lead}</p>
        </div>
        <SetupSteps steps={content.steps} />
      </div>
    </section>
  );
}
