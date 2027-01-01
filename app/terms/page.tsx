import type { Metadata } from "next";
import { terms } from "@/content/legal";
import { site } from "@/content/site";
import { LegalArticle } from "@/components/legal/LegalArticle";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbLd, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata(site.pages.terms, terms.description);

export default function TermsPage() {
  return (
    <>
      <LegalArticle doc={terms} />
      <JsonLd data={breadcrumbLd(site.pages.terms)} />
    </>
  );
}
