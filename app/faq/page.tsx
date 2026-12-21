import type { Metadata } from "next";
import { site } from "@/content/site";
import { EmptyPage } from "@/components/site/EmptyPage";

export const metadata: Metadata = { title: site.pages.faq };

export default function FaqPage() {
  return <EmptyPage title={site.pages.faq} />;
}
