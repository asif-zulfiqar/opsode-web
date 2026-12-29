"use client";

import { useLenis } from "lenis/react";
import Image from "next/image";
import { useCallback, useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { home, type StoryLayer } from "@/content/home";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { cn } from "@/lib/cn";
import { useCountUp } from "@/lib/useCountUp";
import { Button } from "@/components/ui/Button";
import { Numeral } from "@/components/ui/Numeral";

const { story, latency } = home;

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
    <div className="story-inner mx-auto flex h-full w-full max-w-[2000px] flex-col-reverse justify-end px-6 md:flex-row md:items-center md:justify-between md:px-[5vw]">
      <div data-story-copy className="relative z-10 md:w-[42%]">
        <Numeral
          as="p"
          value={layer.number}
          className="text-[88px] md:text-[min(12vw,21vh)]"
        />
        <h3 className="mt-3 font-display text-[40px] leading-none font-bold tracking-[-0.045em] md:mt-[2vh] md:text-[min(5.6vw,84px)]">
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
      <div data-story-art className="story-art -mr-6 w-full max-w-[350px] self-end md:-mr-[5vw] md:w-[min(50vw,100vh_-_176px)] md:max-w-none md:flex-none md:self-auto">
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

const partTone = ["bg-bark text-cream", "bg-signal text-espresso", "bg-sand text-espresso"];

/** The outro: one sample turn, counted up and split over the three layers. */
function StoryTotal({ arrived, armed, onFocusCta }: { arrived: boolean; armed: boolean; onFocusCta: () => void }) {
  const { line, scale, cta } = story.outro;
  const { total, unit, parts } = latency;
  const reduced = useReducedMotion();
  const [run, setRun] = useState(false);
  if (arrived && !run) setRun(true);
  const t = useCountUp(run && !reduced, 1100);
  const still = !armed || reduced;

  return (
    <div data-story-copy className="story-inner mx-auto flex h-full w-full max-w-[1248px] flex-col justify-center px-6">
      <p className="text-[18px] leading-[1.4] text-tan">{line}</p>
      <div className="mt-3 flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
        <p className="font-display text-[min(33vw,140px)] leading-[0.82] font-bold tracking-[-0.045em] md:text-[min(16vw,24vh,192px)]">
          <span className="sr-only">
            {total} {unit}
          </span>
          <span aria-hidden="true" className="flex items-baseline gap-[0.09em]">
            {/* The final value holds the width, so the unit stays put while counting. */}
            <span className="relative tabular-nums">
              <span className="invisible">{total}</span>
              <span className="absolute right-0 bottom-0">{still ? total : Math.round(total * t)}</span>
            </span>
            <span className="text-[0.34em] tracking-[-0.02em] text-signal">{unit}</span>
          </span>
        </p>
        <Button href={cta.href} onFocus={onFocusCta} className="max-md:hidden">
          {cta.label}
        </Button>
      </div>

      <div className="mt-10 md:mt-[min(7vh,64px)]">
        <ul data-filled={still || run} style={{ gridTemplateColumns: parts.map((part) => `${part.ms}fr`).join(" ") }} className="turn-bar grid gap-1">
          {parts.map((part, i) => (
            <li
              key={part.id}
              className={cn("flex h-16 min-w-0 items-center justify-between gap-2 px-3 lg:px-5", partTone[i])}
            >
              <span className={cn("truncate text-[15px] max-lg:sr-only xl:text-[17px]", part.id === "llm" ? "font-bold" : "font-medium")}>{part.label}</span>
              <span className="font-display text-[20px] font-bold lg:text-[22px]">{part.ms}</span>
            </li>
          ))}
        </ul>
        <p className="mt-3 flex justify-between gap-2 text-[12.5px] leading-[1.4] text-dust md:text-[13.5px]">
          <span className="whitespace-nowrap">{scale.from}</span>
          <span className="text-center">{scale.note}</span>
          <span className="whitespace-nowrap">{scale.to}</span>
        </p>
        {/* Narrow bars have no room for names. */}
        <ul aria-hidden="true" className="mt-5 grid gap-2 text-[15px] text-oat lg:hidden">
          {parts.map((part, i) => (
            <li key={part.id} className="flex items-center gap-2.5">
              <span className={cn("size-3 rounded-[4px]", partTone[i])} />
              {part.label}
            </li>
          ))}
        </ul>
      </div>
      <Button href={cta.href} className="mt-8 self-start md:hidden">
        {cta.label}
      </Button>
    </div>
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
  const lenis = useLenis();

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
      const target = top + (index / LAST) * TRAVEL * range;
      if (lenis) lenis.scrollTo(target, { duration: 1 });
      else window.scrollTo({ top: target, behavior: "smooth" });
    } else if (window.matchMedia(SWIPE).matches) {
      track.scrollTo({ left: index * (track.firstElementChild?.clientWidth ?? 0), behavior: "smooth" });
    }
  }, [lenis]);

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
          // The page rests on whole pixels, a hair off the panel. Close the gap so
          // no sliver of the neighbour shows.
          const nearest = Math.round(state.x);
          const x = Math.abs(state.x - nearest) < 0.004 ? nearest : state.x;
          track.style.transform = `translate3d(${-x * 100}%, 0, 0)`;
          panels.forEach(({ art, copy }, i) => {
            // Panels still to the right of centre: 0 to 1. Passed: 0 to -1.
            const offset = Math.min(1, Math.max(-1, i - x));
            if (art) {
              art.style.transform = `translate3d(${-offset * (1 - PARALLAX) * track.clientWidth}px, 0, 0) rotate(${offset * 5}deg)`;
            }
            // The render leads its panel in, so the copy waits until it has cleared.
            if (copy) copy.style.opacity = String(i === 0 ? 1 : clamp01((0.5 - offset) / 0.32));
          });
          setActive(nearest);
        };

        const timeline = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: "bottom bottom",
            // Lenis already smooths the scroll; a second lag on top would feel loose.
            scrub: lenis ? true : 1,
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
          // Still gliding: judge the gesture where it ends, not on its first pixels.
          if (lenis?.isScrolling) return schedule();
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

        // The call bar above can change height and move this section. Measure
        // again when that happens, but not for changes further down the page.
        let measuredTop = section.offsetTop;
        const layout = new ResizeObserver(() => {
          if (section.offsetTop === measuredTop) return;
          measuredTop = section.offsetTop;
          ScrollTrigger.refresh();
        });
        layout.observe(document.body);

        return () => {
          layout.disconnect();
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
  }, [near, goTo, lenis]);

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
            <div data-story-copy className="story-inner mx-auto flex h-full w-full max-w-[2000px] flex-col justify-center px-6 md:px-[5vw]">
              <h2
                id="story-title"
                className="font-display text-[min(52px,12vw)] leading-[0.92] font-bold tracking-[-0.045em] md:text-[min(12.4vw,25vh)]"
              >
                {story.intro.title.map((line) => (
                  <span key={line} className="block">
                    {line}{" "}
                  </span>
                ))}
              </h2>
              <p className="mt-6 max-w-[660px] text-pretty text-[17px] leading-[1.55] text-cocoa md:mt-[4vh] md:text-[20px] lg:text-[22px]">
                {story.intro.lead}
              </p>
            </div>,
          )}

          {story.layers.map((layer, i) =>
            panel(i + 1, toneClass[layer.tone], <LayerPanel layer={layer} loading={loading} />),
          )}

          {panel(
            LAST,
            toneClass.espresso,
            <StoryTotal arrived={active === LAST} armed={near} onFocusCta={() => active !== LAST && goTo(LAST)} />,
          )}
        </div>

        <nav aria-label={story.progressLabel} className="story-progress z-20 px-3">
          <ul
            ref={keysRef}
            className="relative mx-auto flex w-fit max-w-full gap-1.5 overflow-x-auto rounded-[14px] bg-[#16110d] p-1.5 [scrollbar-width:none]"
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
