import type { Metadata } from "next";
import { site } from "@/content/site";
import { EmptyPage } from "@/components/site/EmptyPage";

export const metadata: Metadata = { title: site.pages.terms };

export default function TermsPage() {
  return <EmptyPage title={site.pages.terms} />;
}
