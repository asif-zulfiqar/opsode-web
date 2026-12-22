import type { Metadata } from "next";
import { privacy } from "@/content/legal";
import { site } from "@/content/site";
import { LegalArticle } from "@/components/legal/LegalArticle";

export const metadata: Metadata = { title: site.pages.privacy, description: privacy.description };

export default function PrivacyPage() {
  return <LegalArticle doc={privacy} />;
}
