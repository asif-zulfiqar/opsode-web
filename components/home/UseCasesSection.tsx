"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState, type CSSProperties, type KeyboardEvent, type PointerEvent } from "react";
import { home, type UseCase } from "@/content/home";
import { cn } from "@/lib/cn";

const { useCases } = home;

/** Bar heights of the voice note, in percent. */
const WAVE = [
  22, 38, 64, 46, 82, 100, 70, 44, 58, 30, 18, 26, 52, 78, 60, 92, 74, 48, 34, 62, 88, 66, 40, 24, 36, 70, 96, 80, 54,
  42, 28, 50, 72, 44, 30, 20,
];

/** Photo travel from the middle of the screen to its edge, as a share of the card. */
const PARALLAX = 0.08;
/** A mouse press becomes a drag after this many pixels. */
const DRAG_START = 4;
/** How far ahead a flick is projected, in milliseconds of its release speed. */
const FLICK_MS = 180;
/** A wheel gesture that was already scrolling the page is left to the page. */
const PAGE_SCROLL_MS = 250;
/** Quiet time after which a wheeled row settles on a card. */
const WHEEL_IDLE_MS = 140;

const reducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Scroll positions that line a card up with the page column. */
function stops(row: HTMLElement) {
  const max = row.scrollWidth - row.clientWidth;
  const cards = Array.from(row.children) as HTMLElement[];
  const first = cards[0]?.offsetLeft ?? 0;
  return [...new Set(cards.map((card) => Math.min(max, card.offsetLeft - first)))];
}

const nearest = (values: number[], x: number) =>
  values.reduce((best, value) => (Math.abs(value - x) < Math.abs(best - x) ? value : best), values[0] ?? 0);

function Chevron({ flip = false }: { flip?: boolean }) {
  return (
    <svg aria-hidden="true" focusable="false" width="20" height="20" viewBox="0 0 20 20" className={cn(flip && "-scale-x-100")}>
      <path d="M4 10h11.5M10.5 4.5 16 10l-5.5 5.5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function CallCard({ item, index, live }: { item: UseCase; index: number; live: boolean }) {
  // Each call sounds different: start the shared wave somewhere else.
  const shift = (index * 11) % WAVE.length;
  const wave = [...WAVE.slice(shift), ...WAVE.slice(0, shift)];
  return (
    <li data-live={live} className="call-card relative overflow-hidden rounded-[20px] bg-roast">
      <Image
        src={item.src}
        alt={item.alt}
        width={item.width}
        height={item.height}
        loading="lazy"
        draggable={false}
        className="call-photo"
        style={{ objectPosition: item.focus }}
      />
      <div className="call-dim" />
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgb(30_22_18/0.78),rgb(30_22_18/0)_34%,rgb(30_22_18/0)_60%,rgb(30_22_18/0.5))]" />
      <div className="absolute inset-0 flex flex-col justify-between p-3 md:p-4">
        <div className="flex items-center gap-3 p-1">
          <span className="grid size-11 flex-none place-items-center rounded-[12px] bg-cream shadow-[inset_0_-3px_0_rgb(30_22_18/0.14)]">
            <Image src={item.icon} alt="" width={22} height={22} loading="lazy" draggable={false} className={cn("size-[22px] object-contain", item.iconIsWhite && "opacity-65 brightness-0")} />
          </span>
          <h3 className="font-display text-[28px] leading-none font-bold tracking-[-0.045em] text-cream md:text-[32px]">
            {item.name}
          </h3>
        </div>
        <div className="rounded-[18px] rounded-bl-[4px] bg-cream p-4 text-[15px] leading-[1.35] text-espresso md:p-5 md:text-[17px]">
          <p className="text-cocoa">
            <span className="sr-only">{useCases.callerLabel} </span>
            {item.caller}
          </p>
          <p className="mt-1 font-semibold">
            <span className="sr-only">{useCases.agentLabel} </span>
            {item.agent}
          </p>
          <span aria-hidden="true" className="mt-3 flex h-7 items-center justify-between gap-[3px] md:mt-4">
            {wave.map((height, i) => (
              <span
                key={i}
                className="call-bar"
                style={{ "--h": `${height}%`, "--d": `${380 + ((i * 137) % 260)}ms` } as CSSProperties}
              />
            ))}
          </span>
        </div>
      </div>
    </li>
  );
}

