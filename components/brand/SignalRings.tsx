"use client";

/**
 * SignalRings: the live, animated version of the Opsode hero ring.
 *
 * - Concentric rings whose radius is pushed by a travelling voice waveform,
 *   strongest on the horizontal axis (like the logo's waveform through the ring).
 * - The waves move outward from the centre, ring by ring, like sound.
 * - `level` (0..1) controls how loud the "voice" is. Leave it undefined to let the
 *   component simulate speech bursts on its own; pass a value (e.g. from a Web Audio
 *   AnalyserNode during a live call) to drive it for real.
 * - Stops its frame loop when off-screen or when the tab is hidden. With
 *   prefers-reduced-motion it draws one still frame, also when the setting changes.
 * - Starts when the page has loaded and is idle, then fades in.
 *
 * Usage:
 *   <SignalRings className="absolute inset-0" />
 *   <SignalRings level={micLevel} tone="light" />
 */

import { useEffect, useRef } from "react";

type Props = {
  className?: string;
  /** 0..1 voice level. Undefined = simulated speech. */
  level?: number;
  /** "dark" = for espresso backgrounds, "light" = for cream backgrounds. */
  tone?: "dark" | "light";
  /** Number of rings. 36–48 looks best. */
  rings?: number;
  /** Inner ring radius as a fraction of the shorter side. */
  inner?: number;
};

