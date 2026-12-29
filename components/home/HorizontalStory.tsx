"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { home, type StoryLayer } from "@/content/home";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { cn } from "@/lib/cn";
import { useCountUp } from "@/lib/useCountUp";
import { Button } from "@/components/ui/Button";
import { DotNumber } from "@/components/ui/DotNumber";

const { story } = home;

const PINNED = "(min-width: 768px) and (prefers-reduced-motion: no-preference)";
const SWIPE = "(max-width: 767.98px) and (prefers-reduced-motion: no-preference)";

const chips = [story.intro.chip, ...story.layers.map((layer) => layer.name), story.outro.chip];
const LAST = chips.length - 1;

/** Scroll distance per panel, and the rest at the end before the pin lets go,
    in viewport heights. Must match the .story height in app/globals.css. */
const STEP_VH = 0.85;
const HOLD_VH = 0.4;
/** Share of the scroll range spent moving; the remainder is the rest. */
const TRAVEL = (LAST * STEP_VH) / (LAST * STEP_VH + HOLD_VH);

/** The render travels at 0.6x the speed of its panel. */
const PARALLAX = 0.6;

const toneClass: Record<StoryLayer["tone"], string> = {
  espresso: "bg-espresso text-cream",
  cream: "bg-cream text-espresso",
  signal: "bg-signal text-espresso",
};

/** A nudge of this much of a panel carries on to the next one; less settles
    back. One mouse wheel notch is enough. */
const NUDGE = 0.1;

/** Quiet time that ends a scroll gesture. */
const IDLE_MS = 180;

/** Panel to settle on from track position `at`, moving in `direction`. */
function settleTarget(at: number, direction: number) {
  const target = direction < 0 ? Math.floor(at + NUDGE) : Math.ceil(at - NUDGE);
  return Math.min(LAST, Math.max(0, target));
}

const clamp01 = (n: number) => Math.min(1, Math.max(0, n));

/** Words of a caller's sentence, each arriving as a burst of waveform. */
function HeardTranscript({ text }: { text: string }) {
  const heights = [45, 80, 60, 100, 70, 90, 50, 75];
  return (
    <p className="mt-6 flex flex-wrap gap-x-[0.3em] gap-y-1 border-l-2 border-signal pl-4 text-[19px] leading-[1.6] font-medium lg:text-[22px]">
      <span className="sr-only">{text}</span>
      {text.split(" ").map((word, w) => (
        <span key={w} aria-hidden="true" className="relative" style={{ "--w": w } as CSSProperties}>
          <span className="heard-word">{word}</span>
          <span className="heard-wave absolute inset-0 flex items-center justify-between motion-reduce:hidden">
            {Array.from({ length: Math.max(2, Math.round(word.length * 1.4)) }, (_, b) => (
              <span
                key={b}
                className="w-[3px] rounded-full bg-ember"
                style={{ "--b": b, "--h": `${heights[(b + w * 3) % heights.length]}%` } as CSSProperties}
              />
            ))}
          </span>
        </span>
      ))}
    </p>
  );
}

