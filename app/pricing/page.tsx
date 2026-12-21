import type { Metadata } from "next";
import { site } from "@/content/site";
import { EmptyPage } from "@/components/site/EmptyPage";

export const metadata: Metadata = { title: site.pages.pricing };

export default function PricingPage() {
  return <EmptyPage title={site.pages.pricing} />;
}
