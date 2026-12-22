import type { Metadata } from "next";
import { platform } from "@/content/platform";
import { site } from "@/content/site";
import { FinalCta } from "@/components/home/FinalCta";
import { LiveConsole } from "@/components/home/LiveConsole";
import { ApiSection } from "@/components/platform/ApiSection";
import { FeatureSection } from "@/components/platform/FeatureSection";
import { PageHero } from "@/components/site/PageHero";

export const metadata: Metadata = { title: site.pages.platform, description: platform.description };

const { hero, features } = platform;

export default function PlatformPage() {
  return (
    <main>
      <PageHero
        tone="dark"
        badge={hero.badge}
        title={hero.title}
        subline={hero.subline}
        primaryCta={{ ...hero.primaryCta, mic: true }}
        secondaryCta={hero.secondaryCta}
        stats={hero.stats}
        visual={
          // On espresso the panel needs a bark edge and a deeper shadow to lift off the page.
          <LiveConsole className="w-full shadow-[inset_0_1px_0_rgb(255_255_255/0.06),0_0_0_1px_var(--color-bark),0_40px_80px_-30px_rgb(0_0_0/0.75)]! max-xl:max-w-[640px]" />
        }
      />
      {features.map((feature, i) => (
        <FeatureSection
          key={feature.id}
          feature={feature}
          flip={i % 2 === 1}
          surface={i % 2 === 1 ? "bone" : "cream"}
        />
      ))}
      <ApiSection />
      <FinalCta />
    </main>
  );
}
