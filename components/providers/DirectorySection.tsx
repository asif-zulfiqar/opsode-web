import { providers } from "@/content/providers";
import { DotGrid } from "@/components/ui/DotGrid";
import { SectionIndex } from "@/components/ui/SectionIndex";
import { ProviderDirectory } from "./ProviderDirectory";

const { directory: content } = providers;

/**
 * 01 · Provider modules: heading, layer filter keys, the module grid and an
 * open slot for providers that are not listed.
 */
export function DirectorySection() {
  return (
    <DotGrid
      as="section"
      id="directory"
      tone="dark"
      aria-labelledby="directory-title"
      className="bg-espresso py-[88px] text-cream lg:py-[130px]"
    >
      <div className="wrap">
        <div className="grid items-end gap-5 lg:grid-cols-2 lg:gap-[60px]">
          <div className="leading-5">
            <SectionIndex index={content.index} label={content.label} tone="dark" className="leading-4" />
            <h2 id="directory-title" className="mt-5 font-display text-display-s font-medium lg:text-display-l">
              {content.title}
            </h2>
          </div>
          <p className="max-w-[520px] text-[17px] leading-[1.6] text-oat lg:text-lead">{content.lead}</p>
        </div>

        <ProviderDirectory />
      </div>
    </DotGrid>
  );
}
