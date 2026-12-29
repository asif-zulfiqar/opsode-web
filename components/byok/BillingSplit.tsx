import { byok } from "@/content/byok";
import { DotNumber } from "@/components/ui/DotNumber";
import { LayerIcon } from "@/components/ui/LayerIcon";

const { billing: content } = byok;
const { providers, opsode } = content;

/** Two bills, edge to edge: your providers' on cream, Opsode's flat fee on signal. */
export function BillingSplit() {
  return (
    <section id="billing" aria-labelledby="billing-title" className="grid lg:grid-cols-2">
      <div className="bg-cream px-5 py-[72px] lg:py-[110px] lg:pr-16 lg:pl-[max(20px,50vw-620px)]">
        <h2 id="billing-title" className="font-display text-display-s font-medium lg:text-display-l">
          {content.title}
        </h2>
        <p className="mt-5 max-w-[500px] text-[17px] leading-[1.6] text-cocoa lg:text-lead">{content.lead}</p>

        <h3 className="mt-12 text-[20px] font-semibold lg:mt-16">{providers.title}</h3>
        <ul className="mt-4 border-b border-line">
          {providers.lines.map((line) => (
            <li key={line.layer} className="grid grid-cols-[28px_minmax(0,1fr)_auto] items-center gap-x-4 border-t border-line py-4">
              <LayerIcon layer={line.layer} className="size-6" />
              <span className="min-w-0">
                <span className="block text-[18px] leading-tight font-semibold">{line.provider}</span>
                <span className="block text-[15px] leading-snug text-cocoa">{line.name}</span>
              </span>
              <span className="text-right text-[15px] text-cocoa">
                {providers.per} {line.unit}
              </span>
            </li>
          ))}
        </ul>
        <p className="mt-4 text-[14px] leading-[1.5] text-cocoa">{providers.note}</p>
      </div>

      <div className="flex flex-col bg-signal px-5 py-[72px] text-espresso lg:py-[110px] lg:pr-[max(20px,50vw-620px)] lg:pl-16">
        <h3 className="text-[20px] font-semibold">{opsode.title}</h3>
        <p className="mt-6 lg:mt-8">
          <DotNumber value={opsode.price} className="block text-[min(29vw,150px)] leading-[0.8]! tracking-[-0.06em]! lg:text-[min(14.5vw,218px)]" />
          <span className="mt-5 block font-display text-[28px] leading-none font-medium tracking-[-0.03em] lg:text-[36px]">{opsode.unit}</span>
        </p>
        <p className="mt-4 text-[17px] leading-[1.6] font-medium">{opsode.body}</p>
        <h4 className="mt-12 text-[17px] font-semibold lg:mt-auto lg:pt-16">{opsode.coversLabel}</h4>
        <ul className="mt-4 border-b border-espresso/25 text-[18px] leading-[1.5] font-medium">
          {opsode.covers.map((item) => (
            <li key={item} className="border-t border-espresso/25 py-4">
              {item}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
