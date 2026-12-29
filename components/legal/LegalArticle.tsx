import type { LegalDocument } from "@/content/legal";
import { DocHeader } from "@/components/site/DocHeader";

/** An email address inside running text. */
const EMAIL = /([\w.+-]+@[\w-]+(?:\.[\w-]+)+)/;

/** Text with any email address turned into a mailto link. */
function withLinks(text: string) {
  return text.split(EMAIL).map((part, i) =>
    i % 2 === 1 ? (
      <a key={i} href={`mailto:${part}`} className="font-medium text-ember underline decoration-1 underline-offset-[3px] hover:decoration-2">
        {part}
      </a>
    ) : (
      part
    ),
  );
}

/** Width of the reading column. */
const column = "max-w-[720px]";

/**
 * A legal document: header and body share one 720px reading column, 18px
 * body text, and generous space above each H2 so sections are easy to find.
 */
export function LegalArticle({ doc }: { doc: LegalDocument }) {
  return (
    <main>
      <DocHeader title={{ lead: doc.title }} meta={`${doc.updatedLabel} ${doc.updated}`} innerClassName={column} />
      <div className="border-t border-line">
        <article className={`wrap ${column} pt-12 pb-[88px] lg:pt-16 lg:pb-[140px]`}>
          <p className="text-[19px] leading-[1.6] text-espresso sm:text-[20px]">{doc.intro}</p>

          {doc.sections.map((section) => (
            <section key={section.id} id={section.id} aria-labelledby={`${section.id}-title`} className="mt-14 scroll-mt-[48px] lg:scroll-mt-[30px] lg:mt-16">
              <h2
                id={`${section.id}-title`}
                className="font-display text-[28px] leading-[1.1] font-bold tracking-[-0.045em] sm:text-[34px]"
              >
                {section.title}
              </h2>
              {section.body.map((block, i) =>
                typeof block === "string" ? (
                  <p key={i} className="mt-4 text-[18px] leading-[1.7] text-cocoa">
                    {withLinks(block)}
                  </p>
                ) : (
                  <ul key={i} className="mt-4 grid gap-2.5">
                    {block.list.map((item) => (
                      <li key={item} className="relative pl-6 text-[18px] leading-[1.7] text-cocoa">
                        <span aria-hidden="true" className="absolute top-[0.72em] left-0.5 size-[7px] rounded-full bg-signal" />
                        {item}
                      </li>
                    ))}
                  </ul>
                ),
              )}
            </section>
          ))}
        </article>
      </div>
    </main>
  );
}
