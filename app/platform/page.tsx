import type { Metadata } from "next";
import { platform } from "@/content/platform";
import { site } from "@/content/site";
import { FinalCta } from "@/components/home/FinalCta";
import { MicIcon } from "@/components/home/MicIcon";
import { PlatformScreens } from "@/components/home/PlatformScreens";
import { ApiSection } from "@/components/platform/ApiSection";
import { Button } from "@/components/ui/Button";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbLd, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata(site.pages.platform, platform.description);

const { hero, features } = platform;

const screens = features.map(({ screen, lead, ...feature }) => ({ ...screen, ...feature, body: lead }));

export default function PlatformPage() {
  return (
    <>
      <main>
        {/* Type only: the screens that follow are the picture. */}
        <section aria-labelledby="page-title" className="bg-espresso pt-[128px] pb-16 text-cream lg:pt-[200px] lg:pb-[96px]">
          {/* The width of the screen stack below, so the two line up. */}
          <div className="mx-auto w-[calc(100%-40px)] max-w-[1840px] lg:w-[calc(100%-7vw)]">
            <h1 id="page-title" className="font-display text-[clamp(50px,11.6vw,212px)] leading-[0.9] font-bold tracking-[-0.045em]">
              <span className="block">{hero.title.lead}</span> <span className="block text-signal">{hero.title.accent}</span>
            </h1>
            <div className="mt-9 grid gap-8 lg:mt-14 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end">
              <p className="max-w-[560px] text-[17px] leading-[1.6] text-oat lg:text-lead">{hero.subline}</p>
              <div className="flex flex-wrap gap-3">
                <Button href={hero.primaryCta.href} className="max-sm:w-full">
                  <MicIcon />
                  {hero.primaryCta.label}
                </Button>
                <Button href={hero.secondaryCta.href} variant="ghost" tone="dark" className="max-sm:w-full">
                  {hero.secondaryCta.label}
                </Button>
              </div>
            </div>
          </div>
        </section>
        <section aria-labelledby="screens-title" className="bg-cream py-20 lg:py-0">
          <h2 id="screens-title" className="sr-only">
            {platform.screensTitle}
          </h2>
          <PlatformScreens screens={screens} fold />
        </section>
        <ApiSection />
        <FinalCta />
      </main>
      <JsonLd data={breadcrumbLd(site.pages.platform)} />
    </>
  );
}
