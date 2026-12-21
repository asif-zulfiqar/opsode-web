import type { Metadata } from "next";
import { site } from "@/content/site";
import { EmptyPage } from "@/components/site/EmptyPage";

export const metadata: Metadata = { title: site.pages.demo };

export default function DemoPage() {
  return <EmptyPage title={site.pages.demo} />;
}
