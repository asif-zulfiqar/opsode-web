"use client";

import Link from "next/link";
import { useEffect, useId, useLayoutEffect, useRef, useState, useSyncExternalStore, type CSSProperties } from "react";
import { home, type CallFaqItem } from "@/content/home";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { Led } from "@/components/ui/Led";
import { cn } from "@/lib/cn";

const { faq: content } = home;

const CHARS_PER_SECOND = 40;
const BARS = 128;

/** Heights of the answer's waveform: a swell with uneven syllables. */
const bars = Array.from({ length: BARS }, (_, i) => {
  const swell = Math.sin((Math.PI * (i + 1)) / (BARS + 1)) ** 1.1;
  const syllable = 0.62 + 0.38 * Math.sin(i * 2.4) * Math.sin(i * 0.9 + 1);
  return `${Math.max(9, swell * syllable * 100).toFixed(1)}%`;
});

const WIDE = "(min-width: 1024px)";
const subscribeWide = (onChange: () => void) => {
  const mq = window.matchMedia(WIDE);
  mq.addEventListener("change", onChange);
  return () => mq.removeEventListener("change", onChange);
};
/** On phones the answer opens under its question instead of beside the list. */
const useWide = () => useSyncExternalStore(subscribeWide, () => window.matchMedia(WIDE).matches, () => true);

/** The first `count` characters of an answer, its accent phrase in signal. */
function Typed({ item, count }: { item: CallFaqItem; count: number }) {
  const text = item.answer.slice(0, count);
  const at = item.accent ? item.answer.indexOf(item.accent) : -1;
  if (at < 0 || count <= at) return text;
  const end = at + item.accent!.length;
  return (
    <>
      {text.slice(0, at)}
      <span className="text-signal">{text.slice(at, end)}</span>
      {text.slice(end)}
    </>
  );
}

