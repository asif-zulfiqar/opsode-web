import type { Metadata } from "next";
import { site } from "@/content/site";
import { EmptyPage } from "@/components/site/EmptyPage";

export const metadata: Metadata = { title: site.pages.security };

export default function SecurityPage() {
  return <EmptyPage title={site.pages.security} />;
}
