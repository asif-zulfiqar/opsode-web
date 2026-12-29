import { enterprise } from "@/content/enterprise";

const { support: content } = enterprise;

/** Development and support on signal: one large statement, two plain lists. */
export function SupportSection() {
  return (
    <section id="support" aria-labelledby="support-title" className="bg-signal py-[88px] text-espresso lg:py-[130px]">
      <div className="wrap">
        <h2 id="support-title" className="font-display text-[52px] leading-[0.94] font-medium tracking-[-0.045em] sm:text-[84px] lg:text-[128px]">
          {content.title}
        </h2>
        <div className="mt-12 grid gap-12 lg:mt-20 lg:grid-cols-[minmax(0,4fr)_minmax(0,4fr)_minmax(0,4fr)] lg:gap-14">
          <p className="text-[21px] leading-[1.45] font-medium text-pretty lg:text-[24px]">{content.lead}</p>
          {content.tracks.map((track) => (
            <article key={track.id} aria-labelledby={`${track.id}-title`}>
              <h3 id={`${track.id}-title`} className="text-[21px] leading-tight font-semibold">
                {track.title}
              </h3>
              <p className="mt-2 text-[17px] leading-[1.55]">{track.body}</p>
              <ul className="mt-5 border-b border-espresso/25 text-[17px] leading-[1.45] font-medium">
                {track.points.map((point) => (
                  <li key={point} className="border-t border-espresso/25 py-3.5">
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
