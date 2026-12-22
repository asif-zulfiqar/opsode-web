import { enterprise } from "@/content/enterprise";
import { DotNumber } from "@/components/ui/DotNumber";
import { Panel } from "@/components/ui/Panel";
import { SectionIndex } from "@/components/ui/SectionIndex";
import { SalesForm } from "./SalesForm";

const { contact: content } = enterprise;

/** 05 · Talk to sales: espresso form panel on cream. The homepage links here as /enterprise/#contact. */
export function ContactSection() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="scroll-mt-24 pb-[88px] lg:pb-[140px]">
      <div className="wrap">
        <Panel
          screws
          screwInset={16}
          className="dot-grid-dark grid gap-10 px-6 pt-12 pb-8 sm:px-10 sm:pt-14 sm:pb-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-14 lg:p-14 xl:p-16"
        >
          <div className="leading-5">
            <SectionIndex index={content.index} label={content.label} tone="dark" className="leading-4" />
            <h2
              id="contact-title"
              className="mt-5 font-display text-display-s font-medium sm:text-[52px] sm:leading-none sm:tracking-[-0.035em]"
            >
              {content.title}
            </h2>
            <p className="mt-[18px] max-w-[420px] text-[17px] leading-[1.6] text-oat lg:text-lead">{content.lead}</p>
            <ol className="mt-8 max-w-[420px] border-b border-bark">
              {content.expect.map((step, i) => (
                <li key={step} className="flex items-center gap-4 border-t border-bark py-3.5 text-[16px] leading-[1.45] text-[#E6DCCB]">
                  <DotNumber value={String(i + 1).padStart(2, "0")} className="w-8 flex-none text-[22px] text-signal" />
                  {step}
                </li>
              ))}
            </ol>
          </div>
          <SalesForm />
        </Panel>
      </div>
    </section>
  );
}
