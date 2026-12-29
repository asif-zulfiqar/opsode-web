import Image from "next/image";
import { providerModules, type ProviderLayerInfo } from "@/content/providers";
import { cn } from "@/lib/cn";
import { LayerIcon } from "@/components/ui/LayerIcon";

export type LayerTone = "espresso" | "bone" | "cream" | "signal";

const tones: Record<LayerTone, { section: string; quiet: string; line: string }> = {
  espresso: { section: "bg-espresso text-cream", quiet: "text-oat", line: "border-bark" },
  bone: { section: "bg-bone text-espresso", quiet: "text-cocoa", line: "border-line" },
  cream: { section: "bg-cream text-espresso", quiet: "text-cocoa", line: "border-line" },
  signal: { section: "bg-signal text-espresso", quiet: "text-espresso", line: "border-espresso/25" },
};

/** One category: its cartridge, its name, and the providers that plug into it. flip puts the cartridge on the right. */
export function LayerSection({ layer, tone, flip }: { layer: ProviderLayerInfo; tone: LayerTone; flip: boolean }) {
  const t = tones[tone];
  const titleId = `${layer.id}-title`;

  return (
    <section id={layer.id} aria-labelledby={titleId} className={cn("overflow-hidden", t.section)}>
      <div
        className={cn(
          "wrap grid items-center gap-x-16 pb-14 lg:py-10",
          flip ? "lg:grid-cols-[minmax(0,1fr)_minmax(0,600px)]" : "lg:grid-cols-[minmax(0,600px)_minmax(0,1fr)]",
        )}
      >
        <Image
          src={layer.render.src}
          alt={layer.render.alt}
          width={1400}
          height={1400}
          loading="lazy"
          className={cn(
            "layer-cart cart-float -my-[8%] block h-auto w-full max-w-[420px] lg:-my-[10%] lg:max-w-none",
            flip ? "lg:order-last lg:translate-x-6" : "lg:-translate-x-10",
          )}
        />
        <div>
          <LayerIcon layer={layer.id} ink={tone === "signal"} className="size-10 lg:size-12" />
          <h2 id={titleId} className="mt-4 font-display text-display-m font-medium lg:mt-5 lg:text-[72px] lg:leading-[0.96]">
            {layer.name}
          </h2>
          <p className={cn("mt-4 max-w-[460px] text-[17px] leading-[1.55] text-balance lg:text-lead", t.quiet)}>{layer.body}</p>
          <ul className={cn("mt-7 border-b lg:mt-9", t.line)}>
            {providerModules
              .filter((module) => module.layer === layer.id)
              .map((module) => (
                <li key={module.id} className={cn("flex items-baseline justify-between gap-5 border-t py-4", t.line)}>
                  <h3 className="text-[21px] leading-tight font-semibold lg:text-[24px]">{module.name}</h3>
                  <p className={cn("text-right text-[15px] leading-tight lg:text-[16px]", t.quiet)}>{module.detail}</p>
                </li>
              ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
