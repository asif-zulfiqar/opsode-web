import { home } from "@/content/home";
import { PlatformScreens } from "./PlatformScreens";

const { platform: content } = home;

/** Platform: centred heading, screen switch, product screen in the sand frame. */
export function PlatformSection() {
  return (
    <section
      id="platform"
      aria-labelledby="platform-title"
      className="overflow-hidden pt-[88px] lg:pt-[140px]"
    >
      <div className="wrap text-center">
        <h2 id="platform-title" className="font-display text-display-s font-medium lg:text-display-l">
          {content.title}
        </h2>
        <p className="mx-auto mt-5 max-w-[620px] text-[17px] leading-[1.6] text-cocoa lg:text-lead">
          {content.lead}
        </p>
      </div>
      <PlatformScreens />
    </section>
  );
}
