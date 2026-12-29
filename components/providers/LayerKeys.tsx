import { providerLayers, providerModules, providers } from "@/content/providers";
import { LayerIcon } from "@/components/ui/LayerIcon";

/** Five keys on an espresso strip, one per layer, that jump to it. */
export function LayerKeys() {
  return (
    <nav aria-label={providers.layerNavLabel} className="rounded-panel bg-espresso p-2.5 shadow-panel sm:p-3.5">
      <ul className="grid gap-2">
        {providerLayers.map((layer) => (
          <li key={layer.id}>
            <a
              href={`#${layer.id}`}
              className="group flex items-center gap-4 rounded-[16px] bg-roast px-4 py-3.5 text-cream shadow-[inset_0_1px_0_rgb(255_255_255/0.07),inset_0_-3px_0_rgb(0_0_0/0.35)] transition-[background-color,transform,box-shadow] duration-150 ease-out-soft hover:bg-bark active:translate-y-0.5 active:shadow-[inset_0_1px_0_rgb(255_255_255/0.07),inset_0_-1px_0_rgb(0_0_0/0.35)] sm:gap-5 sm:px-5 sm:py-[18px]"
            >
              <LayerIcon layer={layer.id} className="size-7 sm:size-8" />
              <span className="min-w-0">
                <span className="block font-display text-[21px] leading-[1.15] font-medium tracking-[-0.02em] sm:text-[25px]">{layer.name}</span>
                <span className="mt-1 block truncate text-[14px] leading-[1.35] text-tan sm:text-[15px]">
                  {providerModules
                    .filter((module) => module.layer === layer.id)
                    .map((module) => module.name)
                    .join(", ")}
                </span>
              </span>
              <svg aria-hidden="true" focusable="false" width="16" height="16" viewBox="0 0 16 16" className="ml-auto flex-none text-tan transition-transform duration-150 group-hover:translate-y-0.5">
                <path d="M8 2.5v11M3.5 9L8 13.5 12.5 9" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
