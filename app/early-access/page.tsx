import type { Metadata } from "next";
import { earlyAccess } from "@/content/earlyAccess";
import { site } from "@/content/site";
import { EarlyAccessForm } from "@/components/early-access/EarlyAccessForm";
import { Led } from "@/components/ui/Led";
import { Panel } from "@/components/ui/Panel";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbLd, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata(site.pages.earlyAccess, earlyAccess.description);

const { header, next, form } = earlyAccess;

export default function EarlyAccessPage() {
  return (
    <>
      <main className="pt-[104px] pb-[88px] sm:pt-[132px] lg:pt-[170px] lg:pb-[130px]">
        {/* Mobile order: heading, form, steps. Desktop: heading and steps left, form right. */}
        <div className="wrap grid grid-cols-[minmax(0,1fr)] items-start gap-12 lg:grid-cols-[minmax(0,1fr)_540px] lg:grid-rows-[auto_1fr] lg:gap-x-14 lg:gap-y-0 xl:grid-cols-[minmax(0,1fr)_600px] xl:gap-x-20">
          <div className="min-w-0 lg:col-start-1 lg:row-start-1">
            <h1 className="font-display text-display-m font-bold sm:text-[60px] sm:leading-[0.98] sm:tracking-[-0.045em] xl:text-display-xl">
              <span className="block">{header.title.lead}</span>{" "}
              <span className="block text-ember">{header.title.accent}</span>
            </h1>
            <p className="mt-6 max-w-[500px] text-[17px] leading-[1.6] text-cocoa sm:mt-7 sm:text-lead">{header.subline}</p>
          </div>

          <Panel as="section" screws aria-labelledby="form-title" className="px-5 pt-6 pb-6 sm:px-9 sm:pt-8 sm:pb-9 lg:col-start-2 lg:row-span-2 lg:row-start-1">
            <div className="flex items-center gap-3 border-b border-bark px-1 pb-5 text-[15px] leading-[1.35] text-tan sm:px-0">
              <h2 id="form-title" className="font-semibold text-cream">
                {form.title}
              </h2>
              <span className="ml-auto flex items-center gap-2">
                <Led tone="live" pulse />
                {form.status}
              </span>
            </div>
            <div className="pt-6 sm:pt-7">
              <EarlyAccessForm />
            </div>
          </Panel>

          <section aria-labelledby="next-title" className="min-w-0 lg:col-start-1 lg:row-start-2 lg:mt-16">
            <h2 id="next-title" className="font-display text-[26px] leading-none font-bold tracking-[-0.045em]">
              {next.title}
            </h2>
            <ol className="mt-6 max-w-[500px] border-t border-line">
              {next.steps.map((step) => (
                <li key={step.number} className="grid grid-cols-[52px_1fr] gap-x-4 border-b border-line py-6 sm:grid-cols-[64px_1fr]">
                  <span aria-hidden="true" className="font-display text-[36px] leading-[0.9] font-bold tracking-[-0.045em] text-ember">
                    {step.number}
                  </span>
                  <div>
                    <h3 className="text-[19px] leading-[1.3] font-semibold">{step.title}</h3>
                    <p className="mt-1.5 text-[16px] leading-[1.55] text-cocoa">{step.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </section>
        </div>
      </main>
      <JsonLd data={breadcrumbLd(site.pages.earlyAccess)} />
    </>
  );
}
