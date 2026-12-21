import type { Metadata } from "next";
import { site } from "@/content/site";
import { EmptyPage } from "@/components/site/EmptyPage";

export const metadata: Metadata = { title: site.pages.byok };

export default function ByokPage() {
  return <EmptyPage title={site.pages.byok} />;
}
