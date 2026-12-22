// Homepage copy. Draft copy comes from docs/design-refs/opsode-home-mockup.html.
// Numbers marked "TODO confirm" are illustrative until product confirms them.

export type HeroStat = {
  /** Numerals only, set in Doto. */
  value: string;
  /** Short unit after the numerals. */
  unit?: string;
  label: string;
};

export type ConsoleAgent = {
  id: string;
  name: string;
  task: string;
};

export type ConsoleMeter = {
  layer: string;
  provider: string;
  /** Latency in milliseconds. */
  ms: number;
  /** Lit segments out of 6. */
  level: number;
};

export const home = {
  hero: {
    badge: "Private beta · BYOK voice infrastructure",
    title: {
      lead: "The voice AI infra enterprises",
      accent: "actually trust.",
    },
    subline:
      "Run voice agents on your own speech-to-text, LLM, text-to-speech and SIP accounts. Sub-500 ms responses, cloud or on-premises, for a flat $0.04 a minute.",
    primaryCta: { label: "Talk to a live agent", href: "/demo/" },
    secondaryCta: { label: "Request early access", href: "/early-access/" },
    stats: [
      { value: "<500", unit: "ms", label: "response time" },
      { value: "5", unit: "layers", label: "all bring-your-own" },
      { value: "$0.04", label: "per minute, flat" },
    ] satisfies HeroStat[],
  },

  console: {
    label: "Live agent console",
    title: "Live agent",
    status: "Ready",
    talk: { label: "Tap to talk to Maya", href: "/demo/" },
    pickerLabel: "Choose an agent",
    agents: [
      { id: "clinic", name: "Clinic", task: "Book & move" },
      { id: "collections", name: "Collections", task: "Payment plans" },
      { id: "support", name: "Support", task: "Orders & returns" },
    ] satisfies ConsoleAgent[],
    metersLabel: "Response time by layer",
    unit: "ms",
    meters: [
      { layer: "STT", provider: "Deepgram", ms: 170, level: 3 }, // TODO confirm
      { layer: "LLM", provider: "GPT-4o mini", ms: 270, level: 4 }, // TODO confirm
      { layer: "TTS", provider: "ElevenLabs", ms: 172, level: 3 }, // TODO confirm
    ] satisfies ConsoleMeter[],
  },

  providerRail: {
    // Two lines on desktop, one line on mobile.
    label: ["Plug in the providers", "you already pay for"],
    providers: [
      "Deepgram",
      "ElevenLabs",
      "OpenAI",
      "Anthropic",
      "Cartesia",
      "Twilio",
      "Telnyx",
      "AWS S3",
    ],
  },
};
