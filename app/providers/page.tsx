import type { Metadata } from "next";
import { providerLayers, providers } from "@/content/providers";
import { site } from "@/content/site";
import { LayerKeys } from "@/components/providers/LayerKeys";
import { LayerSection, type LayerTone } from "@/components/providers/LayerSection";
import { PageHero } from "@/components/site/PageHero";
import { Button } from "@/components/ui/Button";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbLd, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata(site.pages.providers, providers.description);

const { hero, missing } = providers;

/** One per layer, in order: no two neighbours match. */
const tones: LayerTone[] = ["espresso", "bone", "signal", "espresso", "cream"];

export default function ProvidersPage() {
  return (
    <>
      <main>
        <PageHero {...hero} visual={<LayerKeys />} columnsClassName="xl:grid-cols-[1fr_600px]" />
        {providerLayers.map((layer, i) => (
          <LayerSection key={layer.id} layer={layer} tone={tones[i % tones.length]} flip={i % 2 === 1} />
        ))}
        <section aria-labelledby="missing-title" className="bg-espresso py-[88px] text-cream lg:py-[120px]">
          <div className="wrap grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
            <div>
              <h2 id="missing-title" className="font-display text-display-m font-bold sm:text-display-l lg:text-[84px] lg:leading-[0.96]">
                {missing.title}
              </h2>
              <p className="mt-5 max-w-[560px] text-[17px] leading-[1.6] text-oat lg:mt-7 lg:text-lead">{missing.body}</p>
            </div>
            <Button href={missing.cta.href} className="max-sm:w-full">
              {missing.cta.label}
            </Button>
          </div>
        </section>
      </main>
      <JsonLd data={breadcrumbLd(site.pages.providers)} />
    </>
  );
}
