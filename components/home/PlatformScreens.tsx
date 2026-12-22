"use client";

import Image from "next/image";
import { useEffect, useId, useRef, useState, type KeyboardEvent } from "react";
import { home } from "@/content/home";
import { cn } from "@/lib/cn";
import { ProductFrame, productScreenSizes } from "@/components/ui/ProductFrame";

const { platform: content } = home;
const { screens } = content;
const ADVANCE_MS = 6000;
const initialIndex = Math.max(
  0,
  screens.findIndex((s) => s.id === content.defaultScreen),
);

/**
 * Segmented switch over the four product screens. Crossfades 250ms and
 * auto-advances every 6s while in view, until the visitor picks a screen.
 * Pauses on hover or focus; never auto-advances under reduced motion.
 */
export function PlatformScreens() {
  const uid = useId();
  const rootRef = useRef<HTMLDivElement>(null);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const [active, setActive] = useState(initialIndex);
  const [stopped, setStopped] = useState(false);
  const [paused, setPaused] = useState(false);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const node = rootRef.current;
    if (!node) return;
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), {
      threshold: 0.25,
    });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (stopped || paused || !inView) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setTimeout(() => setActive((i) => (i + 1) % screens.length), ADVANCE_MS);
    return () => window.clearTimeout(timer);
  }, [active, stopped, paused, inView]);

  const choose = (index: number, focus = false) => {
    setActive(index);
    setStopped(true);
    if (focus) tabRefs.current[index]?.focus();
  };

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const last = screens.length - 1;
    const next =
      event.key === "ArrowRight"
        ? active === last ? 0 : active + 1
        : event.key === "ArrowLeft"
          ? active === 0 ? last : active - 1
          : event.key === "Home"
            ? 0
            : event.key === "End"
              ? last
              : null;
    if (next === null) return;
    event.preventDefault();
    choose(next, true);
  };

  const tabId = (id: string) => `${uid}-tab-${id}`;
  const panelId = `${uid}-panel`;

  return (
    <div
      ref={rootRef}
      onPointerEnter={() => setPaused(true)}
      onPointerLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setPaused(false);
      }}
    >
      <div className="wrap text-center">
        <div
          role="tablist"
          aria-label={content.switchLabel}
          onKeyDown={onKeyDown}
          className="mt-8 inline-flex gap-1 rounded-key bg-espresso p-[5px] lg:mt-9"
        >
          {screens.map((screen, i) => {
            const selected = i === active;
            return (
              <button
                key={screen.id}
                ref={(el) => {
                  tabRefs.current[i] = el;
                }}
                type="button"
                role="tab"
                id={tabId(screen.id)}
                aria-selected={selected}
                aria-controls={panelId}
                tabIndex={selected ? 0 : -1}
                onClick={() => choose(i)}
                className={cn(
                  "cursor-pointer rounded-[10px] px-3.5 py-[11px] text-[14px] leading-[1.25] transition-colors duration-200 sm:px-5 sm:text-[15px]",
                  selected
                    ? "bg-signal font-semibold text-espresso"
                    : "text-oat hover:bg-bark/60 hover:text-cream",
                )}
              >
                {screen.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-10 px-5 lg:mt-12">
        <ProductFrame className="max-sm:mx-0 max-sm:w-[640px] max-sm:max-w-none">
          <div
            role="tabpanel"
            id={panelId}
            aria-labelledby={tabId(screens[active].id)}
            className="absolute inset-0"
          >
            {screens.map((screen, i) => (
              <div
                key={screen.id}
                aria-hidden={i !== active}
                className={cn(
                  "absolute inset-x-0 top-0 transition-opacity duration-250 ease-out",
                  i === active ? "opacity-100" : "opacity-0",
                )}
              >
                <Image
                  src={screen.src}
                  alt={screen.alt}
                  width={3200}
                  height={1760}
                  loading="lazy"
                  sizes={productScreenSizes}
                  className="block h-auto w-full"
                />
              </div>
            ))}
          </div>
        </ProductFrame>
      </div>
    </div>
  );
}
