import { security, type FlowNode } from "@/content/security";
import { Panel } from "@/components/ui/Panel";

const { flow } = security;
const { nodes, edges } = flow;

/* Text knocked out of whatever line runs behind it. */
const knockout = { paintOrder: "stroke", stroke: "#17110E", strokeWidth: 8, strokeLinejoin: "round" } as const;

function nodeColours(node: FlowNode) {
  if (node.id === "opsode") return { fill: "var(--color-signal)", stroke: "var(--color-signal)", name: "fill-espresso", detail: "fill-espresso" };
  return { fill: "var(--color-roast)", stroke: node.yours ? "var(--color-umber)" : "var(--color-bark)", name: "fill-cream", detail: "fill-tan" };
}

function Socket({ cx, cy }: { cx: number; cy: number }) {
  return (
    <>
      <circle cx={cx} cy={cy} r="6" fill="#17110E" stroke="var(--color-umber)" strokeWidth="1.5" />
      <circle cx={cx} cy={cy} r="3" fill="var(--color-signal)" />
    </>
  );
}

/* Desktop: left to right, 1020 × 260. A socket on the sending side, an arrow on the receiving side. */
const H = { w: 170, h: 96, y: 112, x: [20, 290, 560, 830], bracket: { x: 538, y: 48, width: 474, height: 184 } };

function HorizontalFlow() {
  const cy = H.y + H.h / 2;
  return (
    <svg aria-hidden="true" focusable="false" viewBox="0 0 1020 260" className="hidden h-auto w-full sm:block">
      <rect {...H.bracket} rx="18" fill="rgb(244 238 227 / 0.03)" stroke="var(--color-tan)" strokeOpacity="0.7" strokeWidth="1.5" strokeDasharray="6 5" />
      <text x={H.bracket.x + 20} y={H.bracket.y + 30} className="fill-tan font-mono text-[13px] tracking-[0.06em] uppercase">
        {flow.yoursLabel}
      </text>

      {edges.map((label, i) => {
        const x1 = H.x[i] + H.w;
        const x2 = H.x[i + 1];
        return (
          <g key={label}>
            <line x1={x1} y1={cy} x2={x2 - 3} y2={cy} stroke="var(--color-signal)" strokeWidth="3" strokeLinecap="round" />
            <path d={`M${x2 - 13},${cy - 7} L${x2 - 3},${cy} L${x2 - 13},${cy + 7}`} fill="none" stroke="var(--color-signal)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
            <text x={(x1 + x2) / 2} y={cy - 18} textAnchor="middle" style={knockout} className="fill-oat font-mono text-[12.5px]">
              {label}
            </text>
          </g>
        );
      })}

      {nodes.map((node, i) => {
        const c = nodeColours(node);
        return (
          <g key={node.id}>
            <rect x={H.x[i]} y={H.y} width={H.w} height={H.h} rx="14" fill={c.fill} stroke={c.stroke} strokeWidth="1.5" />
            <text x={H.x[i] + 20} y={H.y + 43} className={`${c.name} font-sans text-[19px] font-semibold`}>
              {node.name}
            </text>
            <text x={H.x[i] + 20} y={H.y + 67} className={`${c.detail} font-mono text-[12.5px]`}>
              {node.detail}
            </text>
          </g>
        );
      })}
      {nodes.slice(0, -1).map((node, i) => (
        <Socket key={node.id} cx={H.x[i] + H.w} cy={cy} />
      ))}
    </svg>
  );
}

/* Mobile: top to bottom, 320 × 528, the cable down the middle. */
const V = { w: 240, h: 72, x: 40, y: [16, 140, 300, 424], bracket: { x: 14, y: 258, width: 292, height: 256 } };

function VerticalFlow() {
  const cx = V.x + V.w / 2;
  return (
    <svg aria-hidden="true" focusable="false" viewBox="0 0 320 528" className="h-auto w-full sm:hidden">
      <rect {...V.bracket} rx="18" fill="rgb(244 238 227 / 0.03)" stroke="var(--color-tan)" strokeOpacity="0.7" strokeWidth="1.5" strokeDasharray="6 5" />
      <text x={V.bracket.x + 16} y={V.bracket.y + 25} className="fill-tan font-mono text-[11px] tracking-[0.06em] uppercase">
        {flow.yoursLabel}
      </text>

      {edges.map((label, i) => {
        const y1 = V.y[i] + V.h;
        const y2 = V.y[i + 1];
        const labelY = i === 1 ? y1 + 27 : (y1 + y2) / 2 + 4;
        return (
          <g key={label}>
            <line x1={cx} y1={y1} x2={cx} y2={y2 - 3} stroke="var(--color-signal)" strokeWidth="3" strokeLinecap="round" />
            <path d={`M${cx - 7},${y2 - 13} L${cx},${y2 - 3} L${cx + 7},${y2 - 13}`} fill="none" stroke="var(--color-signal)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
            <text x={cx + 16} y={labelY} style={knockout} className="fill-oat font-mono text-[11.5px]">
              {label}
            </text>
          </g>
        );
      })}

      {nodes.map((node, i) => {
        const c = nodeColours(node);
        return (
          <g key={node.id}>
            <rect x={V.x} y={V.y[i]} width={V.w} height={V.h} rx="14" fill={c.fill} stroke={c.stroke} strokeWidth="1.5" />
            <text x={cx} y={V.y[i] + 32} textAnchor="middle" className={`${c.name} font-sans text-[16px] font-semibold`}>
              {node.name}
            </text>
            <text x={cx} y={V.y[i] + 51} textAnchor="middle" className={`${c.detail} font-mono text-[11px]`}>
              {node.detail}
            </text>
          </g>
        );
      })}
      {nodes.slice(0, -1).map((node, i) => (
        <Socket key={node.id} cx={cx} cy={V.y[i] + V.h} />
      ))}
    </svg>
  );
}

/** Caller → Opsode → your providers → your storage, on an espresso panel. */
export function DataFlowDiagram() {
  return (
    <Panel as="figure" screws screwInset={14} screwSize={8} className="mt-8 px-4 pt-8 pb-6 sm:px-6 sm:pt-10 sm:pb-7">
      <div role="img" aria-label={`${flow.diagramTitle}. ${flow.diagramDescription}`} className="rounded-[18px] bg-[#17110E] p-3 shadow-[inset_0_0_0_1px_#2C221C] sm:px-4 sm:py-4">
        <HorizontalFlow />
        <VerticalFlow />
      </div>
      <figcaption className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2.5 font-mono text-[11px] leading-4 tracking-[0.06em] text-tan uppercase">
        <span className="flex items-center gap-2.5">
          <svg aria-hidden="true" focusable="false" width="26" height="12" viewBox="0 0 26 12">
            <rect x="1" y="1" width="24" height="10" rx="3" fill="none" stroke="currentColor" strokeWidth="1.5" strokeDasharray="4 3" />
          </svg>
          {flow.yoursLabel}
        </span>
        <span className="flex items-center gap-2.5">
          <svg aria-hidden="true" focusable="false" width="12" height="14" viewBox="0 0 12 14" className="text-signal">
            <rect x="1" y="6" width="10" height="7" rx="1.5" fill="currentColor" />
            <path d="M3.5 6V4.2a2.5 2.5 0 015 0V6" fill="none" stroke="currentColor" strokeWidth="1.6" />
          </svg>
          {flow.inTransit}
        </span>
      </figcaption>
    </Panel>
  );
}
