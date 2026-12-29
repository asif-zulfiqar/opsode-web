"use client";

import { useEffect, useId, useRef, useState, type CSSProperties } from "react";
import { home } from "@/content/home";
import { cn } from "@/lib/cn";
import { LayerIcon, layerIcons } from "@/components/ui/LayerIcon";
import { Led } from "@/components/ui/Led";

const { patchBay: content } = home;

/* Geometry from docs/design-refs/opsode-home-mockup.html (viewBox 1152 × 470). */
const VIEW_W = 1152;
const VIEW_H = 470;
const LAYER_W = 300;
const LAYER_H = 64;
const SOCKET_X = 268;
const MODULE_X = 840;
const MODULE_W = 312;
const MODULE_H = 44;
const JACK_X = 866;
const layerY = (i: number) => 14 + i * 84;
const moduleY = (i: number) => 4 + i * 51;

/** Bay colours, shared with the /byok fallback diagram. */
export const bayColors = {
  layerFill: "#221A15",
  socketFill: "#120D0A",
  socketRing: "#4A3C33",
  moduleOn: "#2A201A",
  moduleOff: "#1B1410",
  borderOff: "#2C221C",
  fallbackCable: "#8A3A18",
  highlight: "#FFB08A",
  hot: "#FF7A45",
  dimText: "#8F7F72",
  dimDetail: "#8F7F72",
} as const;
const C = bayColors;

type Hover = { kind: "layer" | "provider"; id: string } | null;
type DrawPhase = "static" | "armed" | "drawn";

const cables = content.links.map((link, i) => {
  const a = content.layers.findIndex((l) => l.id === link.layer);
  const b = content.providers.findIndex((p) => p.id === link.provider);
  const x1 = SOCKET_X;
  const y1 = layerY(a) + LAYER_H / 2;
  const x2 = JACK_X;
  const y2 = moduleY(b) + MODULE_H / 2;
  const sag = 60 + Math.abs(y2 - y1) * 0.25;
  return {
    ...link,
    index: i,
    d: `M${x1},${y1} C${x1 + 220},${y1 + sag} ${x2 - 220},${y2 + sag} ${x2},${y2}`,
  };
});

function providerState(id: string): "on" | "fallback" | "off" {
  const links = content.links.filter((l) => l.provider === id);
  if (links.some((l) => !l.fallback)) return "on";
  return links.length ? "fallback" : "off";
}

/**
 * Draw the cables once when the bay scrolls into view. Server HTML and reduced
 * motion show them already plugged in.
 */
