import type { Metadata } from "next";
import { security } from "@/content/security";
import { site } from "@/content/site";
import { SecurityArticle } from "@/components/security/SecurityArticle";
import { DotGrid } from "@/components/ui/DotGrid";
import { Led } from "@/components/ui/Led";

export const metadata: Metadata = { title: site.pages.security, description: security.description };

const { header } = security;

export default function SecurityPage() {
  return (
    <main>
      {/* Calm long-form header: no visual and no keys, the diagram follows. */}
      <DotGrid as="header" className="pt-[104px] pb-12 sm:pt-[132px] lg:pt-[170px] lg:pb-[72px]">
        <div className="wrap">
          <p className="inline-flex items-center gap-2 rounded-full border border-line bg-bone px-3 py-2 font-mono text-[10.5px] leading-[1.3] tracking-[0.06em] text-cocoa uppercase sm:px-3.5 sm:text-label">
            <Led tone="live" />
            {header.badge}
          </p>
          <h1 className="mt-6 max-w-[820px] font-display text-display-m font-medium sm:mt-7 sm:text-[60px] sm:leading-[0.98] sm:tracking-[-0.035em] xl:text-display-xl">
            <span className="block">{header.title.lead}</span>{" "}
            <span className="block text-ember">{header.title.accent}</span>
          </h1>
          <p className="mt-6 max-w-[620px] text-[17px] leading-[1.6] text-cocoa sm:mt-7 sm:text-lead">{header.subline}</p>
          <p className="mt-6 font-mono text-[12px] tracking-[0.06em] text-cocoa uppercase">
            {header.updated} {header.updatedDate}
          </p>
        </div>
      </DotGrid>
      <div className="border-t border-line pt-12 lg:pt-[72px]">
        <SecurityArticle />
      </div>
    </main>
  );
}
