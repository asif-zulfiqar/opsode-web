"use client";

import { useId, useState } from "react";
import type { FaqItem } from "@/content/home";
import { cn } from "@/lib/cn";

/** Square +/− key. Open: signal fill, the vertical bar folds away. */
function ToggleKey({ open }: { open: boolean }) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "grid size-[34px] flex-none place-items-center rounded-[10px] transition-[background-color,box-shadow] duration-200 ease-out-soft",
        open
          ? "bg-signal shadow-[inset_0_0_0_1px_var(--color-signal),inset_0_-2px_0_rgb(0_0_0/0.15)]"
          : "bg-cream shadow-[inset_0_0_0_1px_var(--color-line)] group-hover:bg-sand",
      )}
    >
      <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round">
        <path d="M1.5 6h9" />
        <path
          d="M6 1.5v9"
          className={cn("origin-center transition-transform duration-300 ease-out-soft", open && "scale-y-0")}
          style={{ transformBox: "fill-box" }}
        />
      </svg>
    </span>
  );
}

/**
 * One-open-at-a-time accordion. The first item starts open unless
 * initialOpen names another item, or is null for all closed.
 */
export function FaqAccordion({ items, initialOpen }: { items: FaqItem[]; initialOpen?: string | null }) {
  const [openId, setOpenId] = useState<string | null>(initialOpen === undefined ? (items[0]?.id ?? null) : initialOpen);
  const baseId = useId();

  return (
    <div className="border-b border-line">
      {items.map((item) => {
        const open = item.id === openId;
        const buttonId = `${baseId}-${item.id}-button`;
        const panelId = `${baseId}-${item.id}-panel`;

        return (
          <div key={item.id} className="border-t border-line">
            <h3>
              <button
                type="button"
                id={buttonId}
                aria-expanded={open}
                aria-controls={panelId}
                onClick={() => setOpenId(open ? null : item.id)}
                className={cn(
                  "group flex w-full cursor-pointer items-center gap-5 rounded-md pt-[22px] text-left text-[18px] leading-[1.35] font-medium transition-[padding] duration-300 ease-out-soft sm:pt-[26px] sm:text-[21px]",
                  open ? "pb-3 sm:pb-[14px]" : "pb-[22px] sm:pb-[26px]",
                )}
              >
                <span className="min-w-0 flex-1">{item.question}</span>
                <ToggleKey open={open} />
              </button>
            </h3>
            <div id={panelId} role="region" aria-labelledby={buttonId} data-open={open} className="faq-panel">
              <div className="min-h-0 overflow-hidden">
                <p className="max-w-[640px] pb-[22px] text-[16px] leading-[1.65] text-cocoa sm:pb-[26px] sm:text-[16.5px]">
                  {item.answer}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
