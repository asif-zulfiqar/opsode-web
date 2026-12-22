"use client";

import { useState } from "react";
import { providerLayers, providerModules, providers, type ProviderLayer } from "@/content/providers";
import { cn } from "@/lib/cn";
import { Button } from "@/components/ui/Button";
import { Led } from "@/components/ui/Led";

const { directory: content, missing } = providers;

type Filter = ProviderLayer | "all";

const filters: { id: Filter; label: string; count: number }[] = [
  { id: "all", label: content.allLabel, count: providerModules.length },
  ...providerLayers.map((layer) => ({
    id: layer.id,
    label: layer.label,
    count: providerModules.filter((m) => m.layer === layer.id).length,
  })),
];

const layerById = Object.fromEntries(providerLayers.map((l) => [l.id, l]));

/*
 * The "Don't see yours?" slot fills the rest of the grid's last row: the
 * columns left over after the modules shown, or a full row when none are.
 * Written out in full so Tailwind sees every class.
 */
const smSpan = ["sm:col-span-2", "sm:col-span-1"] as const;
const lgSpan = ["lg:col-span-3", "lg:col-span-2", "lg:col-span-1"] as const;

/**
 * Latching hardware key: raised with an unlit LED when off, pressed in with a
 * lit LED when on.
 */
function ToggleKey({
  label,
  count,
  pressed,
  onPress,
}: {
  label: string;
  count: number;
  pressed: boolean;
  onPress: () => void;
}) {
  return (
    <button
      type="button"
      aria-pressed={pressed}
      onClick={onPress}
      className={cn(
        "flex h-12 flex-none cursor-pointer items-center gap-2.5 rounded-[12px] pr-4 pl-3.5 text-[15px] font-semibold transition-[background-color,box-shadow,color,transform] duration-150 ease-out-soft",
        pressed
          ? "translate-y-px bg-[#120D0A] text-cream shadow-[inset_0_2px_3px_rgb(0_0_0/0.55),inset_0_0_0_1px_var(--color-bark)]"
          : "bg-roast text-oat shadow-[inset_0_1px_0_rgb(255_255_255/0.07),inset_0_-3px_0_rgb(0_0_0/0.35),inset_0_0_0_1px_var(--color-bark)] hover:-translate-y-px hover:text-cream",
      )}
    >
      <Led tone={pressed ? "signal" : "off"} size={7} />
      {label}
      <span className="font-mono text-[11.5px] font-normal text-tan">{count}</span>
    </button>
  );
}

/** Module jack, top right of each card: plugged in, so lit. */
function Jack() {
  return (
    <svg aria-hidden="true" focusable="false" width="22" height="22" viewBox="0 0 22 22" className="absolute top-5 right-5 sm:top-6 sm:right-6">
      <circle cx="11" cy="11" r="9.5" fill="#120D0A" stroke="var(--color-signal)" strokeWidth="2" />
      <circle cx="11" cy="11" r="4" fill="var(--color-signal)" />
    </svg>
  );
}

/** Empty jack: nothing plugged in yet. */
function EmptyJack() {
  return (
    <svg aria-hidden="true" focusable="false" width="44" height="44" viewBox="0 0 44 44" className="flex-none">
      <circle cx="22" cy="22" r="20" fill="#120D0A" stroke="var(--color-socket)" strokeWidth="2" />
      <circle cx="22" cy="22" r="8" fill="none" stroke="var(--color-bark)" strokeWidth="2" />
    </svg>
  );
}

/** Layer filter keys, the grid of provider modules, and the open slot. */
export function ProviderDirectory() {
  const [filter, setFilter] = useState<Filter>("all");
  const shown = filter === "all" ? providerModules : providerModules.filter((m) => m.layer === filter);

  return (
    <>
      {/* Recessed tray; scrolls sideways on small screens */}
      <div className="-mx-5 mt-10 overflow-x-auto [scrollbar-width:none] sm:mx-0 lg:mt-14 [&::-webkit-scrollbar]:hidden">
        <div className="flex w-max px-5 sm:px-0">
          <div
            role="group"
            aria-label={content.filterLabel}
            className="flex gap-2 rounded-[18px] bg-[#17110E] p-2 shadow-[inset_0_0_0_1px_#2C221C,inset_0_2px_6px_rgb(0_0_0/0.4)]"
          >
            {filters.map((f) => (
              <ToggleKey
                key={f.id}
                label={f.label}
                count={f.count}
                pressed={filter === f.id}
                onPress={() => setFilter(f.id)}
              />
            ))}
          </div>
        </div>
      </div>
      <p className="sr-only" aria-live="polite">
        {content.showing(shown.length)}
      </p>

      <div className="mt-6 grid gap-[14px] sm:grid-cols-2 lg:mt-8 lg:grid-cols-3">
        <ul className="contents">
          {shown.map((module) => {
            const layer = layerById[module.layer];
            return (
              <li
                key={module.id}
                className="relative flex flex-col rounded-[22px] bg-roast p-5 shadow-[inset_0_1px_0_rgb(255_255_255/0.05),inset_0_0_0_1px_var(--color-bark)] sm:min-h-[210px] sm:p-7"
              >
                <Jack />
                <p className="flex items-center gap-2.5 pr-8 font-mono text-[11.5px] tracking-[0.06em] text-tan">
                  <Led size={7} />
                  <span>{layer.label.toUpperCase()}</span>
                  {layer.name !== layer.label && (
                    <>
                      <span aria-hidden="true">·</span>
                      <span>{layer.name}</span>
                    </>
                  )}
                </p>
                <h3 className="mt-4 text-[22px] leading-[1.15] font-semibold text-cream sm:mt-6 sm:text-[24px]">
                  {module.name}
                </h3>
                <p className="mt-1.5 mb-4 font-mono text-[13px] text-tan sm:mb-6">{module.detail}</p>
                <p className="mt-auto flex items-center gap-2 border-t border-bark pt-3.5 text-[14.5px] text-oat sm:pt-4">
                  <svg aria-hidden="true" focusable="false" width="14" height="14" viewBox="0 0 14 14" className="flex-none text-signal">
                    <path d="M2.5 7.4l3 3 6-6.6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  {content.connect}
                </p>
              </li>
            );
          })}
        </ul>

        {/* An open slot in the rack */}
        <aside
          aria-labelledby="missing-title"
          className={cn(
            "@container flex rounded-[22px] border-[1.5px] border-dashed border-umber p-6 sm:min-h-[210px] sm:p-7",
            smSpan[shown.length % 2],
            lgSpan[shown.length % 3],
          )}
        >
          <div className="flex w-full flex-col gap-5 @[560px]:flex-row @[560px]:items-center @[560px]:gap-6">
            <EmptyJack />
            <div className="min-w-0 flex-1">
              <h3 id="missing-title" className="font-display text-[28px] leading-[1.05] font-medium tracking-[-0.03em] text-cream">
                {missing.title}
              </h3>
              <p className="mt-2 max-w-[520px] text-[16px] leading-[1.6] text-tan">{missing.body}</p>
            </div>
            <Button href={missing.cta.href} className="w-full @[560px]:w-auto">
              {missing.cta.label}
            </Button>
          </div>
        </aside>
      </div>
    </>
  );
}