function LayerPanel({ layer, loading }: { layer: StoryLayer; loading: "eager" | "lazy" }) {
  return (
    <div className="mx-auto flex h-full w-full max-w-[2000px] flex-col-reverse justify-end px-6 pt-4 pb-9 md:flex-row md:items-center md:justify-between md:px-[5vw] md:py-0">
      <div data-story-copy className="relative z-10 md:w-[42%] md:pb-[72px]">
        <DotNumber
          as="p"
          value={layer.number}
          className="text-[88px] tracking-[-0.06em] md:text-[min(15vw,27vh)]"
        />
        <h3 className="mt-3 font-display text-[40px] leading-none font-medium tracking-[-0.035em] md:mt-[2vh] md:text-[min(5.6vw,84px)]">
          {layer.name}
        </h3>
        <p className="mt-4 max-w-[480px] text-pretty text-[19px] leading-[1.4] font-medium md:mt-[2.4vh] lg:text-[24px]">
          {layer.title}
        </p>
        {layer.body && (
          <p
            className={cn(
              "mt-2 max-w-[460px] text-balance text-[17px] leading-[1.6] lg:text-lead",
              layer.tone === "espresso" && "text-oat",
              layer.tone === "cream" && "text-cocoa",
            )}
          >
            {layer.body}
          </p>
        )}
        {layer.transcript && <HeardTranscript text={layer.transcript} />}
        <ul className="mt-6 flex flex-wrap gap-2 md:mt-[3vh]">
          {layer.providers.map((name) => (
            <li
              key={name}
              className={cn(
                "rounded-[10px] px-3 py-1.5 text-[15px] leading-[1.4] font-medium",
                layer.tone === "espresso" && "bg-bark text-cream",
                layer.tone === "cream" && "bg-sand text-espresso",
                layer.tone === "signal" && "bg-espresso text-cream",
              )}
            >
              {name}
            </li>
          ))}
        </ul>
      </div>
      <div data-story-art className="story-art -mr-6 w-full max-w-[350px] self-end md:-mr-[5vw] md:w-[min(50vw,84vh)] md:max-w-none md:flex-none md:self-auto">
        <Image
          src={layer.src}
          alt={layer.alt}
          width={1400}
          height={1400}
          loading={loading}
          className="story-art-fade cart-float -my-[14%] block h-auto w-full md:my-0"
        />
      </div>
    </div>
  );
}

/** The outro total: counts up the first time its panel arrives. */
function StoryTotal({ arrived, armed }: { arrived: boolean; armed: boolean }) {
  const { value, unit } = story.outro.total;
  const reduced = useReducedMotion();
  const [run, setRun] = useState(false);
  if (arrived && !run) setRun(true);
  const t = useCountUp(run && !reduced, 1100);
  const shown = !armed || reduced ? value : String(Math.round(Number(value) * t));

  return (
    <p className="text-[min(38vw,168px)] text-signal md:text-[min(38vw,66vh)]">
      <span className="sr-only">
        {value} {unit}
      </span>
      <span aria-hidden="true" className="flex items-baseline gap-[0.02em]">
        {/* The final value holds the width, so the unit stays put while counting. */}
        <span className="relative">
          <DotNumber value={value} className="invisible tracking-[-0.06em] md:leading-[0.8]" />
          <DotNumber value={shown} className="absolute right-0 bottom-0 tracking-[-0.06em] md:leading-[0.8]" />
        </span>
        <DotNumber value={unit} className="text-[0.4em] tracking-[-0.06em]" />
      </span>
    </p>
  );
}

/**
 * "One call. Five cartridges.": a pinned horizontal scroll through the five
 * layers of a call. CSS (.story in app/globals.css) picks the layout; this
 * component moves the track (desktop) and keeps the progress keys in sync.
 */
