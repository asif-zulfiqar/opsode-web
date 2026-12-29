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
 *
 * layout "list" opens the answer under its question. "board" sets large
 * questions on the left and opens the answer beside them on wide screens.
 */
export function FaqAccordion({
  items,
  initialOpen,
  layout = "list",
}: {
  items: FaqItem[];
  initialOpen?: string | null;
  layout?: "list" | "board";
}) {
  const board = layout === "board";
  const [openId, setOpenId] = useState<string | null>(initialOpen === undefined ? (items[0]?.id ?? null) : initialOpen);
  const baseId = useId();

  return (
    <div className="border-b border-line">
      {items.map((item) => {
        const open = item.id === openId;
        const buttonId = `${baseId}-${item.id}-button`;
        const panelId = `${baseId}-${item.id}-panel`;

        return (
          <div
            key={item.id}
            className={cn(
              "border-t border-line",
              board && "lg:grid lg:grid-cols-[minmax(0,1fr)_minmax(0,500px)_34px] lg:gap-x-14",
            )}
          >
            <h3 className={cn(board && "lg:col-span-full lg:row-start-1 lg:grid lg:grid-cols-subgrid")}>
              <button
                type="button"
                id={buttonId}
                aria-expanded={open}
                aria-controls={panelId}
                onClick={() => setOpenId(open ? null : item.id)}
                className={cn(
                  "group flex w-full cursor-pointer items-center gap-5 rounded-md pt-[22px] text-left text-[18px] leading-[1.35] font-medium transition-[padding] duration-300 ease-out-soft sm:pt-[26px] sm:text-[21px]",
                  open ? "pb-3 sm:pb-[14px]" : "pb-[22px] sm:pb-[26px]",
                  board &&
                    "lg:col-span-full lg:grid lg:grid-cols-subgrid lg:items-start lg:gap-x-14 lg:py-8 lg:text-balance lg:font-display lg:font-bold lg:text-[32px] lg:leading-[1.12] lg:tracking-[-0.045em]",
                )}
              >
                <span className="min-w-0 flex-1">{item.question}</span>
                <span className={cn(board && "lg:col-start-3")}>
                  <ToggleKey open={open} />
                </span>
              </button>
            </h3>
            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              data-open={open}
              className={cn("faq-panel", board && "lg:relative lg:col-start-2 lg:row-start-1 lg:self-start")}
            >
              <div className="min-h-0 overflow-hidden">
                <p
                  className={cn(
                    "max-w-[640px] pb-[22px] text-[16px] leading-[1.65] text-cocoa sm:pb-[26px] sm:text-[16.5px]",
                    board && "lg:py-8 lg:text-[18px] lg:leading-[1.6]",
                  )}
                >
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
