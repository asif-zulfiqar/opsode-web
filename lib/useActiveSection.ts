"use client";

import { useEffect, useState } from "react";

/**
 * Id of the section being read: the last section whose top has scrolled past
 * `line` px from the top of the viewport, or the last section once the page
 * is scrolled to the end. `line` may be a function, read on every check, so
 * it can follow the viewport width.
 */
export function useActiveSection(ids: string[], line: number | (() => number) = 140) {
  const [active, setActive] = useState(ids[0]);

  useEffect(() => {
    const sections = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);
    let frame = 0;

    const update = () => {
      frame = 0;
      const offset = typeof line === "function" ? line() : line;
      const atEnd = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
      const passed = sections.filter((section) => section.getBoundingClientRect().top <= offset);
      const current = atEnd ? sections[sections.length - 1] : (passed[passed.length - 1] ?? sections[0]);
      if (current) setActive(current.id);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [ids, line]);

  return active;
}
