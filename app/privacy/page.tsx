import type { Metadata } from "next";
import { site } from "@/content/site";
import { EmptyPage } from "@/components/site/EmptyPage";

export const metadata: Metadata = { title: site.pages.privacy };

export default function PrivacyPage() {
  return <EmptyPage title={site.pages.privacy} />;
}
