import type { Metadata } from "next";
import { enterprise } from "@/content/enterprise";
import { site } from "@/content/site";
import { ContactSection } from "@/components/enterprise/ContactSection";
import { DeploymentSection } from "@/components/enterprise/DeploymentSection";
import { SupportSection } from "@/components/enterprise/SupportSection";
import { TermsSection } from "@/components/enterprise/TermsSection";
import { ReliabilitySection } from "@/components/home/ReliabilitySection";
import { HeroRing } from "@/components/site/HeroRing";
import { PageHero } from "@/components/site/PageHero";

export const metadata: Metadata = { title: site.pages.enterprise, description: enterprise.description };

const { hero } = enterprise;

export default function EnterprisePage() {
  return (
    <main>
      <PageHero
        tone="dark"
        badge={hero.badge}
        title={hero.title}
        subline={hero.subline}
        primaryCta={hero.primaryCta}
        secondaryCta={hero.secondaryCta}
        stats={hero.stats}
        visual={<HeroRing tone="dark" />}
        columnsClassName="xl:grid-cols-[1fr_560px]"
      />
      <DeploymentSection />
      <ReliabilitySection content={enterprise.reliability} />
      <SupportSection />
      <TermsSection />
      <ContactSection />
    </main>
  );
}
