import type { Metadata } from "next";
import { demo } from "@/content/demo";
import { site } from "@/content/site";
import { CallChain } from "@/components/demo/CallChain";
import { DemoConsole } from "@/components/demo/DemoConsole";

export const metadata: Metadata = { title: site.pages.demo, description: demo.description };

export default function DemoPage() {
  return (
    <main>
      <DemoConsole />
      <CallChain />
    </main>
  );
}
