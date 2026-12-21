import type { Metadata } from "next";
import { site } from "@/content/site";
import { EmptyPage } from "@/components/site/EmptyPage";

export const metadata: Metadata = { title: site.pages.earlyAccess };

export default function EarlyAccessPage() {
  return <EmptyPage title={site.pages.earlyAccess} />;
}
