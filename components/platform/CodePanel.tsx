"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { Led } from "@/components/ui/Led";
import { Panel } from "@/components/ui/Panel";

export type CodePanelProps = {
  method: string;
  path: string;
  /** Names the code region for screen readers, e.g. "Create a call". */
  label: string;
  code: string;
  copyLabel: string;
  copiedLabel: string;
};

/* One pass over a line of the curl request: strings (JSON keys are the
   strings followed by a colon), -H / -d flags, the curl command and the
   line-continuation backslash. */
const TOKEN = /("(?:[^"\\]|\\.)*")(?=\s*:)|("(?:[^"\\]|\\.)*"|'\{|'?\}')|(^\s*curl\b)|((?:^|\s)-[A-Za-z]\b)|(\\$)/g;

function highlight(line: string): ReactNode[] {
  const out: ReactNode[] = [];
  let last = 0;
  for (const match of line.matchAll(TOKEN)) {
    const [text, key, str, cmd, flag, cont] = match;
    const start = match.index ?? 0;
    if (start > last) out.push(line.slice(last, start));
    const className = key
      ? "text-oat"
      : str
        ? "text-[#FF8A5C]"
        : cmd
          ? "font-semibold text-cream"
          : flag
            ? "text-tan"
            : cont
              ? "text-dust"
              : undefined;
    out.push(
      <span key={start} className={className}>
        {text}
      </span>,
    );
    last = start + text.length;
  }
  if (last < line.length) out.push(line.slice(last));
  return out;
}

function CopyIcon({ done }: { done: boolean }) {
  return (
    <svg aria-hidden="true" focusable="false" width="15" height="15" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      {done ? (
        <path d="M3 8.5l3.2 3.2L13 4.8" />
      ) : (
        <>
          <rect x="5.5" y="5.5" width="8" height="8" rx="2" />
          <path d="M10.5 3.5v-.5a1.5 1.5 0 0 0-1.5-1.5H4A1.5 1.5 0 0 0 2.5 3v5A1.5 1.5 0 0 0 4 9.5h.5" />
        </>
      )}
    </svg>
  );
}

/** Espresso code panel with corner screws, line numbers and a copy key. */
export function CodePanel({ method, path, label, code, copyLabel, copiedLabel }: CodePanelProps) {
  const [copied, setCopied] = useState(false);
  const timer = useRef<number | undefined>(undefined);
  const lines = code.split("\n");

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      window.clearTimeout(timer.current);
      timer.current = window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <Panel screws screwInset={14} className="min-w-0 px-3.5 pt-4 pb-5 sm:px-[22px] sm:pt-[18px] sm:pb-[26px]">
      <div className="flex items-center gap-3 px-2 pb-3.5 sm:px-3">
        <span className="flex min-w-0 items-center gap-2.5 font-mono text-[12px] leading-[1.35] uppercase text-tan">
          <Led size={7} />
          <span className="rounded-[6px] bg-signal px-1.5 py-0.5 font-medium text-espresso">{method}</span>
          <span className="truncate normal-case text-cream">{path}</span>
        </span>
        <button
          type="button"
          onClick={copy}
          className="ml-auto inline-flex h-9 flex-none cursor-pointer items-center gap-2 rounded-[10px] px-3 text-[13px] font-medium text-cream shadow-[inset_0_0_0_1.5px_var(--color-umber)] transition-[background-color,box-shadow] duration-150 hover:bg-cream/5 hover:shadow-[inset_0_0_0_1.5px_var(--color-tan)]"
        >
          <CopyIcon done={copied} />
          <span aria-hidden="true">{copied ? copiedLabel : copyLabel}</span>
          <span className="sr-only">
            {copyLabel} {label}
          </span>
        </button>
        <span role="status" className="sr-only">
          {copied ? copiedLabel : ""}
        </span>
      </div>

      <div
        role="region"
        aria-label={label}
        tabIndex={0}
        className="overflow-x-auto rounded-[16px] bg-roast py-5 shadow-[inset_0_0_0_1px_var(--color-bark)] focus-visible:outline-offset-[-3px] sm:py-6"
      >
        <pre className="w-max min-w-full font-mono text-[12.5px] leading-[1.75] text-cream sm:text-[14px]">
          <code>
            {lines.map((line, i) => (
              <span key={i} className="flex pr-5 sm:pr-7">
                <span aria-hidden="true" className="w-9 flex-none pr-4 text-right text-[#8a7b6e] select-none sm:w-12 sm:pr-5">
                  {i + 1}
                </span>
                <span>{highlight(line)}</span>
              </span>
            ))}
          </code>
        </pre>
      </div>
    </Panel>
  );
}