export function useDrawIn<T extends Element>() {
  const ref = useRef<T>(null);
  const [phase, setPhase] = useState<DrawPhase>("static");

  useEffect(() => {
    const node = ref.current;
    if (!node || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setPhase("drawn");
          observer.disconnect();
        } else {
          setPhase("armed");
        }
      },
      { threshold: 0.35 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return { ref, phase };
}

function BayDiagram() {
  const uid = useId();
  const { ref, phase } = useDrawIn<SVGSVGElement>();
  const [hover, setHover] = useState<Hover>(null);

  const hot = new Set(
    hover
      ? cables
          .filter((c) => (hover.kind === "layer" ? c.layer === hover.id : c.provider === hover.id))
          .map((c) => c.index)
      : [],
  );
  const focusing = hot.size > 0;
  const leave = () => setHover(null);

  return (
    <svg
      ref={ref}
      data-cables={phase}
      viewBox={`0 0 ${VIEW_W} ${VIEW_H}`}
      width={VIEW_W}
      height={VIEW_H}
      aria-hidden="true"
      focusable="false"
      className="hidden h-auto w-full lg:block"
    >
      <defs>
        {cables.map((c) => (
          <mask key={c.index} id={`${uid}-reveal-${c.index}`} maskUnits="userSpaceOnUse" x="0" y="0" width={VIEW_W} height={VIEW_H}>
            <path
              d={c.d}
              pathLength={1}
              fill="none"
              stroke="#fff"
              strokeWidth={30}
              strokeLinecap="round"
              className="cable-reveal"
              style={{ "--i": c.index } as CSSProperties}
            />
          </mask>
        ))}
      </defs>

      {/* Cables sit under the sockets, so their ends tuck into the jacks */}
      {cables.map((c) => {
        const isHot = hot.has(c.index);
        return (
          <g
            key={c.index}
            mask={`url(#${uid}-reveal-${c.index})`}
            style={{
              opacity: focusing && !isHot ? 0.2 : 1,
              filter: isHot ? "drop-shadow(0 0 6px rgb(255 90 31 / 0.55))" : "none",
              transition: "opacity 200ms ease, filter 200ms ease",
            }}
          >
            <path d={c.d} fill="none" stroke="#000" strokeOpacity={0.45} strokeWidth={9} transform="translate(0,6)" />
            <path
              d={c.d}
              fill="none"
              stroke={c.fallback ? (isHot ? "#B44A1E" : C.fallbackCable) : isHot ? C.hot : "var(--color-signal)"}
              strokeWidth={6}
              strokeLinecap="round"
              strokeDasharray={c.fallback ? "2 10" : undefined}
              style={{ transition: "stroke 200ms ease" }}
            />
            {!c.fallback && (
              <path
                d={c.d}
                fill="none"
                stroke={C.highlight}
                strokeOpacity={isHot ? 0.85 : 0.55}
                strokeWidth={1.5}
                transform="translate(0,-1.5)"
              />
            )}
          </g>
        );
      })}

      {/* Layer sockets */}
      {content.layers.map((layer, i) => {
        const y = layerY(i);
        const isHover = hover?.kind === "layer" && hover.id === layer.id;
        return (
          <g key={layer.id} onPointerEnter={() => setHover({ kind: "layer", id: layer.id })} onPointerLeave={leave}>
            <rect
              x={0.5}
              y={y + 0.5}
              width={LAYER_W - 1}
              height={LAYER_H - 1}
              rx={14}
              fill={C.layerFill}
              stroke={isHover ? C.socketRing : "var(--color-bark)"}
              style={{ transition: "stroke 200ms ease" }}
            />
            <image href={`/images/brand/${layerIcons[layer.id].file}`} x={20} y={y + 20} width={24} height={24} preserveAspectRatio="xMidYMid meet" />
            <text x={58} y={y + 38} fill="var(--color-cream)" fontSize={17} fontWeight={500} className="font-sans">
              {layer.name}
            </text>
            <circle cx={SOCKET_X} cy={y + 32} r={13} fill={C.socketFill} stroke={C.socketRing} strokeWidth={2} />
            <circle cx={SOCKET_X} cy={y + 32} r={6} fill="var(--color-signal)" />
          </g>
        );
      })}

      {/* Provider modules */}
      {content.providers.map((provider, i) => {
        const y = moduleY(i);
        const state = providerState(provider.id);
        const on = state === "on";
        const lit = state !== "off";
        const isHover = hover?.kind === "provider" && hover.id === provider.id;
        return (
          <g key={provider.id} onPointerEnter={() => setHover({ kind: "provider", id: provider.id })} onPointerLeave={leave}>
            <rect
              x={MODULE_X + 0.5}
              y={y + 0.5}
              width={MODULE_W - 1}
              height={MODULE_H - 1}
              rx={12}
              fill={on ? C.moduleOn : C.moduleOff}
              stroke={isHover && lit ? "var(--color-umber)" : on ? C.socketRing : C.borderOff}
              style={{ transition: "stroke 200ms ease" }}
            />
            <circle
              cx={JACK_X}
              cy={y + 22}
              r={9}
              fill={C.socketFill}
              stroke={lit ? "var(--color-signal)" : "var(--color-bark)"}
              strokeWidth={2}
            />
            {lit && <circle cx={JACK_X} cy={y + 22} r={4} fill="var(--color-signal)" />}
            <text x={888} y={y + 27} fill={on ? "var(--color-cream)" : C.dimText} fontSize={15.5} fontWeight={500} className="font-sans">
              {provider.name}
            </text>
            <text
              x={MODULE_X + MODULE_W - 20}
              y={y + 27}
              textAnchor="end"
              fill={on ? "var(--color-tan)" : C.dimDetail}
              fontSize={13}
              className="font-sans"
            >
              {provider.detail}
            </text>
          </g>
        );
      })}

      <text x={VIEW_W / 2} y={462} textAnchor="middle" fill={C.dimText} fontSize={14} className="font-sans">
        {content.caption}
      </text>
    </svg>
  );
}

/** Short cable from a layer's socket to its provider, for the stacked layout. */
function CableStub({ fallback }: { fallback?: boolean }) {
  return (
    <svg width="30" height="16" viewBox="0 0 30 16" preserveAspectRatio="none" aria-hidden="true" focusable="false" className="-mx-px w-[22px] flex-none sm:w-[30px]">
      <line x1="0" y1="11" x2="30" y2="11" stroke="#000" strokeOpacity={0.45} strokeWidth={7} />
      <line
        x1="1"
        y1="7"
        x2="29"
        y2="7"
        stroke={fallback ? C.fallbackCable : "var(--color-signal)"}
        strokeWidth={6}
        strokeLinecap="round"
        strokeDasharray={fallback ? "2 8" : undefined}
      />
      {!fallback && <line x1="3" y1="5.5" x2="27" y2="5.5" stroke={C.highlight} strokeOpacity={0.55} strokeWidth={1.5} />}
    </svg>
  );
}

/**
 * Layer → provider list. Shown below lg instead of the diagram, and kept for
 * screen readers on desktop, where the diagram is decorative.
 */
function BayList() {
  return (
    <>
      <ul className="grid grid-cols-1 gap-3 lg:sr-only" aria-label={content.diagramLabel}>
        {content.layers.map((layer) => {
          const links = content.links.filter((l) => l.layer === layer.id);
          return (
            <li key={layer.id} className="rounded-[14px] bg-[#221A15] p-4 shadow-[inset_0_0_0_1px_var(--color-bark)]">
              <p className="flex items-center gap-3 text-[17px] leading-tight font-medium text-cream">
                <LayerIcon layer={layer.id} className="size-5" />
                {layer.name}
              </p>
              <ul className="mt-3.5 grid grid-cols-1 gap-2">
                {links.map((link) => {
                  const provider = content.providers.find((p) => p.id === link.provider)!;
                  return (
                    <li key={link.provider} className="flex items-center">
                      <span
                        aria-hidden="true"
                        className="relative z-10 grid size-[26px] flex-none place-items-center rounded-full bg-[#120D0A] shadow-[inset_0_0_0_2px_#4A3C33]"
                      >
                        <span className="size-3 rounded-full bg-signal" />
                      </span>
                      <CableStub fallback={link.fallback} />
                      <span
                        className={cn(
                          "relative z-10 flex h-11 min-w-0 flex-1 items-center gap-2.5 rounded-[12px] px-3",
                          link.fallback
                            ? "bg-[#1B1410] shadow-[inset_0_0_0_1px_#2C221C]"
                            : "bg-roast shadow-[inset_0_0_0_1px_#4A3C33]",
                        )}
                      >
                        <Led size={7} />
                        <span className="sr-only">{link.fallback ? content.fallbackTo : content.connectedTo}</span>
                        <span
                          className={cn(
                            "flex-none text-[15.5px] font-medium",
                            link.fallback ? "text-dust" : "text-cream",
                          )}
                        >
                          {provider.name}
                        </span>
                        <span className="ml-auto truncate pl-2 text-[13px] text-tan">{provider.detail}</span>
                      </span>
                    </li>
                  );
                })}
              </ul>
            </li>
          );
        })}
      </ul>
      <p className="mt-5 text-center text-[14px] leading-[1.4] text-tan lg:hidden">
        {content.caption}
      </p>
    </>
  );
}

/** The BYOK patch bay: SVG diagram on desktop, stacked list below lg. */
export function PatchBay() {
  return (
    <>
      <BayDiagram />
      <BayList />
    </>
  );
}
