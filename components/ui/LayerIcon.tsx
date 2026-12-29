import Image from "next/image";
import type { ProviderLayer } from "@/content/providers";
import { cn } from "@/lib/cn";

/** The original opsode.com layer icons, drawn in signal orange. */
export const layerIcons: Record<ProviderLayer, { file: string; width: number; height: number }> = {
  sip: { file: "icon-sip-trunk.svg", width: 33, height: 33 },
  stt: { file: "icon-mic.svg", width: 21, height: 29 },
  llm: { file: "icon-llm.svg", width: 29, height: 30 },
  tts: { file: "icon-audio.svg", width: 27, height: 27 },
  storage: { file: "icon-architecture.svg", width: 36, height: 35 },
};

/**
 * Icon for a call layer. Decorative: the layer's name sits next to it. Size the
 * square it is centred in with className; ink prints it in black for signal
 * backgrounds, where the orange would disappear.
 */
export function LayerIcon({ layer, ink = false, className }: { layer: ProviderLayer; ink?: boolean; className?: string }) {
  const icon = layerIcons[layer];
  return (
    <span aria-hidden="true" className={cn("relative block flex-none", className ?? "size-6")}>
      <Image
        src={`/images/brand/${icon.file}`}
        alt=""
        width={icon.width}
        height={icon.height}
        className={cn("absolute inset-0 size-full object-contain object-left", ink && "brightness-0")}
      />
    </span>
  );
}
