import type { PlatformFeature } from "@/content/platform";
import { cn } from "@/lib/cn";
import { ProductFrame } from "@/components/ui/ProductFrame";
import { SectionIndex } from "@/components/ui/SectionIndex";

function Check() {
  return (
    <svg aria-hidden="true" focusable="false" width="14" height="14" viewBox="0 0 14 14" className="mt-[0.4em] flex-none text-ember">
      <path d="M2.5 7.4l3 3 6-6.6" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/**
 * One product screen: text on one side, the screen in the sand frame on the
 * other, bleeding off the bottom of the section. flip puts the screen left.
 * cream sections carry the dot grid; bone sections are raised with a hairline.
 */
export function FeatureSection({
  feature,
  flip = false,
  surface = "cream",
}: {
  feature: PlatformFeature;
  flip?: boolean;
  surface?: "cream" | "bone";
}) {
  const titleId = `${feature.id}-title`;

  return (
    <section
      id={feature.id}
      aria-labelledby={titleId}
      className={cn(
        "overflow-hidden pt-[88px] lg:pt-[120px]",
        surface === "bone" ? "border-t border-line bg-bone" : "dot-grid",
      )}
    >
      <div
        className={cn(
          "wrap grid grid-cols-[minmax(0,1fr)] items-end gap-10 lg:gap-14",
          flip
            ? "lg:grid-cols-[minmax(0,7.4fr)_minmax(0,4.6fr)]"
            : "lg:grid-cols-[minmax(0,4.6fr)_minmax(0,7.4fr)]",
        )}
      >
        <div className="leading-5 lg:self-center lg:pb-12">
          <SectionIndex index={feature.index} label={feature.label} className="leading-4" />
          <h2
            id={titleId}
            className="mt-5 font-display text-display-s font-medium text-balance sm:text-[52px] sm:leading-none sm:tracking-[-0.035em]"
          >
            {feature.title}
          </h2>
          <p className="mt-5 max-w-[500px] text-[17px] leading-[1.6] text-cocoa lg:text-lead">{feature.lead}</p>
          <ul className="mt-8 max-w-[500px] border-b border-line text-[16px] leading-[1.5]">
            {feature.points.map((point) => (
              <li key={point} className="flex gap-2.5 border-t border-line py-3.5">
                <Check />
                {point}
              </li>
            ))}
          </ul>
        </div>

        <ProductFrame
          src={feature.screen.src}
          alt={feature.screen.alt}
          className={cn(
            "max-sm:mx-0 max-sm:w-[640px] max-sm:max-w-none lg:px-7! lg:pt-7!",
            flip && "lg:order-first",
          )}
        />
      </div>
    </section>
  );
}