/** Plays one answer. Mount it with a new key to start over. */
function AnswerPanel({ item }: { item: CallFaqItem }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  /** Milliseconds into the answer. null: shown in full (server HTML, no JS). */
  const [t, setT] = useState<number | null>(null);
  const length = item.answer.length;
  const duration = (length / CHARS_PER_SECOND) * 1000;

  // The answer starts when the panel is on screen.
  useEffect(() => {
    const node = ref.current;
    if (!node || reduced) return;
    let frame = 0;
    let startedAt = 0;
    const tick = (now: number) => {
      startedAt ||= now;
      const at = Math.min(duration, now - startedAt);
      setT(at);
      if (at < duration) frame = requestAnimationFrame(tick);
    };
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return setT(0);
        observer.disconnect();
        frame = requestAnimationFrame(tick);
      },
      { threshold: 0.25 },
    );
    observer.observe(node);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [duration, reduced]);

  const at = reduced || t === null ? duration : t;
  const playing = at < duration;
  const seconds = Math.round(at / 1000);
  const played = Math.round((at / duration) * BARS);

  return (
    <div ref={ref} className="rounded-panel bg-espresso px-5 py-6 text-cream sm:p-7">
      <p className="flex items-center gap-2.5 text-[15px] leading-[1.4] text-tan">
        <Led pulse={playing} />
        <span>
          {playing ? content.answering : content.answered} · <span className="tabular-nums">0:{String(seconds).padStart(2, "0")}</span>
        </span>
      </p>

      <div aria-hidden="true" data-playing={playing} className="faq-wave mt-4 flex h-[62px] items-center justify-between">
        {bars.map((height, i) => (
          <span
            key={i}
            data-on={i < played}
            className="faq-bar max-sm:nth-[even]:hidden"
            style={{ "--h": height, "--b": i % 7 } as CSSProperties}
          />
        ))}
      </div>

      <div className="mt-7 border-t border-roast pt-6">
        <p className="text-[15px] leading-[1.4] text-tan">{content.asked}</p>
        <h3 className="mt-1.5 text-[21px] leading-[1.3] font-bold tracking-[-0.02em] sm:text-[22px]">{item.question}</h3>
        {/* The full answer holds the height while it types. */}
        <div aria-hidden="true" className="relative mt-5 text-[18px] leading-[1.55] text-[#e6dccb] sm:text-[19px] sm:leading-[1.6] lg:min-h-[4.8em]">
          <p className="invisible">{item.answer}</p>
          <p className="absolute inset-0">
            <Typed item={item} count={playing ? Math.floor((at / 1000) * CHARS_PER_SECOND) : length} />
            {playing && <span className="ml-0.5 inline-block h-[1.1em] w-0.5 translate-y-[0.2em] bg-signal" />}
          </p>
        </div>
        <p className="sr-only">{item.answer}</p>
      </div>

      <ul className="mt-6 flex flex-wrap gap-2.5">
        {[item.link, content.all].map((link) => (
          <li key={link.href}>
            <Link
              href={link.href}
              className="flex min-h-[38px] items-center rounded-[10px] bg-roast px-3.5 text-[14px] leading-[1.3] text-oat transition-colors hover:bg-bark hover:text-cream"
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Homepage FAQ as a call: pick a question, the panel plays the answer. */
export function HomeFaq() {
  const name = useId();
  const wide = useWide();
  const [selected, setSelected] = useState(content.items[0].id);
  /** Counts picks, so picking restarts the panel. 0: nothing picked yet. */
  const [picks, setPicks] = useState(0);
  const item = content.items.find((entry) => entry.id === selected) ?? content.items[0];

  // On phones the open answer moves; keep the tapped question where it was.
  const anchor = useRef<{ node: HTMLElement; top: number } | null>(null);
  useLayoutEffect(() => {
    const held = anchor.current;
    anchor.current = null;
    if (!held) return;
    const shift = held.node.getBoundingClientRect().top - held.top;
    if (Math.abs(shift) > 1) window.scrollBy({ top: shift, behavior: "instant" });
  }, [selected]);

  const pick = (id: string, input: HTMLInputElement) => {
    const node = input.closest("label");
    if (node && !wide) anchor.current = { node, top: node.getBoundingClientRect().top };
    setSelected(id);
    setPicks((n) => n + 1);
  };

  const panel = <AnswerPanel key={`${item.id}-${picks}`} item={item} />;

  return (
    <section id="faq" aria-labelledby="faq-title" className="bg-bone py-[88px] [overflow-anchor:none] lg:py-[130px]">
      {/* Read out once per pick, not letter by letter. */}
      <p aria-live="polite" className="sr-only">
        {picks > 0 ? item.answer : ""}
      </p>
      <div className="wrap grid gap-x-14 lg:grid-cols-[480fr_704fr]">
        <div>
          <h2 id="faq-title" className="font-display text-[44px] leading-none font-bold tracking-[-0.045em] sm:text-[60px]">
            {content.title.map((line) => (
              <span key={line} className="block">
                {line}{" "}
              </span>
            ))}
          </h2>
          <p className="mt-4 max-w-[440px] text-[18px] leading-[1.55] text-cocoa">{content.lead}</p>

          <div role="radiogroup" aria-label={content.pickLabel} className="mt-[30px] grid gap-2">
            {content.items.map((entry) => {
              const active = entry.id === selected;
              return (
                <div key={entry.id}>
                  <label
                    className={cn(
                      "flex min-h-[50px] cursor-pointer items-center gap-2.5 rounded-key px-[18px] py-3 text-[16px] leading-[1.35] font-medium transition-colors duration-150 has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-ember",
                      active ? "bg-espresso text-cream" : "bg-cream text-espresso shadow-[inset_0_0_0_1px_var(--color-line)] hover:bg-sand",
                    )}
                  >
                    <input
                      type="radio"
                      name={name}
                      value={entry.id}
                      checked={active}
                      onChange={(event) => pick(entry.id, event.currentTarget)}
                      className="sr-only"
                    />
                    {active && <Led />}
                    {entry.question}
                  </label>
                  {active && !wide && <div className="mt-2">{panel}</div>}
                </div>
              );
            })}
          </div>
        </div>
        {wide && <div className="sticky top-[110px] mt-[122px] self-start">{panel}</div>}
      </div>
    </section>
  );
}
