"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import type { PlatformScreen } from "@/content/home";
import { cn } from "@/lib/cn";

export type StackScreen = PlatformScreen & {
  /** Short facts under the body. */
  points?: string[];
};

/** Must match the pinned query of .stack in app/globals.css. */
const PINNED =
  "(min-width: 1024px) and (min-height: 600px) and (prefers-reduced-motion: no-preference)";

/** Scroll distances in viewport heights: each screen rests, then the next one
    slides over it. n rests + n - 1 slides + the viewport itself is the .stack height in CSS. */
const REST = 0.3;
const SLIDE = 0.75;

/** A covered screen shrinks to this and darkens by this much. */
const COVERED_SCALE = 0.94;
const COVERED_SHADE = 0.45;
/** Each screen lands this much lower, so the one behind shows its top edge. */
const LEDGE = 18;

const clamp01 = (n: number) => Math.min(1, Math.max(0, n));

/**
 * Text blocks and product screens. Wide windows pin them and stack the screens
 * with the scroll; CSS lays everything else out as a plain list. fold keeps
 * only the current block open, for longer titles and text (/platform).
 */
export function PlatformScreens({ screens, fold = false }: { screens: StackScreen[]; fold?: boolean }) {
  const rootRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [near, setNear] = useState(false);

  // Screens wait below the window until they slide in, too late for native lazy
  // loading. Load them all one viewport before the section arrives.
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setNear(true);
        observer.disconnect();
      },
      { rootMargin: "100% 0px" },
    );
    observer.observe(root);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const pinned = window.matchMedia(PINNED);
    const items = Array.from(root.querySelectorAll<HTMLElement>("[data-stack-item]"), (item) => ({
      screen: item.querySelector<HTMLElement>(".stack-screen")!,
      shade: item.querySelector<HTMLElement>(".stack-shade")!,
      fill: item.querySelector<HTMLElement>(".stack-rail > span")!,
    }));
    let frame = 0;

    const render = () => {
      frame = 0;
      const vh = window.innerHeight;
      const at = -root.getBoundingClientRect().top / vh;
      // How far screen i has slid in: 0 below the fold, 1 in place.
      const arrived = items.map((_, i) => (i === 0 ? 1 : clamp01((at - i * REST - (i - 1) * SLIDE) / SLIDE)));

      items.forEach(({ screen, shade, fill }, i) => {
        const covered = arrived.slice(i + 1).reduce((sum, n) => sum + n, 0);
        const y = i * LEDGE - ((items.length - 1) * LEDGE) / 2 + (1 - arrived[i]) * vh;
        screen.style.transform = `translate3d(0, ${y}px, 0) scale(${COVERED_SCALE ** covered})`;
        shade.style.opacity = String(Math.min(1, covered) * COVERED_SHADE);
        const start = i * (REST + SLIDE) - (i > 0 ? SLIDE / 2 : 0);
        const end = (i + 1) * (REST + SLIDE) - (i < items.length - 1 ? SLIDE / 2 : SLIDE);
        fill.style.transform = `scaleY(${clamp01((at - start) / (end - start))})`;
      });
      setActive(arrived.filter((n) => n >= 0.5).length - 1);
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(render);
    };
    const clear = () => {
      cancelAnimationFrame(frame);
      frame = 0;
      items.forEach(({ screen, shade, fill }) => {
        screen.style.transform = "";
        shade.style.opacity = "";
        fill.style.transform = "";
      });
    };
    const start = () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      if (!pinned.matches) return clear();
      window.addEventListener("scroll", schedule, { passive: true });
      window.addEventListener("resize", schedule);
      schedule();
    };

    start();
    pinned.addEventListener("change", start);
    return () => {
      pinned.removeEventListener("change", start);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      clear();
    };
  }, []);

  return (
    <div ref={rootRef} className="stack" style={{ "--n": screens.length } as CSSProperties}>
      <div className="stack-viewport">
        <div className="stack-list mx-auto w-[calc(100%-40px)] max-w-[1840px] lg:w-[calc(100%-7vw)]">
          {screens.map((screen, i) => (
            <div key={screen.id} data-stack-item data-active={i === active} className="stack-item">
              <div
                className="stack-screen"
                style={{ "--crop-width": screen.crop.width, "--crop-left": screen.crop.left } as CSSProperties}
              >
                {/* Decoded with the frame: async decoding slides in an empty screen first. */}
                <Image
                  src={screen.src}
                  alt={screen.alt}
                  width={3200}
                  height={1760}
                  loading={near ? "eager" : "lazy"}
                  decoding="sync"
                />
                <span aria-hidden="true" className="stack-shade" />
              </div>
              <div className={cn("stack-copy", fold && "max-md:order-first")}>
                <span aria-hidden="true" className="stack-rail">
                  <span />
                </span>
                <h3
                  className={cn(
                    "font-display text-[40px] leading-none font-medium tracking-[-0.035em]",
                    fold ? "text-balance lg:text-[clamp(30px,2.7vw,44px)]" : "lg:text-[clamp(40px,4.5vw,76px)]",
                  )}
                >
                  {screen.title}
                </h3>
                {fold ? (
                  <div className="stack-fold">
                    <div className="min-h-0 overflow-hidden">
                      <p className="mt-3 max-w-[440px] text-[17px] leading-[1.55] text-pretty text-cocoa">{screen.body}</p>
                      <ul className="mt-4 max-w-[440px] text-[16px] leading-[1.45] font-medium">
                        {screen.points?.map((point) => (
                          <li key={point} className="border-t border-line py-2.5">
                            {point}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                ) : (
                  <p className="mt-3 max-w-[400px] text-[17px] leading-[1.55] text-pretty lg:mt-4">{screen.body}</p>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
