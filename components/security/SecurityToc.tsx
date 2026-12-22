"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/cn";

export type TocEntry = { id: string; label: string };

/** Distance from the top of the viewport, px: just below the floating nav (sections use scroll-mt-[120px]). */
const LINE = 140;

/**
 * Table of contents. Sticky beside the article on desktop, a plain list above
 * it on mobile. The entry for the section being read is marked as current.
 */
export function SecurityToc({ label, entries }: { label: string; entries: TocEntry[] }) {
  const [active, setActive] = useState(entries[0]?.id);

  useEffect(() => {
    const sections = entries
      .map((entry) => document.getElementById(entry.id))
      .filter((el): el is HTMLElement => el !== null);
    let frame = 0;

    // Current: the last section whose top has scrolled past the line under the
    // floating nav, or the last section once the page is scrolled to the end.
    const update = () => {
      frame = 0;
      const atEnd = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
      const passed = sections.filter((section) => section.getBoundingClientRect().top <= LINE);
      const current = atEnd ? sections[sections.length - 1] : (passed[passed.length - 1] ?? sections[0]);
      if (current) setActive(current.id);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [entries]);

  return (
    <nav aria-label={label} className="self-start lg:sticky lg:top-[120px]">
      <p className="font-mono text-label text-cocoa uppercase">{label}</p>
      <ol className="mt-4 border-l border-line max-lg:grid max-lg:grid-cols-2 max-lg:border-l-0 max-lg:border-t max-lg:pt-1">
        {entries.map((entry, i) => {
          const current = entry.id === active;
          return (
            <li key={entry.id}>
              <a
                href={`#${entry.id}`}
                aria-current={current ? "true" : undefined}
                className={cn(
                  "-ml-px flex items-baseline gap-3 border-l-2 py-2 pl-4 text-[15px] leading-5 transition-colors duration-150 max-lg:ml-0 max-lg:border-l-0 max-lg:pl-0",
                  current
                    ? "border-signal font-semibold text-espresso"
                    : "border-transparent text-cocoa hover:text-espresso",
                )}
              >
                <span className="font-mono text-[11px] tracking-[0.06em] text-cocoa">{String(i + 1).padStart(2, "0")}</span>
                {entry.label}
              </a>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
