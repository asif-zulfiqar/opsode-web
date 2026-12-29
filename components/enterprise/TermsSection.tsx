import { enterprise } from "@/content/enterprise";
import { DotNumber } from "@/components/ui/DotNumber";

const { terms: content } = enterprise;

/** Contract terms: sticky heading left, a spec sheet of terms right. */
export function TermsSection() {
  return (
    <section id="terms" aria-labelledby="terms-title" className="bg-cream py-[88px] lg:py-[130px]">
      <div className="wrap grid gap-10 lg:grid-cols-[340px_1fr] lg:gap-16 xl:grid-cols-[420px_1fr] xl:gap-20">
        <div className="self-start lg:sticky lg:top-[120px]">
          <h2
            id="terms-title"
            className="max-w-[420px] font-display text-display-s font-medium sm:text-[52px] sm:leading-none sm:tracking-[-0.035em]"
          >
            {content.title}
          </h2>
          <p className="mt-5 max-w-[420px] text-[17px] leading-[1.6] text-cocoa lg:text-lead">{content.lead}</p>
        </div>

        <div className="border-y border-line">
          <dl>
            {content.items.map((item, i) => (
              <div
                key={item.term}
                className={`grid gap-1 py-4 sm:grid-cols-[220px_1fr] sm:items-baseline sm:gap-6 sm:py-5 ${i > 0 ? "border-t border-line" : ""}`}
              >
                <dt className="text-[16px] leading-[1.5] text-cocoa">{item.term}</dt>
                <dd className="text-[19px] leading-[1.4] font-semibold">
                  {item.figure ? (
                    <>
                      <DotNumber value={item.figure} className="text-[44px] leading-none text-ember" />{" "}
                      <span>{item.value}</span>
                    </>
                  ) : (
                    item.value
                  )}
                  {item.note && <span className="mt-0.5 block text-[14.5px] font-normal text-cocoa">{item.note}</span>}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
