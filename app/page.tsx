import { ByokSection } from "@/components/home/ByokSection";
import { Hero } from "@/components/home/Hero";
import { PlatformSection } from "@/components/home/PlatformSection";
import { ProviderRail } from "@/components/home/ProviderRail";

export default function HomePage() {
  return (
    <main>
      <Hero />
      <ProviderRail />
      <ByokSection />
      <PlatformSection />
    </main>
  );
}
