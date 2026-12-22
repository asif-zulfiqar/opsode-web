import { enterprise, type DeploymentNode, type DeploymentOption } from "@/content/enterprise";
import { Led } from "@/components/ui/Led";
import { Panel } from "@/components/ui/Panel";
import { SectionIndex } from "@/components/ui/SectionIndex";

const { deployment: content } = enterprise;

/* Diagram geometry, in a 300 × 312 viewBox. Three nodes stack top to bottom;
   the dashed boundary grows down to take in the first `inside.length` nodes. */
const ORDER: DeploymentNode[] = ["opsode", "storage", "providers"];
const NODE_X = 34;
const NODE_W = 232;
const NODE_H = 52;
const NODE_Y = [60, 148, 236];
const BOUNDARY_TOP = 18;
const BOUNDARY_PAD = 14;
const CABLE_X = 58;

function BoundaryDiagram({ option }: { option: DeploymentOption }) {
  const insideCount = option.inside.length;
  const boundaryBottom = NODE_Y[insideCount - 1] + NODE_H + BOUNDARY_PAD;
  const names = (ids: DeploymentNode[]) => ids.map((id) => content.nodes[id].name).join(", ");
  const outside = ORDER.filter((id) => !option.inside.includes(id));
  const label = content.diagramLabel(option.title, option.boundary, names(option.inside), names(outside));

  return (
    <svg role="img" aria-label={label} viewBox="0 0 300 312" className="block h-auto w-full">
      {/* Boundary: the infrastructure Opsode runs on */}
      <rect
        x="12"
        y={BOUNDARY_TOP}
        width="276"
        height={boundaryBottom - BOUNDARY_TOP}
        rx="16"
        fill="rgb(255 90 31 / 0.06)"
        stroke="var(--color-signal)"
        strokeOpacity="0.75"
        strokeWidth="1.5"
        strokeDasharray="6 5"
      />
      <text x="30" y={BOUNDARY_TOP + 24} className="fill-signal font-mono text-[11px] tracking-[0.06em] uppercase">
        {option.boundary}
      </text>

      {/* Cable from Opsode down through the other nodes */}
      <line
        x1={CABLE_X}
        y1={NODE_Y[0] + NODE_H}
        x2={CABLE_X}
        y2={NODE_Y[2]}
        stroke="var(--color-signal)"
        strokeWidth="3"
        strokeLinecap="round"
      />

      {ORDER.map((id, i) => {
        const node = content.nodes[id];
        const isInside = option.inside.includes(id);
        const y = NODE_Y[i];
        return (
          <g key={id}>
            <rect
              x={NODE_X}
              y={y}
              width={NODE_W}
              height={NODE_H}
              rx="12"
              fill={isInside ? "var(--color-roast)" : "transparent"}
              stroke={isInside ? "var(--color-umber)" : "var(--color-bark)"}
              strokeWidth="1.5"
            />
            {/* Socket where the cable plugs in */}
            <circle cx={CABLE_X} cy={y + NODE_H / 2} r="7" fill="var(--color-espresso)" stroke="var(--color-umber)" strokeWidth="1.5" />
            <circle cx={CABLE_X} cy={y + NODE_H / 2} r="3.5" fill="var(--color-signal)" />
            <text x={CABLE_X + 22} y={y + 23} className={`font-sans text-[14px] font-semibold ${isInside ? "fill-cream" : "fill-oat"}`}>
              {node.name}
            </text>
            <text x={CABLE_X + 22} y={y + 39} className="fill-tan font-mono text-[10.5px] tracking-[0.02em]">
              {node.detail}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

function Check() {
  return (
    <svg aria-hidden="true" focusable="false" width="14" height="14" viewBox="0 0 14 14" className="mt-[0.4em] flex-none text-signal">
      <path d="M2.5 7.4l3 3 6-6.6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** 01 · Deployment: three tall panels, each with a boundary diagram. */
export function DeploymentSection() {
  return (
    <section id="deployment" aria-labelledby="deployment-title" className="py-[88px] lg:py-[130px]">
      <div className="wrap">
        <div className="grid items-end gap-5 lg:grid-cols-2 lg:gap-[60px]">
          <div className="leading-5">
            <SectionIndex index={content.index} label={content.label} className="leading-4" />
            <h2 id="deployment-title" className="mt-5 font-display text-display-s font-medium lg:text-display-l">
              {content.title}
            </h2>
          </div>
          <p className="max-w-[540px] text-[17px] leading-[1.6] text-pretty text-cocoa lg:text-lead">{content.lead}</p>
        </div>

        <ul className="mt-10 grid gap-[14px] lg:mt-16 lg:grid-cols-3">
          {content.options.map((option) => (
            <Panel
              key={option.id}
              as="li"
              screws
              screwInset={14}
              screwSize={8}
              className="flex flex-col px-6 pt-9 pb-7 sm:px-7"
            >
              <p className="flex items-center gap-2 font-mono text-[11px] leading-4 tracking-[0.06em] text-tan uppercase">
                <Led size={7} />
                {option.tag}
              </p>
              <h3 className="mt-4 font-display text-[30px] leading-none font-medium tracking-[-0.03em] sm:text-[34px]">
                {option.title}
              </h3>
              <p className="mt-3 text-[16px] leading-[1.55] text-tan">{option.body}</p>

              <div className="mt-6 rounded-[18px] bg-[#17110E] p-3 shadow-[inset_0_0_0_1px_#2C221C] sm:p-4">
                <BoundaryDiagram option={option} />
              </div>

              <ul className="mt-auto border-b border-bark pt-6 text-[15.5px] leading-[1.5] text-[#E6DCCB]">
                {option.points.map((point) => (
                  <li key={point} className="flex gap-2.5 border-t border-bark py-3">
                    <Check />
                    {point}
                  </li>
                ))}
              </ul>
            </Panel>
          ))}
        </ul>
      </div>
    </section>
  );
}
