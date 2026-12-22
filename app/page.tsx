import { ByokSection } from "@/components/home/ByokSection";
import { Hero } from "@/components/home/Hero";
import { PlatformSection } from "@/components/home/PlatformSection";
import { ProviderRail } from "@/components/home/ProviderRail";
import { ReliabilitySection } from "@/components/home/ReliabilitySection";
import { SetupSection } from "@/components/home/SetupSection";

export default function HomePage() {
  return (
    <main>
      <Hero />
      <ProviderRail />
      <ByokSection />
      <PlatformSection />
      <SetupSection />
      <ReliabilitySection />
    </main>
  );
}