export default function SignalRings({
  className,
  level,
  tone = "dark",
  rings = 42,
  inner = 0.16,
}: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const levelRef = useRef<number | undefined>(level);

  useEffect(() => {
    levelRef.current = level;
  }, [level]);

  useEffect(() => {
    const canvas = canvasRef.current!;
    const ctx = canvas.getContext("2d", { alpha: true })!;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let reduce = motion.matches;

    const POINTS = 300;
    const cos = new Float32Array(POINTS);
    const sin = new Float32Array(POINTS);
    const env = new Float32Array(POINTS);
    for (let i = 0; i < POINTS; i++) {
      const a = (i / POINTS) * Math.PI * 2;
      cos[i] = Math.cos(a);
      sin[i] = Math.sin(a);
      // strongest left and right, like a waveform running through the ring
      env[i] = Math.exp(-(sin[i] * sin[i]) / 0.16);
    }

    const ringColor = tone === "dark" ? [255, 90, 31] : [201, 54, 5];
    const hot = tone === "dark" ? [255, 196, 168] : [255, 90, 31];

    let w = 0, h = 0, dpr = 1, raf = 0, inView = false, tabVisible = !document.hidden, running = true, started = false;
    let smooth = 0.2;          // smoothed voice level
    let sim = 0.2, simTarget = 0.2, simUntil = 0;

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      const r = canvas.getBoundingClientRect();
      w = Math.max(1, r.width); h = Math.max(1, r.height);
      canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
    };

    const simulate = (t: number) => {
      // speech-like bursts: talk 0.4–1.6 s, pause 0.2–0.9 s
      if (t > simUntil) {
        const talking = simTarget < 0.3;
        simTarget = talking ? 0.55 + Math.random() * 0.45 : 0.08 + Math.random() * 0.1;
        simUntil = t + (talking ? 400 + Math.random() * 1200 : 200 + Math.random() * 700);
      }
      // syllable flutter
      const flutter = 0.75 + 0.25 * Math.sin(t / 70) * Math.sin(t / 113);
      sim += (simTarget * flutter - sim) * 0.12;
      return sim;
    };

    const draw = (t: number) => {
      const target = levelRef.current ?? simulate(t);
      smooth += (target - smooth) * 0.15;
      const L = reduce ? 0.45 : smooth;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);
      const cx = w / 2, cy = h / 2, S = Math.min(w, h);
      const r0 = S * inner, gap = (S * 0.5 - r0) / rings;
      const ts = reduce ? 0 : t / 1000;

      // soft glow behind everything (cheap radial gradient, no blur filter)
      const g = ctx.createRadialGradient(cx, cy, r0 * 0.9, cx, cy, S * 0.55);
      g.addColorStop(0, `rgba(${ringColor},${0.22 + L * 0.18})`);
      g.addColorStop(0.45, `rgba(${ringColor},${0.06 + L * 0.05})`);
      g.addColorStop(1, `rgba(${ringColor},0)`);
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, w, h);

      ctx.globalCompositeOperation = tone === "dark" ? "lighter" : "source-over";
      ctx.lineWidth = 1;
      for (let k = 0; k < rings; k++) {
        const base = r0 + gap * (k + 1);
        const fade = Math.exp(-k / 15);
        // waves travel outward: each ring sees the signal a little later
        const ph = ts * 3.2 - k * 0.22;
        const amp = gap * (1.6 + 5.5 * L) * (1 - k / (rings * 1.25));
        ctx.beginPath();
        for (let i = 0; i <= POINTS; i++) {
          const j = i % POINTS;
          const a = (j / POINTS) * Math.PI * 2;
          const wave =
            Math.sin(a * 23 + ph * 2.1) * 1.0 +
            Math.sin(a * 41 - ph * 1.3 + k * 0.17) * 0.55 +
            Math.sin(a * 67 + ph * 3.7) * 0.3;
          const r = base + amp * env[j] * wave * (0.55 + 0.45 * Math.sin(k * 0.4 + ts));
          const x = cx + r * cos[j], y = cy + r * sin[j];
          if (i === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        const mix = Math.max(0, 1 - k / 6);
        const c = ringColor.map((v, n) => Math.round(v + (hot[n] - v) * mix * L));
        ctx.strokeStyle = `rgba(${c},${(0.85 * fade + 0.06) * (tone === "dark" ? 0.9 : 0.75)})`;
        ctx.stroke();
      }
      // keep the core dark/clean, like the logo's open centre
      ctx.globalCompositeOperation = "destination-out";
      const core = ctx.createRadialGradient(cx, cy, 0, cx, cy, r0 * 0.98);
      core.addColorStop(0, "rgba(0,0,0,0.95)");
      core.addColorStop(0.8, "rgba(0,0,0,0.85)");
      core.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = core;
      ctx.beginPath(); ctx.arc(cx, cy, r0 * 0.98, 0, Math.PI * 2); ctx.fill();
      ctx.globalCompositeOperation = "source-over";

      // the bright inner ring, like the logo
      ctx.save();
      ctx.shadowColor = `rgba(${ringColor},0.9)`;
      ctx.shadowBlur = 18 + 22 * L;
      ctx.strokeStyle = tone === "dark" ? `rgba(255,${150 + 40 * L},${110 + 40 * L},1)` : "#C93605";
      ctx.lineWidth = Math.max(2, S * 0.008);
      ctx.beginPath();
      ctx.arc(cx, cy, r0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    };

    const loop = (t: number) => {
      draw(t);
      raf = requestAnimationFrame(loop);
    };
    /** Run the loop only while someone can see it move. */
    const sync = () => {
      const run = started && running && inView && tabVisible && !reduce;
      if (run && !raf) raf = requestAnimationFrame(loop);
      else if (!run && raf) {
        cancelAnimationFrame(raf);
        raf = 0;
      }
    };

    const ro = new ResizeObserver(() => { resize(); draw(reduce ? 0 : performance.now()); });
    const io = new IntersectionObserver(([e]) => { inView = e.isIntersecting; sync(); }, { rootMargin: "100px" });
    io.observe(canvas);
    const onVis = () => { tabVisible = document.visibilityState === "visible"; sync(); };
    document.addEventListener("visibilitychange", onVis);
    const onMotion = () => {
      reduce = motion.matches;
      if (started) draw(reduce ? 0 : performance.now());
      sync();
    };
    motion.addEventListener("change", onMotion);

    // The first ring frame is heavy for a small GPU. Start once the page itself
    // has painted, so the two do not compete, and fade the ring in.
    const start = () => {
      if (!running) return;
      resize();
      ro.observe(canvas);
      canvas.style.opacity = "1";
      started = true;
      if (reduce) draw(0);
      sync();
    };
    let idle = 0, delay = 0;
    const whenIdle = () => {
      if ("requestIdleCallback" in window) idle = window.requestIdleCallback(start, { timeout: 1000 });
      else delay = setTimeout(start, 200) as unknown as number;
    };
    if (document.readyState === "complete") whenIdle();
    else window.addEventListener("load", whenIdle, { once: true });

    return () => {
      running = false;
      window.removeEventListener("load", whenIdle);
      if (idle) window.cancelIdleCallback(idle);
      clearTimeout(delay);
      cancelAnimationFrame(raf);
      ro.disconnect(); io.disconnect();
      document.removeEventListener("visibilitychange", onVis);
      motion.removeEventListener("change", onMotion);
    };
  }, [tone, rings, inner]);

  return <canvas ref={canvasRef} className={className} style={{ width: "100%", height: "100%", display: "block", opacity: 0, transition: "opacity 400ms ease-out" }} aria-hidden="true" />;
}