export function HorizontalStory() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const keysRef = useRef<HTMLUListElement>(null);
  const [active, setActive] = useState(0);
  const [near, setNear] = useState(false);

  // Load the renders and GSAP one viewport before the section arrives. Native
  // lazy loading cannot see panels that wait off to the side. The section starts
  // just below the fold and stands still until the page scrolls, so wait for the
  // first scroll and keep this work out of the page load.
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setNear(true);
        observer.disconnect();
      },
      { rootMargin: "100% 0px" },
    );
    const start = () => observer.observe(section);
    if (window.scrollY > 0) start();
    else window.addEventListener("scroll", start, { once: true, passive: true });
    return () => {
      window.removeEventListener("scroll", start);
      observer.disconnect();
    };
  }, []);

  const goTo = useCallback((index: number) => {
    const section = sectionRef.current;
    const track = trackRef.current;
    if (!section || !track) return;
    if (window.matchMedia(PINNED).matches) {
      const range = section.offsetHeight - window.innerHeight;
      const top = section.getBoundingClientRect().top + window.scrollY;
      window.scrollTo({ top: top + (index / LAST) * TRAVEL * range, behavior: "smooth" });
    } else if (window.matchMedia(SWIPE).matches) {
      track.scrollTo({ left: index * (track.firstElementChild?.clientWidth ?? 0), behavior: "smooth" });
    }
  }, []);

  // Desktop: scroll progress drives the track, smoothed by GSAP.
  useEffect(() => {
    if (!near) return;
    let cancelled = false;
    let revert: (() => void) | undefined;

    void Promise.all([import("gsap"), import("gsap/ScrollTrigger")]).then(([{ gsap }, { ScrollTrigger }]) => {
      const section = sectionRef.current;
      const track = trackRef.current;
      if (cancelled || !section || !track) return;
      gsap.registerPlugin(ScrollTrigger);

      const mm = gsap.matchMedia();
      mm.add(PINNED, () => {
        const panels = Array.from(track.children, (panel) => ({
          art: panel.querySelector<HTMLElement>("[data-story-art]"),
          copy: panel.querySelector<HTMLElement>("[data-story-copy]"),
        }));
        const state = { x: 0 };

        const render = () => {
          track.style.transform = `translate3d(${-state.x * 100}%, 0, 0)`;
          panels.forEach(({ art, copy }, i) => {
            // Panels still to the right of centre: 0 to 1. Passed: 0 to -1.
            const offset = Math.min(1, Math.max(-1, i - state.x));
            if (art) {
              art.style.transform = `translate3d(${-offset * (1 - PARALLAX) * track.clientWidth}px, 0, 0) rotate(${offset * 5}deg)`;
            }
            // The render leads its panel in, so the copy waits until it has cleared.
            if (copy) copy.style.opacity = String(i === 0 ? 1 : clamp01((0.5 - offset) / 0.32));
          });
          setActive(Math.round(state.x));
        };

        const timeline = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: "bottom bottom",
            scrub: 1,
            invalidateOnRefresh: true,
            onRefresh: render,
          },
        });
        timeline
          .to(state, { x: LAST, duration: TRAVEL, onUpdate: render })
          .to({}, { duration: 1 - TRAVEL });
        render();

        // Snap: when scrolling ends between two panels, glide on to the next
        // one. ScrollTrigger's own snap ignores scrolls from around its start-up,
        // which left slow loads and reloads resting between panels.
        let restY = window.scrollY;
        let timer = 0;
        const settle = () => {
          const direction = Math.sign(window.scrollY - restY);
          restY = window.scrollY;
          // Read the page itself: ScrollTrigger's progress can lag right after load.
          const progress = -section.getBoundingClientRect().top / (section.offsetHeight - window.innerHeight);
          if (progress <= 0 || progress >= TRAVEL) return;
          const at = (progress / TRAVEL) * LAST;
          const target = settleTarget(at, direction);
          if (Math.abs(at - target) > 0.005) goTo(target);
        };
        const schedule = () => {
          window.clearTimeout(timer);
          timer = window.setTimeout(settle, IDLE_MS);
        };
        const hasScrollEnd = "onscrollend" in window;
        const onScroll = () => (hasScrollEnd ? window.clearTimeout(timer) : schedule());
        window.addEventListener("scroll", onScroll, { passive: true });
        window.addEventListener("scrollend", schedule);
        // scrollend can fire between the steps of one trackpad gesture.
        window.addEventListener("wheel", schedule, { passive: true });
        schedule();

        return () => {
          window.clearTimeout(timer);
          window.removeEventListener("scroll", onScroll);
          window.removeEventListener("scrollend", schedule);
          window.removeEventListener("wheel", schedule);
          track.style.transform = "";
          panels.forEach(({ art, copy }) => {
            if (art) art.style.transform = "";
            if (copy) copy.style.opacity = "";
          });
        };
      });
      revert = () => mm.revert();
    });

    return () => {
      cancelled = true;
      revert?.();
    };
  }, [near, goTo]);

  // Mobile: the browser scrolls the track; follow it.
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      if (!window.matchMedia(SWIPE).matches) return;
      const width = track.firstElementChild?.clientWidth || 1;
      setActive(Math.min(LAST, Math.round(track.scrollLeft / width)));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    track.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      track.removeEventListener("scroll", onScroll);
    };
  }, []);

  // Keep the active key visible when the row of keys itself scrolls.
  useEffect(() => {
    const keys = keysRef.current;
    const key = keys?.children[active] as HTMLElement | undefined;
    if (!keys || !key || keys.scrollWidth <= keys.clientWidth) return;
    keys.scrollTo({ left: key.offsetLeft - (keys.clientWidth - key.offsetWidth) / 2, behavior: "smooth" });
  }, [active]);

  const loading = near ? "eager" : "lazy";

  const panel = (index: number, className: string, children: ReactNode) => (
    <div key={index} data-active={index === active} className={cn("story-panel", className)}>
      {children}
    </div>
  );

  return (
    <section ref={sectionRef} id="story" aria-labelledby="story-title" data-ready={near || undefined} className="story bg-espresso">
      <div className="story-viewport">
        <div ref={trackRef} className="story-track">
          {panel(
            0,
            toneClass.cream,
            <div className="mx-auto flex h-full w-full max-w-[1600px] flex-col justify-center gap-6 px-6 pt-14 pb-9 md:flex-row md:items-center md:justify-between md:gap-0 md:px-[5vw] md:py-0">
              <div data-story-copy className="relative z-10 md:w-[36%] md:flex-none md:pb-[72px]">
                <h2
                  id="story-title"
                  className="font-display text-display-m font-medium md:text-[min(5.2vw,92px)] md:leading-[0.96] md:whitespace-nowrap"
                >
                  {story.intro.title.map((line) => (
                    <span key={line} className="block">
                      {line}{" "}
                    </span>
                  ))}
                </h2>
                <p className="mt-5 max-w-[430px] text-[17px] leading-[1.6] text-cocoa md:mt-7 lg:text-lead">
                  {story.intro.lead}
                </p>
              </div>
              <div data-story-art className="story-art relative max-md:-mx-6 md:-mr-[8vw] md:w-[60vw] md:max-w-[1080px] md:flex-none">
                <Image
                  src={story.intro.src}
                  alt={story.intro.alt}
                  width={2400}
                  height={1600}
                  loading={loading}
                  className="base-rest block h-auto w-full"
                />
                <Image
                  src={story.intro.src}
                  alt=""
                  width={2400}
                  height={1600}
                  loading={loading}
                  className="base-llm absolute inset-0 block h-auto w-full"
                />
              </div>
            </div>,
          )}

          {story.layers.map((layer, i) =>
            panel(i + 1, toneClass[layer.tone], <LayerPanel layer={layer} loading={loading} />),
          )}

          {panel(
            LAST,
            toneClass.espresso,
            <div
              data-story-copy
              className="mx-auto flex h-full w-full max-w-[1600px] flex-col justify-center px-6 py-14 md:px-[5vw] md:pt-0 md:pb-[96px]"
            >
              <StoryTotal arrived={active === LAST} armed={near} />
              <div className="mt-8 flex flex-col items-start gap-7 md:mt-[6vh] md:flex-row md:items-center md:justify-between">
                <p className="font-display text-[28px] leading-[1.1] font-medium tracking-[-0.03em] md:text-[min(3.4vw,52px)]">
                  {story.outro.line}
                </p>
                <Button href={story.outro.cta.href} onFocus={() => active !== LAST && goTo(LAST)}>
                  {story.outro.cta.label}
                </Button>
              </div>
            </div>,
          )}
        </div>

        <nav aria-label={story.progressLabel} className="story-progress z-20 max-md:px-3 max-md:py-4">
          <ul
            ref={keysRef}
            className="relative mx-auto flex w-fit max-w-full gap-1.5 overflow-x-auto rounded-[18px] bg-espresso p-1.5 [scrollbar-width:none] md:shadow-[inset_0_0_0_1px_rgb(255_255_255/0.1),0_18px_36px_-18px_rgb(30_22_18/0.7)]"
          >
            {chips.map((label, i) => (
              <li key={label} className="flex-none">
                <button
                  type="button"
                  className="story-key"
                  aria-current={i === active ? "step" : undefined}
                  onClick={() => goTo(i)}
                >
                  {label}
                </button>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </section>
  );
}
