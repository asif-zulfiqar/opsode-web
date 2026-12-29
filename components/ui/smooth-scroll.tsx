"use client";

/**
 * Smooth scrolling for Opsode, same feel as the LeapsDev site (Lenis, lerp 0.1, native on touch),
 * plus GSAP ScrollTrigger sync so the pinned horizontal story and other scroll animations
 * stay locked to Lenis instead of jittering.
 *
 * Mount once in app/layout.tsx: <SmoothScroll />
 * Needs: npm i lenis gsap
 * Under prefers-reduced-motion nothing is mounted, so scrolling stays native and instant.
 */

import { ReactLenis, useLenis } from "lenis/react";
import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useReducedMotion } from "@/hooks/useReducedMotion";

gsap.registerPlugin(ScrollTrigger);

export function SmoothScroll() {
  const reduced = useReducedMotion();
  if (reduced) return null;
  return (
    <ReactLenis root options={{ lerp: 0.1, smoothWheel: true, syncTouch: false, autoRaf: false }}>
      <GsapSync />
      <AnchorLinks />
    </ReactLenis>
  );
}

/** Drive Lenis from GSAP's ticker and tell ScrollTrigger about every Lenis scroll. */
function GsapSync() {
  const lenis = useLenis();
  useEffect(() => {
    if (!lenis) return;
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    ScrollTrigger.refresh();
    return () => {
      lenis.off("scroll", ScrollTrigger.update);
      gsap.ticker.remove(tick);
    };
  }, [lenis]);
  return null;
}

/** In-page "#section" links glide with Lenis; the header offset comes from html { scroll-padding-top }. */
function AnchorLinks() {
  const lenis = useLenis();
  useEffect(() => {
    if (!lenis) return;
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as Element | null)?.closest?.("a[href^='#']");
      if (!(a instanceof HTMLAnchorElement) || a.hasAttribute("data-native-anchor")) return;
      const hash = a.getAttribute("href")!;
      const target = hash.length > 1 ? document.getElementById(decodeURIComponent(hash.slice(1))) : null;
      if (!target) return;
      e.preventDefault();
      lenis.scrollTo(target);
      history.pushState(null, "", hash);
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, [lenis]);
  return null;
}