/** Use cases: a row of tall photo cards to drag, wheel, swipe or step through. */
export function UseCasesSection() {
  const rowRef = useRef<HTMLUListElement>(null);
  const glide = useRef({ frame: 0, target: 0 });
  const drag = useRef<{ x: number; left: number; moved: boolean; lastX: number; lastT: number; speed: number } | null>(null);
  const [live, setLive] = useState(0);
  const [edge, setEdge] = useState({ start: true, end: false });

  const stopGlide = useCallback(() => {
    cancelAnimationFrame(glide.current.frame);
    glide.current.frame = 0;
  }, []);

  /** Ease the row to a scroll position. Snapping is off until it arrives. */
  const glideTo = useCallback((x: number) => {
    const row = rowRef.current;
    if (!row) return;
    const state = glide.current;
    state.target = Math.min(row.scrollWidth - row.clientWidth, Math.max(0, x));
    if (reducedMotion()) {
      row.scrollLeft = state.target;
      delete row.dataset.moving;
      return;
    }
    row.dataset.moving = "";
    if (state.frame) return;
    let at = row.scrollLeft;
    let last = performance.now();
    const step = (now: number) => {
      const rest = state.target - at;
      if (Math.abs(rest) < 0.5) {
        row.scrollLeft = state.target;
        state.frame = 0;
        delete row.dataset.moving;
        return;
      }
      at += rest * (1 - Math.exp(-Math.max(0, now - last) / 110));
      last = now;
      row.scrollLeft = at;
      state.frame = requestAnimationFrame(step);
    };
    state.frame = requestAnimationFrame(step);
  }, []);

  const step = useCallback(
    (direction: 1 | -1) => {
      const row = rowRef.current;
      if (!row) return;
      const list = stops(row);
      const from = nearest(list, glide.current.frame ? glide.current.target : row.scrollLeft);
      glideTo(list[Math.min(list.length - 1, Math.max(0, list.indexOf(from) + direction))]);
    },
    [glideTo],
  );

  // Follow the scroll: which card is centred, photo parallax, arrow states.
  useEffect(() => {
    const row = rowRef.current;
    if (!row) return;
    const cards = Array.from(row.children) as HTMLElement[];
    const photos = cards.map((card) => card.querySelector<HTMLElement>(".call-photo"));
    let frame = 0;
    const render = () => {
      frame = 0;
      const still = reducedMotion();
      const middle = row.scrollLeft + row.clientWidth / 2;
      let best = 0;
      let bestDistance = Infinity;
      cards.forEach((card, i) => {
        const offset = card.offsetLeft + card.offsetWidth / 2 - middle;
        if (Math.abs(offset) < bestDistance) {
          bestDistance = Math.abs(offset);
          best = i;
        }
        const share = Math.min(1, Math.max(-1, offset / (row.clientWidth / 2)));
        const photo = photos[i];
        if (photo) photo.style.transform = still ? "" : `translate3d(${-share * PARALLAX * card.offsetWidth}px, 0, 0)`;
      });
      setLive(best);
      const start = row.scrollLeft <= 1;
      const end = row.scrollLeft >= row.scrollWidth - row.clientWidth - 1;
      setEdge((prev) => (prev.start === start && prev.end === end ? prev : { start, end }));
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(render);
    };
    schedule();
    row.addEventListener("scroll", schedule, { passive: true });
    const resize = new ResizeObserver(schedule);
    resize.observe(row);
    return () => {
      cancelAnimationFrame(frame);
      row.removeEventListener("scroll", schedule);
      resize.disconnect();
    };
  }, []);

  // A vertical wheel over the row moves it sideways, until its end; then the
  // page scrolls on. Sideways gestures stay native.
  useEffect(() => {
    const row = rowRef.current;
    if (!row) return;
    let pageScrolledAt = -Infinity;
    let timer = 0;
    const onPageScroll = () => {
      pageScrolledAt = performance.now();
    };
    const onWheel = (event: WheelEvent) => {
      if (event.ctrlKey || event.shiftKey || Math.abs(event.deltaX) >= Math.abs(event.deltaY)) {
        stopGlide();
        delete row.dataset.moving;
        return;
      }
      if (performance.now() - pageScrolledAt < PAGE_SCROLL_MS) return;
      const from = glide.current.frame ? glide.current.target : row.scrollLeft;
      const max = row.scrollWidth - row.clientWidth;
      if (event.deltaY < 0 ? from <= 1 : from >= max - 1) return;
      event.preventDefault();
      event.stopPropagation(); // Lenis listens on the window
      glideTo(from + event.deltaY * (event.deltaMode === 1 ? 40 : 1));
      window.clearTimeout(timer);
      timer = window.setTimeout(() => {
        const list = stops(row);
        const target = glide.current.frame ? glide.current.target : row.scrollLeft;
        // One notch is enough to reach the next card.
        const lean = Math.sign(event.deltaY) * (list[1] ?? 0) * 0.3;
        glideTo(nearest(list, target + lean));
      }, WHEEL_IDLE_MS);
    };
    window.addEventListener("scroll", onPageScroll, { passive: true });
    row.addEventListener("wheel", onWheel, { passive: false });
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("scroll", onPageScroll);
      row.removeEventListener("wheel", onWheel);
      stopGlide();
    };
  }, [glideTo, stopGlide]);

  // Mouse drag. Touch and pen use the native scroll.
  const onPointerDown = (event: PointerEvent<HTMLUListElement>) => {
    if (event.pointerType !== "mouse" || event.button !== 0) return;
    stopGlide();
    const { scrollLeft } = event.currentTarget;
    drag.current = { x: event.clientX, left: scrollLeft, moved: false, lastX: event.clientX, lastT: event.timeStamp, speed: 0 };
  };
  const onPointerMove = (event: PointerEvent<HTMLUListElement>) => {
    const state = drag.current;
    if (!state) return;
    const row = event.currentTarget;
    const dx = event.clientX - state.x;
    if (!state.moved) {
      if (Math.abs(dx) < DRAG_START) return;
      state.moved = true;
      row.setPointerCapture(event.pointerId);
      row.dataset.moving = "";
      row.dataset.dragging = "";
    }
    const dt = event.timeStamp - state.lastT;
    if (dt > 0) state.speed = 0.6 * state.speed + 0.4 * ((event.clientX - state.lastX) / dt);
    state.lastX = event.clientX;
    state.lastT = event.timeStamp;
    row.scrollLeft = state.left - dx;
  };
  const onPointerEnd = (event: PointerEvent<HTMLUListElement>) => {
    const state = drag.current;
    if (!state) return;
    drag.current = null;
    const row = event.currentTarget;
    delete row.dataset.dragging;
    // Held still before letting go: no flick.
    const speed = event.timeStamp - state.lastT > 80 ? 0 : state.speed;
    glideTo(nearest(stops(row), row.scrollLeft - speed * FLICK_MS));
  };

  const onKeyDown = (event: KeyboardEvent<HTMLUListElement>) => {
    const row = event.currentTarget;
    if (event.key === "ArrowRight") step(1);
    else if (event.key === "ArrowLeft") step(-1);
    else if (event.key === "Home") glideTo(0);
    else if (event.key === "End") glideTo(row.scrollWidth);
    else return;
    event.preventDefault();
  };

  const arrow = (direction: 1 | -1, label: string, atEdge: boolean) => (
    <button
      type="button"
      aria-label={label}
      aria-disabled={atEdge}
      aria-controls="use-case-row"
      onClick={() => !atEdge && step(direction)}
      className={cn("btn w-14 px-0", 
        atEdge
          ? "cursor-default bg-roast text-dust hover:transform-none"
          : "bg-cream text-espresso shadow-[inset_0_-3px_0_rgb(30_22_18/0.22)] active:shadow-[inset_0_-1px_0_rgb(30_22_18/0.22)]",
      )}
    >
      <Chevron flip={direction < 0} />
    </button>
  );

  return (
    <section aria-labelledby="use-cases-title" className="flex flex-col overflow-hidden bg-espresso py-20 text-cream lg:py-[120px]">
      {/* Phones: the arrows move below the row, within reach of the thumb. */}
      <div className="wrap max-md:contents md:flex md:items-end md:justify-between md:gap-8">
        <div className="max-md:mx-5">
          <h2
            id="use-cases-title"
            className="max-w-[12ch] font-display text-display-m font-bold text-balance lg:max-w-none lg:text-[80px] lg:leading-[0.96]"
          >
            {useCases.title}
          </h2>
          <p className="mt-5 max-w-[520px] text-[17px] leading-[1.6] text-oat lg:text-lead">{useCases.lead}</p>
        </div>
        <div className="flex flex-none gap-2.5 max-md:order-last max-md:mx-5 max-md:mt-6">
          {arrow(-1, useCases.previous, edge.start)}
          {arrow(1, useCases.next, edge.end)}
        </div>
      </div>
      <ul
        ref={rowRef}
        id="use-case-row"
        tabIndex={0}
        aria-label={useCases.rowLabel}
        onKeyDown={onKeyDown}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerEnd}
        onPointerCancel={onPointerEnd}
        className="calls-row relative mt-10 lg:mt-14"
      >
        {useCases.items.map((item, i) => (
          <CallCard key={item.id} item={item} index={i} live={i === live} />
        ))}
      </ul>
    </section>
  );
}
