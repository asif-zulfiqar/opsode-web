"use client";

import { useEffect, useMemo, useRef } from "react";
import { cn } from "@/lib/cn";
import { useActiveSection } from "@/lib/useActiveSection";

export type FaqNavGroup = { id: string; label: string };

/**
 * Line under which a group counts as being read: below the sticky chip bar on
 * small screens, below the floating nav's height on desktop. Groups use the
 * matching scroll-mt values.
 */
const readingLine = () => (window.innerWidth >= 1024 ? 140 : 100);

/**
 * Sticky group nav for /faq. Desktop: a rail beside the questions. Mobile: a
 * chip bar that sticks to the top of the viewport and scrolls sideways to keep
 * the current group in view.
 */
export function FaqGroupNav({ label, groups }: { label: string; groups: FaqNavGroup[] }) {
  const ids = useMemo(() => groups.map((group) => group.id), [groups]);
  const active = useActiveSection(ids, readingLine);
  const barRef = useRef<HTMLUListElement>(null);

  // Keep the current chip in view in the sideways-scrolling bar.
  useEffect(() => {
    const bar = barRef.current;
    if (!bar || bar.scrollWidth <= bar.clientWidth) return;
    const chip = bar.querySelector<HTMLElement>(`[data-group="${active}"]`);
    if (!chip) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    bar.scrollTo({ left: chip.offsetLeft - 20, behavior: reduce ? "auto" : "smooth" });
  }, [active]);

  return (
    <nav
      aria-label={label}
      className="sticky top-0 z-20 -mx-5 self-start border-b border-line bg-bone lg:top-[120px] lg:mx-0 lg:border-b-0 lg:bg-transparent"
    >
      {/* Mobile chip bar */}
      <ul ref={barRef} className="flex gap-2 overflow-x-auto px-5 py-3 [scrollbar-width:none] lg:hidden [&::-webkit-scrollbar]:hidden">
        {groups.map((group) => {
          const current = group.id === active;
          return (
            <li key={group.id} className="flex-none">
              <a
                href={`#${group.id}`}
                data-group={group.id}
                aria-current={current ? "true" : undefined}
                className={cn(
                  "flex h-10 items-center rounded-full px-4 text-[15px] font-medium transition-colors duration-150",
                  current ? "bg-espresso text-cream" : "bg-cream text-espresso shadow-[inset_0_0_0_1px_var(--color-line)]",
                )}
              >
                {group.label}
              </a>
            </li>
          );
        })}
      </ul>

      {/* Desktop rail */}
      <ul className="border-l border-line max-lg:hidden">
        {groups.map((group) => {
          const current = group.id === active;
          return (
            <li key={group.id}>
              <a
                href={`#${group.id}`}
                aria-current={current ? "true" : undefined}
                className={cn(
                  "-ml-px flex border-l-2 py-2.5 pl-4 text-[16px] leading-5 transition-colors duration-150",
                  current ? "border-signal font-semibold text-espresso" : "border-transparent text-cocoa hover:text-espresso",
                )}
              >
                {group.label}
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
