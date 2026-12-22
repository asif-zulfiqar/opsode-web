import { enterprise } from "@/content/enterprise";
import { SectionIndex } from "@/components/ui/SectionIndex";

const { support: content } = enterprise;

function Check() {
  return (
    <svg aria-hidden="true" focusable="false" width="14" height="14" viewBox="0 0 14 14" className="mt-[0.4em] flex-none text-ember">
      <path d="M2.5 7.4l3 3 6-6.6" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** 03 · Development and support: heading and lead, then the two tracks as light cards. */
export function SupportSection() {
  return (
    <section id="support" aria-labelledby="support-title" className="border-t border-line bg-bone py-[88px] lg:py-[130px]">
      <div className="wrap">
        <div className="grid items-end gap-5 lg:grid-cols-2 lg:gap-[60px]">
          <div className="leading-5">
            <SectionIndex index={content.index} label={content.label} className="leading-4" />
            <h2 id="support-title" className="mt-5 font-display text-display-s font-medium lg:text-display-l">
              {content.title}
            </h2>
          </div>
          <p className="max-w-[540px] text-[17px] leading-[1.6] text-pretty text-cocoa lg:text-lead">{content.lead}</p>
        </div>

        <div className="mt-10 grid gap-[14px] lg:mt-16 lg:grid-cols-2">
          {content.tracks.map((track) => (
            <article
              key={track.id}
              aria-labelledby={`${track.id}-title`}
              className="flex flex-col rounded-card bg-cream p-6 shadow-[inset_0_0_0_1px_var(--color-line)] sm:p-8"
            >
              <h3
                id={`${track.id}-title`}
                className="font-display text-[30px] leading-none font-medium tracking-[-0.03em] sm:text-[36px]"
              >
                {track.title}
              </h3>
              <p className="mt-3 max-w-[440px] text-[16px] leading-[1.6] text-cocoa">{track.body}</p>
              <ul className="mt-7 border-b border-line text-[16px] leading-[1.5]">
                {track.points.map((point) => (
                  <li key={point} className="flex gap-2.5 border-t border-line py-3.5">
                    <Check />
                    {point}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
