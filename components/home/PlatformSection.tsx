import { home } from "@/content/home";
import { PlatformScreens } from "./PlatformScreens";

/** Platform: the heading's three sentences are the three text blocks. */
export function PlatformSection() {
  return (
    <section id="platform" aria-labelledby="platform-title" className="bg-cream py-20 lg:py-0">
      <h2 id="platform-title" className="sr-only">
        {home.platform.title}
      </h2>
      <PlatformScreens screens={home.platform.screens} />
    </section>
  );
}
