import { platform } from "@/content/platform";
import { Button } from "@/components/ui/Button";
import { DotGrid } from "@/components/ui/DotGrid";
import { SectionIndex } from "@/components/ui/SectionIndex";
import { CodePanel } from "./CodePanel";

const { api: content } = platform;

/** 05 · REST API: text left, a create-call request in the espresso code panel right. */
export function ApiSection() {
  return (
    <DotGrid as="section" id="api" aria-labelledby="api-title" className="border-t border-line py-[88px] lg:py-[140px]">
      <div className="wrap grid items-center gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
        <div className="leading-5">
          <SectionIndex index={content.index} label={content.label} className="leading-4" />
          <h2
            id="api-title"
            className="mt-5 font-display text-display-s font-medium sm:text-[52px] sm:leading-none sm:tracking-[-0.035em]"
          >
            {content.title}
          </h2>
          <p className="mt-5 max-w-[500px] text-[17px] leading-[1.6] text-cocoa lg:text-lead">{content.lead}</p>
          <Button href={content.cta.href} variant="dark" className="mt-8 max-sm:w-full">
            {content.cta.label}
          </Button>
        </div>

        <CodePanel {...content.request} />
      </div>
    </DotGrid>
  );
}
