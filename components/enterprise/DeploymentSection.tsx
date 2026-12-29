"use client";

import { useId, useState } from "react";
import { enterprise, type DeploymentNode, type DeploymentOption } from "@/content/enterprise";
import { cn } from "@/lib/cn";
import { Led } from "@/components/ui/Led";
import { Panel } from "@/components/ui/Panel";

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
    <svg role="img" aria-label={label} viewBox="0 6 300 306" className="mx-auto block h-auto w-full max-w-[450px]">
      {/* Boundary: the infrastructure Opsode runs on */}
      <rect
        x="12"
        y={BOUNDARY_TOP}
        width="276"
        rx="16"
        fill="rgb(255 90 31 / 0.1)"
        stroke="var(--color-signal)"
        strokeWidth="1.5"
        strokeDasharray="6 5"
        className="boundary"
        style={{ height: boundaryBottom - BOUNDARY_TOP }}
      />
      <text x="30" y={BOUNDARY_TOP + 25} className="fill-[#ff8a5c] font-sans text-[13px] font-medium">
        {option.boundary}
      </text>

      {/* Cable from Opsode down through the other nodes */}
      <line x1={CABLE_X} y1={NODE_Y[0] + NODE_H} x2={CABLE_X} y2={NODE_Y[2]} stroke="var(--color-signal)" strokeWidth="3" strokeLinecap="round" />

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
              fill={isInside ? "var(--color-bark)" : "var(--color-espresso)"}
              stroke={isInside ? "var(--color-umber)" : "var(--color-bark)"}
              strokeWidth="1.5"
              className="boundary-node"
            />
            {/* Socket where the cable plugs in */}
            <circle cx={CABLE_X} cy={y + NODE_H / 2} r="7" fill="var(--color-espresso)" stroke="var(--color-umber)" strokeWidth="1.5" />
            <circle cx={CABLE_X} cy={y + NODE_H / 2} r="3.5" fill="var(--color-signal)" />
            <text x={CABLE_X + 22} y={y + 23} className="fill-cream font-sans text-[14.5px] font-semibold">
              {node.name}
            </text>
            <text x={CABLE_X + 22} y={y + 39} className="fill-oat font-sans text-[11.5px]">
              {node.detail}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

/** Three places to run it. Choosing one opens its details and moves the boundary in the diagram. */
export function DeploymentSection() {
  const [selected, setSelected] = useState(content.options[0].id);
  const id = useId();
  const current = content.options.find((option) => option.id === selected) ?? content.options[0];

  return (
    <section id="deployment" aria-labelledby="deployment-title" className="bg-cream py-[88px] lg:py-[130px]">
      <div className="wrap">
        <h2 id="deployment-title" className="font-display text-display-m font-medium sm:text-display-l lg:text-[84px] lg:leading-[0.96]">
          {content.title}
        </h2>
        <p className="mt-5 max-w-[620px] text-[17px] leading-[1.6] text-pretty text-cocoa lg:mt-7 lg:text-lead">{content.lead}</p>

        <div className="mt-10 grid items-start gap-8 lg:mt-16 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-16">
          <ul className="order-last border-b border-line lg:order-none">
            {content.options.map((option) => {
              const open = option.id === current.id;
              return (
                <li key={option.id} className="border-t border-line">
                  <h3>
                    <button
                      type="button"
                      id={`${id}-${option.id}`}
                      aria-expanded={open}
                      aria-controls={`${id}-${option.id}-panel`}
                      onClick={() => setSelected(option.id)}
                      className={cn(
                        "flex w-full cursor-pointer items-center justify-between gap-5 rounded-md py-6 text-left font-display text-[32px] leading-none font-medium tracking-[-0.03em] transition-colors duration-200 lg:text-[42px]",
                        open ? "text-espresso" : "text-cocoa hover:text-espresso",
                      )}
                    >
                      {option.title}
                      <Led tone={open ? "signal" : "off"} size={12} className="mr-1" />
                    </button>
                  </h3>
                  <div id={`${id}-${option.id}-panel`} role="region" aria-labelledby={`${id}-${option.id}`} data-open={open} className="faq-panel">
                    <div className="min-h-0 overflow-hidden">
                      <p className="max-w-[460px] text-[17px] leading-[1.6] text-cocoa">{option.body}</p>
                      <ul className="mt-4 list-disc space-y-1.5 pb-7 pl-5 text-[17px] leading-[1.5] font-medium marker:text-signal">
                        {option.points.map((point) => (
                          <li key={point}>{point}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
          <Panel screws className="px-3 py-8 sm:px-10 sm:py-10 lg:sticky lg:top-[110px]">
            <BoundaryDiagram option={current} />
          </Panel>
        </div>
      </div>
    </section>
  );
}
