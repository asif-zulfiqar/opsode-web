import { platform } from "@/content/platform";
import { Button } from "@/components/ui/Button";
import { CodePanel } from "./CodePanel";

const { api: content } = platform;

/** REST API on signal: text left, a create-call request in the espresso code panel right. */
export function ApiSection() {
  return (
    <section id="api" aria-labelledby="api-title" className="bg-signal text-espresso py-[88px] lg:py-[140px]">
      <div className="wrap grid items-center gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
        <div>
          <h2
            id="api-title"
            className="font-display text-display-m font-medium text-balance sm:text-display-l xl:text-[72px] xl:leading-[0.96]"
          >
            {content.title}
          </h2>
          <p className="mt-5 max-w-[500px] text-[17px] leading-[1.6] lg:text-lead">{content.lead}</p>
          <Button href={content.cta.href} variant="dark" className="mt-8 max-sm:w-full">
            {content.cta.label}
          </Button>
        </div>

        <CodePanel {...content.request} />
      </div>
    </section>
  );
}
