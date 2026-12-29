"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import type { CallLine } from "@/content/home";

const RING_MS = 700;
/** Pause before the caller speaks. */
const CALLER_GAP_MS = 500;
/** Speaking time of a line: a short run-up, then its length. */
const speakMs = (text: string) => 500 + text.length * 62;
/** The last line stays readable before the bar closes. */
const HANG_UP_MS = 2200;

/** When each line starts and ends, in ms from the start of the call. */
function buildTimeline(lines: CallLine[], replyMs: number) {
  const timeline: Array<CallLine & { start: number; end: number }> = [];
  for (const line of lines) {
    const previous = timeline.at(-1);
    const gap = line.from === "agent" ? replyMs : CALLER_GAP_MS;
    const start = previous ? previous.end + gap : RING_MS;
    timeline.push({ ...line, start, end: start + speakMs(line.text) });
  }
  return timeline;
}

/**
 * Plays a scripted sample call against one clock: which lines have been said,
 * who is speaking, and a speech-like level for the ring. The agent answers
 * `replyMs` after the caller stops, the figure the bar shows.
 * Replace with the real call (transcript events, AnalyserNode level) once wired.
 */
export function useSampleCall(lines: CallLine[], replyMs: number) {
  const [onCall, setOnCall] = useState(false);
  const [t, setT] = useState(0);

  const timeline = useMemo(() => buildTimeline(lines, replyMs), [lines, replyMs]);
  const total = timeline[timeline.length - 1].end + HANG_UP_MS;

  useEffect(() => {
    if (!onCall) return;
    const startedAt = performance.now();
    const id = window.setInterval(() => {
      const now = performance.now() - startedAt;
      setT(Math.min(now, total));
      if (now >= total) setOnCall(false);
    }, 50);
    return () => window.clearInterval(id);
  }, [onCall, total]);

  const start = useCallback(() => {
    setT(0);
    setOnCall(true);
  }, []);
  const end = useCallback(() => setOnCall(false), []);

  const said = timeline.filter((line) => t >= line.start);
  const speaker = timeline.find((line) => t >= line.start && t < line.end)?.from ?? null;
  // Syllables over phrases, so the ring swells and dips like speech.
  const level = speaker
    ? 0.62 + 0.24 * Math.sin(t / 310) + 0.14 * Math.sin(t / 70) * Math.sin(t / 113)
    : 0.12;

  return {
    onCall,
    start,
    end,
    said,
    speaker,
    level,
    /** The agent has answered the caller at least once. */
    replied: said.some((line, i) => i > 0 && line.from === "agent"),
    finished: t >= timeline[timeline.length - 1].end,
    seconds: Math.floor(t / 1000),
  };
}
