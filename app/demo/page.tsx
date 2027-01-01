import type { Metadata } from "next";
import { demo } from "@/content/demo";
import { site } from "@/content/site";
import { CallChain } from "@/components/demo/CallChain";
import { DemoConsole } from "@/components/demo/DemoConsole";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbLd, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata(site.pages.demo, demo.description);

export default function DemoPage() {
  return (
    <>
      <main>
        <DemoConsole />
        <CallChain />
      </main>
      <JsonLd data={breadcrumbLd(site.pages.demo)} />
    </>
  );
}
