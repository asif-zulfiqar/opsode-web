import { enterprise } from "@/content/enterprise";
import { SalesForm } from "./SalesForm";

const { contact: content } = enterprise;

/** Talk to sales, full width on espresso. The homepage links here as /enterprise/#contact. */
export function ContactSection() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="bg-espresso py-[88px] text-cream lg:py-[130px]">
      <div className="wrap grid gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-20">
          <div>
            <h2
              id="contact-title"
              className="font-display text-display-m font-medium text-balance sm:text-display-l lg:text-[84px] lg:leading-[0.96]"
            >
              {content.title}
            </h2>
            <p className="mt-6 max-w-[420px] lg:mt-8 text-[17px] leading-[1.6] text-oat lg:text-lead">{content.lead}</p>
            <ol className="mt-8 max-w-[420px] border-b border-bark">
              {content.expect.map((step, i) => (
                <li key={step} className="flex items-center gap-4 border-t border-bark py-3.5 text-[16px] leading-[1.45] text-[#E6DCCB]">
                  <span aria-hidden="true" className="w-5 flex-none font-display text-[20px] font-medium text-signal">{i + 1}</span>
                  {step}
                </li>
              ))}
            </ol>
          </div>
          <SalesForm />
      </div>
    </section>
  );
}
