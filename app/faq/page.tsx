import type { Metadata } from "next";
import { faq } from "@/content/faq";
import { site } from "@/content/site";
import { FaqGroupNav } from "@/components/faq/FaqGroupNav";
import { FaqAccordion } from "@/components/home/FaqAccordion";
import { DocHeader } from "@/components/site/DocHeader";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbLd, faqLd, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata(site.pages.faq, faq.description);

const navGroups = faq.groups.map(({ id, label }) => ({ id, label }));

export default function FaqPage() {
  return (
    <>
      <main>
        <DocHeader title={faq.header.title} subline={faq.header.subline} />
        <div className="border-t border-line bg-bone">
          <div className="wrap grid grid-cols-[minmax(0,1fr)] pb-[88px] lg:grid-cols-[200px_minmax(0,1fr)] lg:gap-16 lg:pt-[72px] lg:pb-[130px] xl:grid-cols-[240px_minmax(0,1fr)] xl:gap-20">
            <FaqGroupNav label={faq.navLabel} groups={navGroups} />

            <div className="min-w-0 max-w-[860px]">
              {faq.groups.map((group, i) => (
                <section
                  key={group.id}
                  id={group.id}
                  aria-labelledby={`${group.id}-title`}
                  className="scroll-mt-[12px] pt-12 lg:scroll-mt-[30px] lg:pt-16 lg:first:pt-0"
                >
                  <h2
                    id={`${group.id}-title`}
                    className="mb-3 font-display text-[30px] leading-[1.05] font-bold tracking-[-0.045em] sm:text-[40px] lg:mb-4"
                  >
                    {group.title}
                  </h2>
                  <FaqAccordion items={group.items} initialOpen={i === 0 ? undefined : null} />
                </section>
              ))}
            </div>
          </div>
        </div>
      </main>
      <JsonLd data={breadcrumbLd(site.pages.faq)} />
      <JsonLd data={faqLd(faq.groups.flatMap((group) => group.items))} />
    </>
  );
}
