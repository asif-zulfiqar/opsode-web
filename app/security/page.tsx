import type { Metadata } from "next";
import { security } from "@/content/security";
import { site } from "@/content/site";
import { Rack } from "@/components/home/Rack";
import { SecurityArticle } from "@/components/security/SecurityArticle";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbLd, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata(site.pages.security, security.description);

const { header } = security;

export default function SecurityPage() {
  return (
    <>
      <main>
        {/* Half words, half hardware: the front of the rack, close up. */}
        <header className="grid bg-cream lg:min-h-[max(680px,82svh)] lg:grid-cols-2">
          <div className="flex flex-col justify-end px-5 pt-[112px] pb-12 sm:pt-[140px] lg:py-[88px] lg:pr-14 lg:pl-[max(20px,50vw-620px)]">
            <h1 className="font-display text-display-m font-bold text-balance sm:text-[60px] sm:leading-[0.98] sm:tracking-[-0.045em] xl:text-[80px] xl:leading-[0.94]">
              <span className="block">{header.title.lead}</span> <span className="block text-ember">{header.title.accent}</span>
            </h1>
            <p className="mt-6 max-w-[540px] text-[17px] leading-[1.6] text-cocoa sm:mt-7 sm:text-lead">{header.subline}</p>
            <p className="mt-6 text-[15px] text-cocoa">
              {header.updated} {header.updatedDate}
            </p>
          </div>
          <div className="relative h-[360px] overflow-hidden bg-espresso sm:h-[460px] lg:h-auto">
            <div className="rack-close">
              <Rack loading="eager" />
            </div>
          </div>
        </header>
        <div className="bg-bone pt-12 lg:pt-[96px]">
          <SecurityArticle />
        </div>
      </main>
      <JsonLd data={breadcrumbLd(site.pages.security)} />
    </>
  );
}
