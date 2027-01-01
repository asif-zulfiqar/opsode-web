import type { JsonLdNode } from "@/lib/seo";

/** Structured data for search engines. Nothing is shown on the page. */
export function JsonLd({ data }: { data: JsonLdNode }) {
  return (
    <script
      type="application/ld+json"
      // "<" is escaped so copy can never close the script tag.
      dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", ...data }).replace(/</g, "\\u003c") }}
    />
  );
}
