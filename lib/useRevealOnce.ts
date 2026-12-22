"use client";

import { useEffect, useRef, useState } from "react";

/**
 * static: final state (server HTML, no JS, reduced motion).
 * armed: hidden at the start position, waiting to scroll into view.
 * played: the entrance runs once.
 */
export type RevealPhase = "static" | "armed" | "played";

/**
 * Play an entrance once when the element scrolls into view. Put the phase on
 * the element as data-reveal; the CSS in app/globals.css does the rest.
 */
export function useRevealOnce<T extends Element>(threshold = 0.3) {
  const ref = useRef<T>(null);
  const [phase, setPhase] = useState<RevealPhase>("static");

  useEffect(() => {
    const node = ref.current;
    if (!node || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setPhase("played");
          observer.disconnect();
        } else {
          setPhase("armed");
        }
      },
      { threshold },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [threshold]);

  return { ref, phase };
}
