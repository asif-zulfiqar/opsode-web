"use client";

import { useId, type CSSProperties } from "react";
import { byok } from "@/content/byok";
import { bayColors as C, useDrawIn } from "@/components/home/PatchBay";

const { switching: content } = byok;

type Point = { x: number; y: number };
type Box = { x: number; y: number; w: number; h: number };

type Geometry = {
  w: number;
  h: number;
  layer: Box;
  socket: Point;
  primary: Box;
  fallback: Box;
  /** Jack centre inside a module box. */
  jack: (b: Box) => Point;
  /** Cable path from the socket to a jack. */
  path: (a: Point, b: Point) => string;
  /** Where the PRIMARY / FALLBACK tag sits above a module box. */
  tag: (b: Box) => Point & { anchor?: "end" };
  /** Text positions inside a module box. */
  name: (b: Box) => Point & { anchor?: "end" };
  detail: (b: Box) => Point & { anchor?: "end" };
};

/** Side by side: layer left, the two modules stacked right. */
const wide: Geometry = {
  w: 560,
  h: 300,
  layer: { x: 0, y: 118, w: 210, h: 64 },
  socket: { x: 180, y: 150 },
  primary: { x: 330, y: 40, w: 230, h: 52 },
  fallback: { x: 330, y: 208, w: 230, h: 52 },
  jack: (b) => ({ x: b.x + 26, y: b.y + b.h / 2 }),
  path: (a, b) => {
    const sag = 40 + Math.abs(b.y - a.y) * 0.25;
    return `M${a.x},${a.y} C${a.x + 110},${a.y + sag} ${b.x - 110},${b.y + sag} ${b.x},${b.y}`;
  },
  tag: (b) => ({ x: b.x + 2, y: b.y - 11 }),
  name: (b) => ({ x: b.x + 48, y: b.y + 31 }),
  detail: (b) => ({ x: b.x + b.w - 18, y: b.y + 31, anchor: "end" }),
};

/** Stacked: layer on top, the two modules side by side below. */
const narrow: Geometry = {
  w: 320,
  h: 282,
  layer: { x: 0, y: 0, w: 320, h: 64 },
  socket: { x: 288, y: 32 },
  primary: { x: 0, y: 206, w: 152, h: 72 },
  fallback: { x: 168, y: 206, w: 152, h: 72 },
  jack: (b) => ({ x: b.x + 24, y: b.y + 26 }),
  path: (a, b) => `M${a.x},${a.y} C${a.x},${a.y + 150} ${b.x},${b.y - 130} ${b.x},${b.y}`,
  // Right-aligned, clear of the cables that drop into the left-hand jacks.
  tag: (b) => ({ x: b.x + b.w - 2, y: b.y - 11, anchor: "end" }),
  name: (b) => ({ x: b.x + 46, y: b.y + 31 }),
  detail: (b) => ({ x: b.x + 46, y: b.y + 53 }),
};

function Diagram({ g, className }: { g: Geometry; className: string }) {
  const uid = useId();
  const modules = [
    { ...content.primary, box: g.primary, fallback: false },
    { ...content.fallback, box: g.fallback, fallback: true },
  ];
  const cables = modules.map((m, i) => ({ ...m, index: i, d: g.path(g.socket, g.jack(m.box)) }));

  return (
    <svg
      viewBox={`0 0 ${g.w} ${g.h}`}
      width={g.w}
      height={g.h}
      aria-hidden="true"
      focusable="false"
      className={className}
    >
      <defs>
        {cables.map((c) => (
          <mask key={c.index} id={`${uid}-reveal-${c.index}`} maskUnits="userSpaceOnUse" x="0" y="0" width={g.w} height={g.h}>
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

      {/* Cables under the sockets, so their ends tuck into the jacks */}
      {cables.map((c) => (
        <g key={c.index} mask={`url(#${uid}-reveal-${c.index})`}>
          <path d={c.d} fill="none" stroke="#000" strokeOpacity={0.45} strokeWidth={9} transform="translate(0,6)" />
          <path
            d={c.d}
            fill="none"
            stroke={c.fallback ? C.fallbackCable : "var(--color-signal)"}
            strokeWidth={6}
            strokeLinecap="round"
            strokeDasharray={c.fallback ? "2 10" : undefined}
          />
          {!c.fallback && (
            <path d={c.d} fill="none" stroke={C.highlight} strokeOpacity={0.55} strokeWidth={1.5} transform="translate(0,-1.5)" />
          )}
        </g>
      ))}

      {/* Layer socket */}
      <rect
        x={g.layer.x + 0.5}
        y={g.layer.y + 0.5}
        width={g.layer.w - 1}
        height={g.layer.h - 1}
        rx={14}
        fill={C.layerFill}
        stroke="var(--color-bark)"
      />
      <text x={g.layer.x + 22} y={g.layer.y + 27} fill="var(--color-tan)" fontSize={11} letterSpacing={1} className="font-mono">
        {content.layer.tag}
      </text>
      <text x={g.layer.x + 22} y={g.layer.y + 48} fill="var(--color-cream)" fontSize={17} fontWeight={500} className="font-sans">
        {content.layer.name}
      </text>
      <circle cx={g.socket.x} cy={g.socket.y} r={13} fill={C.socketFill} stroke={C.socketRing} strokeWidth={2} />
      <circle cx={g.socket.x} cy={g.socket.y} r={6} fill="var(--color-signal)" />

      {/* Provider modules */}
      {modules.map((m) => {
        const jack = g.jack(m.box);
        const name = g.name(m.box);
        const detail = g.detail(m.box);
        const tag = g.tag(m.box);
        return (
          <g key={m.name}>
            <text x={tag.x} y={tag.y} textAnchor={tag.anchor} fill={C.dimText} fontSize={10.5} letterSpacing={1} className="font-mono">
              {m.tag}
            </text>
            <rect
              x={m.box.x + 0.5}
              y={m.box.y + 0.5}
              width={m.box.w - 1}
              height={m.box.h - 1}
              rx={12}
              fill={m.fallback ? C.moduleOff : C.moduleOn}
              stroke={m.fallback ? C.borderOff : C.socketRing}
            />
            <circle cx={jack.x} cy={jack.y} r={9} fill={C.socketFill} stroke="var(--color-signal)" strokeWidth={2} />
            <circle cx={jack.x} cy={jack.y} r={4} fill="var(--color-signal)" />
            <text
              x={name.x}
              y={name.y}
              fill={m.fallback ? C.dimText : "var(--color-cream)"}
              fontSize={16}
              fontWeight={500}
              className="font-sans"
            >
              {m.name}
            </text>
            <text
              x={detail.x}
              y={detail.y}
              textAnchor={detail.anchor}
              fill={m.fallback ? C.dimText : "var(--color-tan)"}
              fontSize={11.5}
              className="font-mono"
            >
              {m.detail}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

/**
 * One layer with a primary cable and a dashed fallback cable. The cables draw
 * in once when the diagram scrolls into view.
 */
export function FallbackCable() {
  const { ref, phase } = useDrawIn<HTMLDivElement>();

  return (
    <figure ref={ref} data-cables={phase}>
      <div role="img" aria-label={content.diagramLabel}>
        <Diagram g={wide} className="hidden h-auto w-full sm:block" />
        <Diagram g={narrow} className="mx-auto block h-auto w-full max-w-[400px] sm:hidden" />
      </div>
      <figcaption className="mt-6 text-center font-mono text-[11px] leading-[1.4] tracking-[0.08em] text-dust sm:text-[11.5px]">
        {content.caption}
      </figcaption>
    </figure>
  );
}
