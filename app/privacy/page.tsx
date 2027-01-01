import type { Metadata } from "next";
import { privacy } from "@/content/legal";
import { site } from "@/content/site";
import { LegalArticle } from "@/components/legal/LegalArticle";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbLd, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata(site.pages.privacy, privacy.description);

export default function PrivacyPage() {
  return (
    <>
      <LegalArticle doc={privacy} />
      <JsonLd data={breadcrumbLd(site.pages.privacy)} />
    </>
  );
}
