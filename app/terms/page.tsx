import type { Metadata } from "next";
import { terms } from "@/content/legal";
import { site } from "@/content/site";
import { LegalArticle } from "@/components/legal/LegalArticle";

export const metadata: Metadata = { title: site.pages.terms, description: terms.description };

export default function TermsPage() {
  return <LegalArticle doc={terms} />;
}
