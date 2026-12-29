"use client";

import { useEffect, useRef, useState } from "react";
import SignalRings from "@/components/brand/SignalRings";
import { Button } from "@/components/ui/Button";
import { Led } from "@/components/ui/Led";
import { home } from "@/content/home";
import { useSampleCall } from "@/hooks/useSampleCall";
import { cn } from "@/lib/cn";

const { callBar: content, latency } = home;

/** Ring level before a call: low and fixed, nothing simulated. */
const IDLE_LEVEL = 0.15;

const clock = (seconds: number) => `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, "0")}`;

const partColor = ["bg-focus", "bg-signal", "bg-sand"];

function PhoneIcon() {
  return (
    <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinejoin="round">
      <path d="M5 3.5h3.6l1.8 4.6-2.3 1.6a12 12 0 0 0 6.2 6.2l1.6-2.3 4.6 1.8V19a2 2 0 0 1-2 2A16.5 16.5 0 0 1 3 5.5a2 2 0 0 1 2-2z" />
    </svg>
  );
}

/**
 * The hero call bar. Idle: only the ring breathes. On a call it expands with
 * the transcript and the last reply time; when the call ends it folds back.
 * The call is a scripted sample, and says so, until the browser call is wired.
 */
export function CallBar() {
  const [selected, setSelected] = useState(content.agents[0].id);
  const agent = content.agents.find((item) => item.id === selected) ?? content.agents[0];
  const call = useSampleCall(agent.lines, latency.total);
  const { onCall, said } = call;

  const startRef = useRef<HTMLDivElement>(null);
  const endRef = useRef<HTMLButtonElement>(null);
  const logRef = useRef<HTMLDivElement>(null);

  // Start and End replace each other: hand the keyboard focus over.
  const wasOnCall = useRef(false);
  useEffect(() => {
    if (wasOnCall.current === onCall) return;
    wasOnCall.current = onCall;
    if (document.activeElement && document.activeElement !== document.body) return;
    const next = onCall ? endRef.current : startRef.current?.querySelector<HTMLButtonElement>(":scope > button");
    next?.focus({ preventScroll: true });
  }, [onCall]);

  // Newest line in view.
  useEffect(() => {
    const log = logRef.current;
    if (log) log.scrollTop = log.scrollHeight;
  }, [said.length]);

  const status = call.finished
    ? content.finished
    : call.speaker === "agent"
      ? `${agent.persona} ${content.speaking}`
      : call.speaker === "caller"
        ? content.callerSpeaking
        : said.length === 0
          ? content.connecting
          : content.pause;

  return (
    <div
      role="group"
      aria-label={content.label}
      data-on-call={onCall}
      className="call-bar-shell mx-auto w-full max-w-[860px] rounded-card bg-espresso p-3 text-left text-cream"
    >
      <div className="flex flex-wrap items-center gap-x-4 gap-y-3">
        <div
          className={cn(
            "relative size-[76px] flex-none overflow-hidden rounded-[20px] bg-[#1a100b] transition-shadow duration-300",
            onCall && "shadow-[0_0_0_2px_var(--color-signal)]",
          )}
        >
          {/* Larger than its window, so the outer rings run off the edges. */}
          <div className={cn("absolute -inset-9", !onCall && "animate-breathe motion-reduce:animate-none")}>
            <div className={cn("size-full transition-transform duration-500 ease-out-soft", onCall ? "scale-90" : "scale-115")}>
              <SignalRings level={onCall ? call.level : IDLE_LEVEL} rings={22} inner={0.19} />
            </div>
          </div>
        </div>

        <div className="min-w-0 flex-1">
          {onCall ? (
            <>
              <p className="flex items-center gap-2 text-[17px] leading-[1.35] font-bold sm:text-[18px]">
                <Led pulse />
                <span>
                  {content.onCall} {agent.persona} · <span className="tabular-nums">{clock(call.seconds)}</span>
                </span>
              </p>
              <p className="mt-0.5 text-[14px] leading-[1.4] text-tan">{status}</p>
            </>
          ) : (
            <>
              <p className="text-[18px] leading-[1.35] font-bold">
                {content.talkTo} {agent.persona}
              </p>
              <p className="mt-0.5 text-[14px] leading-[1.4] text-tan">{agent.idle}</p>
            </>
          )}
        </div>

        {onCall ? (
          <button ref={endRef} type="button" onClick={call.end} className="btn h-14 bg-[#3d1a10] text-focus hover:bg-[#4d2013] max-md:w-full">
            {content.end}
          </button>
        ) : (
          <div ref={startRef} className="flex flex-none items-center gap-4 max-md:w-full max-md:flex-col max-md:items-stretch max-md:gap-3">
            <div role="group" aria-label={content.pickerLabel} className="flex gap-1.5 rounded-[14px] bg-roast p-1.5">
              {content.agents.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  aria-pressed={item.id === selected}
                  onClick={() => setSelected(item.id)}
                  className={cn(
                    "h-9 cursor-pointer rounded-[10px] px-3.5 text-[14px] font-medium transition-colors duration-150 max-md:h-11 max-md:flex-1",
                    item.id === selected ? "bg-bark text-cream" : "text-tan hover:text-cream",
                  )}
                >
                  {item.name}
                </button>
              ))}
            </div>
            <Button onClick={call.start} className="h-14">
              <PhoneIcon />
              {content.start}
            </Button>
          </div>
        )}
      </div>

      <div className="call-drawer" data-open={onCall}>
        <div className="min-h-0 overflow-hidden">
          <div className="grid gap-3 pt-3 md:grid-cols-[1fr_250px]">
            <section aria-label={content.sampleTitle} className="rounded-[18px] bg-roast px-[18px] pt-3.5 pb-3">
              <p className="flex flex-wrap items-baseline gap-x-2 text-[14px] leading-[1.4] text-tan">
                <span className="font-bold text-cream">{content.sampleTitle}</span>
                {content.sampleNote}
              </p>
              <div
                ref={logRef}
                role="log"
                aria-label={content.transcriptLabel}
                tabIndex={onCall ? 0 : -1}
                data-lenis-prevent
                className="mt-2 flex h-[148px] flex-col gap-1.5 overflow-y-auto rounded-md text-[16px] leading-[1.5] [scrollbar-width:none] md:h-[98px]"
              >
                {said.map((line) => (
                  <p key={line.start} className={cn("animate-fade-up motion-reduce:animate-none", line.from === "caller" && "text-tan")}>
                    <span className={cn("mr-2 font-medium", line.from === "agent" ? "text-signal" : "text-oat")}>
                      {line.from === "agent" ? agent.persona : content.you}
                    </span>
                    {line.text}
                  </p>
                ))}
              </div>
            </section>

            <section aria-label={content.lastReply} className="flex flex-col rounded-[18px] bg-roast px-4 pt-3.5 pb-3.5 text-[14px] leading-[1.4] text-tan">
              <p>{content.lastReply}</p>
              <p className="mt-1 font-display text-[32px] leading-[1.2] font-bold tracking-[-0.045em] text-cream tabular-nums">
                {call.replied ? latency.total : "–"} {latency.unit}
              </p>
              <div className="mt-auto pt-3">
                <div aria-hidden="true" className="flex h-1.5 gap-0.5 overflow-hidden rounded-full">
                  {latency.parts.map((part, i) => (
                    <span key={part.id} style={{ flexGrow: part.ms }} className={cn("transition-colors duration-300", call.replied ? partColor[i] : "bg-socket")} />
                  ))}
                </div>
                <ul className="mt-2 flex justify-between text-[13.5px] tabular-nums">
                  {latency.parts.map((part) => (
                    <li key={part.id}>
                      {part.short} {call.replied ? part.ms : "–"}
                    </li>
                  ))}
                </ul>
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
