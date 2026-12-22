import type { Metadata } from "next";
import { demo } from "@/content/demo";
import { site } from "@/content/site";
import { CallChain } from "@/components/demo/CallChain";
import { LiveConsole } from "@/components/home/LiveConsole";
import { PageHero } from "@/components/site/PageHero";
import { DotGrid } from "@/components/ui/DotGrid";

export const metadata: Metadata = { title: site.pages.demo, description: demo.description };

const { header, console: demoConsole } = demo;

export default function DemoPage() {
  return (
    <main className="flex min-h-dvh flex-col bg-espresso text-cream">
      <PageHero
        tone="dark"
        layout="stacked"
        badge={header.badge}
        title={header.title}
        subline={header.subline}
        visual={
          <LiveConsole
            size="lg"
            agents={demoConsole.agents}
            talkHref={demoConsole.talkHref}
            tryLabel={demoConsole.tryLabel}
            className="bg-[#17110E]! shadow-[inset_0_0_0_1px_#2C221C]!"
          />
        }
      />
      <DotGrid tone="dark" className="flex-1 pb-[88px] lg:pb-[130px]">
        <div className="wrap">
          <CallChain />
        </div>
      </DotGrid>
    </main>
  );
}
