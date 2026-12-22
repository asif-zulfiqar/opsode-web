import type { Metadata } from "next";
import { byok } from "@/content/byok";
import { site } from "@/content/site";
import { BillingSplit } from "@/components/byok/BillingSplit";
import { SwitchingSection } from "@/components/byok/SwitchingSection";
import { FaqSection } from "@/components/home/FaqSection";
import { FinalCta } from "@/components/home/FinalCta";
import { PatchBay } from "@/components/home/PatchBay";
import { SetupSection } from "@/components/home/SetupSection";
import { PageHero } from "@/components/site/PageHero";
import { Panel } from "@/components/ui/Panel";

export const metadata: Metadata = { title: site.pages.byok, description: byok.description };

const { hero } = byok;

export default function ByokPage() {
  return (
    <main>
      <PageHero
        tone="dark"
        layout="stacked"
        badge={hero.badge}
        title={hero.title}
        subline={hero.subline}
        primaryCta={hero.primaryCta}
        secondaryCta={hero.secondaryCta}
        visual={
          // The homepage patch bay, on a bark edge so it lifts off the espresso hero.
          <Panel
            screws
            screwInset={16}
            className="bg-[#17110E]! px-4 pt-9 pb-7 shadow-[inset_0_0_0_1px_#2C221C,0_40px_80px_-30px_rgb(0_0_0/0.75)]! sm:px-7 lg:px-11 lg:pt-10 lg:pb-11"
          >
            <PatchBay />
          </Panel>
        }
      />
      <SetupSection content={byok.steps} id="steps" />
      <BillingSplit />
      <SwitchingSection />
      <FaqSection content={byok.faq} />
      <FinalCta />
    </main>
  );
}
