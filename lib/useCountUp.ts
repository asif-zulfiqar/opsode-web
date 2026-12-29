"use client";

import { useEffect, useState } from "react";

/** Progress of a count, 0 to 1, eased out. Starts when `run` turns true and plays once. */
export function useCountUp(run: boolean, duration = 1400) {
  const [t, setT] = useState(0);

  useEffect(() => {
    if (!run) return;
    let frame = 0;
    let start = 0;
    const tick = (now: number) => {
      start ||= now;
      const p = Math.min(1, (now - start) / duration);
      setT(1 - (1 - p) ** 4);
      if (p < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [run, duration]);

  return t;
}
