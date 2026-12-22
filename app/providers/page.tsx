import type { Metadata } from "next";
import { providers } from "@/content/providers";
import { site } from "@/content/site";
import { DirectorySection } from "@/components/providers/DirectorySection";
import { HeroRing } from "@/components/site/HeroRing";
import { PageHero } from "@/components/site/PageHero";

export const metadata: Metadata = { title: site.pages.providers, description: providers.description };

const { hero } = providers;

export default function ProvidersPage() {
  return (
    <main>
      <PageHero
        badge={hero.badge}
        title={hero.title}
        subline={hero.subline}
        primaryCta={hero.primaryCta}
        secondaryCta={hero.secondaryCta}
        stats={hero.stats}
        visual={<HeroRing />}
        columnsClassName="xl:grid-cols-[1fr_560px]"
      />
      <DirectorySection />
    </main>
  );
}
