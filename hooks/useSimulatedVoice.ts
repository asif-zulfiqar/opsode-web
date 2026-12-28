"use client";

import { useEffect, useState } from "react";
import { useReducedMotion } from "./useReducedMotion";

/**
 * A shared, speech-like voice level (0..1) so the hero ring and the STT/LLM/TTS
 * meters move together. Updates ~20 times a second (cheap for React);
 * SignalRings smooths it to 60 fps on its own.
 *
 * Later, replace this with the real level from a Web Audio AnalyserNode
 * during a live browser call.
 */
export function useSimulatedVoice(enabled = true) {
  const [level, setLevel] = useState(0.2);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (!enabled || reduced) return;
    let target = 0.2, cur = 0.2, until = 0;
    const id = window.setInterval(() => {
      const t = performance.now();
      if (t > until) {
        const talking = target < 0.3;
        target = talking ? 0.55 + Math.random() * 0.45 : 0.08 + Math.random() * 0.1;
        until = t + (talking ? 400 + Math.random() * 1200 : 200 + Math.random() * 700);
      }
      const flutter = 0.75 + 0.25 * Math.sin(t / 70) * Math.sin(t / 113);
      cur += (target * flutter - cur) * 0.35;
      setLevel(cur);
    }, 50);
    return () => window.clearInterval(id);
  }, [enabled, reduced]);

  // Reduced motion: one steady mid level, so the ring and meters still read as "on".
  return reduced ? 0.45 : level;
}
