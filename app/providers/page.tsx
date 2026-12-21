import type { Metadata } from "next";
import { site } from "@/content/site";
import { EmptyPage } from "@/components/site/EmptyPage";

export const metadata: Metadata = { title: site.pages.providers };

export default function ProvidersPage() {
  return <EmptyPage title={site.pages.providers} />;
}
