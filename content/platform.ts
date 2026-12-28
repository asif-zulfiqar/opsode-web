// /platform copy. The build, calls and analytics screens are shared with
// the homepage platform stack (content/home.ts). Numbers marked "TODO confirm" are
// illustrative.

import { home, type HeroStat, type PlatformScreen } from "./home";

export type PlatformFeature = {
  id: string;
  /** Two-digit section number. */
  index: string;
  label: string;
  title: string;
  lead: string;
  points: string[];
  screen: Pick<PlatformScreen, "src" | "alt">;
};

function screen(id: string): PlatformScreen {
  const found = home.platform.screens.find((s) => s.id === id);
  if (!found) throw new Error(`Unknown platform screen: ${id}`);
  return found;
}

export const platform = {
  description:
    "A no-code agent builder and a REST API on the same agents, with every call, cost and millisecond on record, on your own speech, model, voice and phone providers.",

  hero: {
    badge: "No-code builder · REST API",
    title: { lead: "Build it. Call it.", accent: "Measure it." },
    subline:
      "A no-code builder and a REST API on the same agents. Every call, cost and millisecond is on record, and every layer runs on your own provider accounts.",
    primaryCta: { label: "Talk to a live agent", href: "/demo/" },
    secondaryCta: { label: "Request early access", href: "/early-access/" },
    stats: home.hero.stats satisfies HeroStat[],
  },

  features: [
    {
      id: "builder",
      index: "01",
      label: "Agent builder",
      title: "Build the agent once.",
      lead: "Write the prompt, add tools and choose a provider for every layer. Test it with a call in the browser before it answers a real number.",
      points: [
        "System prompt and tools in one place",
        "A provider stack for each layer, with fallbacks",
        "Test calls straight from the builder",
      ],
      screen: screen("build"),
    },
    {
      id: "calls",
      index: "02",
      label: "Calls",
      title: "Every call, on the record.",
      lead: "Each call keeps its waveform, transcript, tool calls and fee, so you can see what the agent heard, said and did.",
      points: [
        "Waveform and full transcript",
        "Tool calls shown where they happened",
        "The platform fee for every call",
      ],
      screen: screen("calls"),
    },
    {
      id: "analytics",
      index: "03",
      label: "Analytics",
      title: "See where calls go wrong.",
      lead: "Call volume, why calls ended and latency for each layer, so a slow provider shows up before your customers notice it.",
      points: ["Call KPIs and volume over time", "Why calls ended", "Latency by layer"],
      screen: screen("analytics"),
    },
    {
      id: "providers",
      index: "04",
      label: "Providers",
      title: "Your keys, in one vault.",
      lead: "Connect your speech, model, voice, storage and SIP accounts, then set routing rules and a fallback for each layer.",
      points: [
        "A card for every provider you connect",
        "Keys encrypted at rest in the vault",
        "Routing rules and fallbacks per layer",
      ],
      screen: {
        src: "/images/product/screen-providers.webp",
        alt: "Opsode providers: bring-your-own-key provider cards, the key vault and routing rules.",
      },
    },
  ] satisfies PlatformFeature[],

  api: {
    index: "05",
    label: "REST API",
    title: "Everything in the builder, over HTTP.",
    lead: "Create agents, start outbound calls and read transcripts from your own code. The API runs the same agents as the dashboard.",
    cta: { label: "Read the API reference", href: "#" }, // TODO confirm URL: API reference
    request: {
      method: "POST",
      path: "/v1/calls",
      label: "Create a call",
      copyLabel: "Copy",
      copiedLabel: "Copied",
      // TODO confirm: endpoint, field names and IDs are illustrative until the API reference is public.
      code: `curl https://api.opsode.com/v1/calls \\
  -H "Authorization: Bearer $OPSODE_API_KEY" \\
  -H "Content-Type: application/json" \\
  -d '{
    "agent_id": "agt_clinic_booking",
    "to": "+14155550123",
    "from": "+14155550100",
    "metadata": { "patient_id": "p_8841" }
  }'`,
    },
  },
};
