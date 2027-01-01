import type { Metadata } from "next";
import { enterprise } from "@/content/enterprise";
import { site } from "@/content/site";
import { ContactSection } from "@/components/enterprise/ContactSection";
import { DeploymentSection } from "@/components/enterprise/DeploymentSection";
import { SupportSection } from "@/components/enterprise/SupportSection";
import { TermsSection } from "@/components/enterprise/TermsSection";
import { Rack } from "@/components/home/Rack";
import { ReliabilitySection } from "@/components/home/ReliabilitySection";
import { PageHero } from "@/components/site/PageHero";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbLd, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata(site.pages.enterprise, enterprise.description);

const { hero } = enterprise;

export default function EnterprisePage() {
  return (
    <>
      <main>
        <PageHero
          {...hero}
          tone="dark"
          columnsClassName="xl:grid-cols-[500px_1fr]"
          visual={
            <Rack loading="eager" className="rack-hero -mr-[10%] -ml-[16%] -my-[8%] xl:-my-[14%] xl:mr-[calc(600px-50vw)] xl:-ml-[13%]" />
          }
        />
        <DeploymentSection />
        <ReliabilitySection content={enterprise.reliability} />
        <SupportSection />
        <TermsSection />
        <ContactSection />
      </main>
      <JsonLd data={breadcrumbLd(site.pages.enterprise)} />
    </>
  );
}
