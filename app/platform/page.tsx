import type { Metadata } from "next";
import { site } from "@/content/site";
import { EmptyPage } from "@/components/site/EmptyPage";

export const metadata: Metadata = { title: site.pages.platform };

export default function PlatformPage() {
  return <EmptyPage title={site.pages.platform} />;
}
