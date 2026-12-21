import type { Metadata } from "next";
import { site } from "@/content/site";
import { EmptyPage } from "@/components/site/EmptyPage";

export const metadata: Metadata = { title: site.pages.enterprise };

export default function EnterprisePage() {
  return <EmptyPage title={site.pages.enterprise} />;
}
