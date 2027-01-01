import type { Metadata } from "next";
import { byok } from "@/content/byok";
import { home } from "@/content/home";
import { site } from "@/content/site";
import { BillingSplit } from "@/components/byok/BillingSplit";
import { StepsSection } from "@/components/byok/StepsSection";
import { SwitchingSection } from "@/components/byok/SwitchingSection";
import { BaseUnit } from "@/components/home/BaseUnit";
import { ByokSection } from "@/components/home/ByokSection";
import { FaqSection } from "@/components/home/FaqSection";
import { FinalCta } from "@/components/home/FinalCta";
import { PageHero } from "@/components/site/PageHero";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbLd, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata(site.pages.byok, byok.description);

const { src, alt } = home.hero.image;

export default function ByokPage() {
  return (
    <>
      <main>
        <PageHero
          {...byok.hero}
          columnsClassName="xl:grid-cols-[480px_1fr]"
          visual={
            // The render has about 10% of empty margin on each side.
            <div className="relative -mx-[8%] -my-[6%] xl:-my-[12%] xl:-mr-[clamp(120px,50vw-540px,300px)] xl:-ml-[10%]">
              <BaseUnit src={src} alt={alt} loading="eager" />
            </div>
          }
        />
        <ByokSection />
        <StepsSection />
        <BillingSplit />
        <SwitchingSection />
        <FaqSection content={byok.faq} />
        <FinalCta />
      </main>
      <JsonLd data={breadcrumbLd(site.pages.byok)} />
    </>
  );
}
