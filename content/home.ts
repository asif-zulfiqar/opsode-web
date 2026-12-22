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

export type PatchLayer = {
  id: string;
  /** Short mono tag on the socket card. */
  tag: string;
  name: string;
};

export type PatchProvider = {
  id: string;
  name: string;
  /** Model, product or detail shown in mono on the right of the module. */
  detail: string;
};

export type PatchLink = {
  layer: string;
  provider: string;
  /** Drawn as a dashed cable: the call switches to it mid-call. */
  fallback?: boolean;
};

export type PlatformScreen = {
  id: string;
  label: string;
  src: string;
  alt: string;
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

  patchBay: {
    index: "01",
    label: "Bring your own keys",
    // Two lines on desktop.
    title: ["Every layer is", "your provider."],
    lead: "Plug your own accounts into each layer of the call. You pay them directly, at your rates. Swap one without touching the agent.",
    diagramLabel: "Each call layer and the provider it is plugged into",
    connectedTo: "connected to",
    fallbackTo: "falls back to",
    layers: [
      { id: "stt", tag: "STT", name: "Speech-to-text" },
      { id: "llm", tag: "LLM", name: "Language model" },
      { id: "tts", tag: "TTS", name: "Text-to-speech" },
      { id: "storage", tag: "STORE", name: "Storage" },
      { id: "sip", tag: "SIP", name: "Telephony" },
    ] satisfies PatchLayer[],
    // Order is the order of modules in the bay, top to bottom.
    providers: [
      { id: "deepgram", name: "Deepgram", detail: "Nova-3" },
      { id: "assemblyai", name: "AssemblyAI", detail: "Universal" },
      { id: "openai", name: "OpenAI", detail: "GPT-4o mini" },
      { id: "anthropic", name: "Anthropic", detail: "Claude · fallback" },
      { id: "elevenlabs", name: "ElevenLabs", detail: "Flash v2.5" },
      { id: "cartesia", name: "Cartesia", detail: "Sonic" },
      { id: "s3", name: "AWS S3", detail: "your bucket" },
      { id: "twilio", name: "Twilio", detail: "SIP trunk" },
    ] satisfies PatchProvider[],
    // Order is the order the cables draw in.
    links: [
      { layer: "stt", provider: "deepgram" },
      { layer: "llm", provider: "openai" },
      { layer: "llm", provider: "anthropic", fallback: true },
      { layer: "tts", provider: "elevenlabs" },
      { layer: "storage", provider: "s3" },
      { layer: "sip", provider: "twilio" },
    ] satisfies PatchLink[],
    caption: "DASHED = FALLBACK · SWITCHES MID-CALL",
    facts: [
      {
        title: "Your keys, your vault",
        body: "Encrypted at rest. Enterprise keeps them in its own cloud KMS.",
      },
      {
        title: "No markup on usage",
        body: "Speech, model and phone minutes are billed by each provider.",
      },
      {
        title: "Swap in one click",
        body: "Change a provider or add a fallback. The agent keeps running.",
      },
    ],
  },

  platform: {
    index: "02",
    label: "Platform",
    title: "Build it. Call it. Measure it.",
    lead: "A no-code builder and a REST API on the same agents, with every call, cost and millisecond on record.",
    switchLabel: "Product screens",
    // The approved mockup opens on Calls.
    defaultScreen: "calls",
    screens: [
      {
        id: "build",
        label: "Build",
        src: "/images/product/screen-agent-builder.webp",
        alt: "Opsode agent builder: system prompt, tools, the provider stack for each layer and a test call.",
      },
      {
        id: "calls",
        label: "Calls",
        src: "/images/product/screen-calls.webp",
        alt: "Opsode call log: a list of calls, and one call open with its waveform, transcript, tool calls and fee.",
      },
      {
        id: "analytics",
        label: "Analytics",
        src: "/images/product/screen-analytics.webp",
        alt: "Opsode analytics: call KPIs, a call volume chart, why calls ended and latency by layer.",
      },
      {
        id: "providers",
        label: "Providers",
        src: "/images/product/screen-providers.webp",
        alt: "Opsode providers: bring-your-own-key provider cards, the key vault and routing rules.",
      },
    ] satisfies PlatformScreen[],
  },
};
