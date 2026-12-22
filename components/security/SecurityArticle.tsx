import type { ReactNode } from "react";
import { security, type SecurityFact } from "@/content/security";
import { Button } from "@/components/ui/Button";
import { DataFlowDiagram } from "./DataFlowDiagram";
import { SecurityToc, type TocEntry } from "./SecurityToc";

const { flow, sections, compliance, subprocessors } = security;

const toc: TocEntry[] = [flow, ...sections, compliance, subprocessors].map((s) => ({ id: s.id, label: s.toc }));

function Section({ id, title, body, children }: { id: string; title: string; body: string[]; children?: ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="scroll-mt-[120px] border-t border-line pt-10 pb-14 first:border-t-0 first:pt-0 lg:pt-12 lg:pb-16">
      <h2 id={`${id}-title`} className="font-display text-[32px] leading-[1.05] font-medium tracking-[-0.03em] sm:text-[40px]">
        {title}
      </h2>
      {body.map((paragraph) => (
        <p key={paragraph} className="mt-4 max-w-[640px] text-[17px] leading-[1.65] text-cocoa">
          {paragraph}
        </p>
      ))}
      {children}
    </section>
  );
}

function Facts({ facts }: { facts: SecurityFact[] }) {
  return (
    <dl className="mt-7 max-w-[720px] border-y border-line">
      {facts.map((fact, i) => (
        <div key={fact.term} className={`grid gap-1 py-3.5 sm:grid-cols-[180px_1fr] sm:gap-6 ${i > 0 ? "border-t border-line" : ""}`}>
          <dt className="font-mono text-[12px] leading-6 tracking-[0.06em] text-cocoa uppercase">{fact.term}</dt>
          <dd className="text-[16.5px] leading-6 text-espresso">{fact.detail}</dd>
        </div>
      ))}
    </dl>
  );
}

const th = "py-3 pr-4 text-left font-mono text-[11.5px] font-normal tracking-[0.06em] text-cocoa uppercase";
const td = "border-t border-line py-3.5 pr-4 align-top text-[16px] leading-6";

/** The security page body: table of contents left, long-form sections right. */
export function SecurityArticle() {
  return (
    <div className="wrap grid gap-10 pb-[88px] lg:grid-cols-[220px_minmax(0,1fr)] lg:gap-16 lg:pb-[140px] xl:grid-cols-[240px_minmax(0,1fr)] xl:gap-20">
      <SecurityToc label={security.tocLabel} entries={toc} />

      <article className="min-w-0">
        <Section id={flow.id} title={flow.title} body={flow.body}>
          <DataFlowDiagram />
        </Section>

        {sections.map((section) => (
          <Section key={section.id} id={section.id} title={section.title} body={section.body}>
            {section.facts && <Facts facts={section.facts} />}
          </Section>
        ))}

        <Section id={compliance.id} title={compliance.title} body={compliance.body}>
          <div className="mt-7 max-w-[720px]">
            <table className="w-full border-b border-line">
              <thead>
                <tr>
                  <th scope="col" className={th}>{compliance.headers.name}</th>
                  <th scope="col" className={th}>{compliance.headers.scope}</th>
                  <th scope="col" className={th}>{compliance.headers.status}</th>
                </tr>
              </thead>
              <tbody>
                {compliance.items.map((item) => (
                  <tr key={item.name}>
                    <th scope="row" className={`${td} text-left font-semibold`}>{item.name}</th>
                    <td className={`${td} text-cocoa`}>{item.scope}</td>
                    <td className={td}>
                      <span className="inline-flex items-center gap-2">
                        <svg aria-hidden="true" focusable="false" width="14" height="14" viewBox="0 0 14 14" className="flex-none text-ember">
                          <path d="M2.5 7.4l3 3 6-6.6" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                        {item.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <Button href={compliance.cta.href} variant="dark" className="mt-8 max-sm:w-full">
            {compliance.cta.label}
          </Button>
        </Section>

        <Section id={subprocessors.id} title={subprocessors.title} body={subprocessors.body}>
          <div className="mt-7 max-w-[720px]">
            <table className="w-full border-b border-line">
              <caption className="sr-only">{subprocessors.caption}</caption>
              <thead>
                <tr>
                  <th scope="col" className={th}>{subprocessors.headers.name}</th>
                  <th scope="col" className={th}>{subprocessors.headers.purpose}</th>
                  <th scope="col" className={th}>{subprocessors.headers.location}</th>
                </tr>
              </thead>
              <tbody>
                {subprocessors.items.map((item) => (
                  <tr key={item.name}>
                    <th scope="row" className={`${td} text-left font-semibold`}>{item.name}</th>
                    <td className={`${td} text-cocoa`}>{item.purpose}</td>
                    <td className={`${td} text-cocoa`}>{item.location}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-5 max-w-[640px] text-[15px] leading-[1.6] text-cocoa">{subprocessors.note}</p>
        </Section>
      </article>
    </div>
  );
}
