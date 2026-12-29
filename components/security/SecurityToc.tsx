"use client";

import { useMemo } from "react";
import { cn } from "@/lib/cn";
import { useActiveSection } from "@/lib/useActiveSection";

export type TocEntry = { id: string; label: string };

/** Distance from the top of the viewport, px: just below the floating nav (sections add scroll-mt to the page scroll-padding). */
const LINE = 140;

/**
 * Table of contents. Sticky beside the article on desktop, a plain list above
 * it on mobile. The entry for the section being read is marked as current.
 */
export function SecurityToc({ label, entries }: { label: string; entries: TocEntry[] }) {
  const ids = useMemo(() => entries.map((entry) => entry.id), [entries]);
  const active = useActiveSection(ids, LINE);

  return (
    <nav aria-label={label} className="self-start lg:sticky lg:top-[120px]">
      <p className="text-[15px] font-semibold">{label}</p>
      <ol className="mt-4 border-l border-line max-lg:grid max-lg:grid-cols-2 max-lg:border-l-0 max-lg:border-t max-lg:pt-1">
        {entries.map((entry) => {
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
                {entry.label}
              </a>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
