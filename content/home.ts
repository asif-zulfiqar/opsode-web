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
  /** What to try saying, shown on the large console (/demo). */
  prompt?: string;
  /** Label under the mic while this agent is selected. Default: console.talk.label. */
  talkLabel?: string;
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

export type SetupStep = {
  /** Two-digit step number, set in Doto. */
  number: string;
  title: string;
  body: string;
};

export type ReliabilityGauge = {
  title: string;
  /** Short value set in Doto: numerals plus at most a unit letter. */
  value: string;
  /** Mono unit under the value. */
  unit: string;
  body: string;
  /** How far the needle sits along the dial, 0 to 1. Decorative. */
  level: number;
};

export type PricingPlan = {
  id: string;
  name: string;
  /** Numerals only, set in Doto. */
  price: string;
  unit: string;
  features: string[];
  cta: { label: string; href: string };
};

export type FeeRate = {
  id: string;
  label: string;
  /** Platform fee in dollars per minute. */
  perMinute: number;
  /** Opsode's own bar: signal fill and semibold label. */
  highlight?: boolean;
};

export type CompareRow = {
  feature: string;
  opsode: string;
  /** In the order of compare.competitors. */
  others: [string, string, string];
};

export type FaqItem = {
  id: string;
  question: string;
  answer: string;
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

  setup: {
    index: "03",
    label: "Setup",
    title: "Live in an afternoon.",
    lead: "No engineering team needed. Connect keys in the dashboard and your first agent answers in under ten minutes.",
    steps: [
      {
        number: "01",
        title: "Get API access",
        body: "We onboard private-beta teams in stages.",
      },
      {
        number: "02",
        title: "Connect your keys",
        body: "Add STT, TTS, LLM, storage and SIP keys to the vault.",
      },
      {
        number: "03",
        title: "Build the agent",
        body: "Prompt, tools and voice, in the builder or by API.",
      },
      {
        number: "04",
        title: "Go live",
        body: "Point a number at it, or start outbound calls.",
      },
    ] satisfies SetupStep[],
  },

  reliability: {
    index: "04",
    label: "Reliability",
    uptime: "99.9",
    // Two lines on desktop.
    title: ["Uptime, with failover", "on every layer."],
    lead: "If a provider slows down or fails, the call moves to your fallback mid-conversation.",
    gauges: [
      {
        title: "Routing",
        value: "12", // TODO confirm: number of regions
        unit: "regions",
        body: "Calls go to the nearest healthy region.",
        level: 0.4,
      },
      {
        title: "Health checks",
        value: "4s", // TODO confirm: health-check interval
        unit: "interval",
        body: "Every provider is checked every few seconds.",
        level: 0.75,
      },
      {
        title: "Failover",
        value: "1.2s", // TODO confirm: failover trigger
        unit: "trigger",
        body: "A slow layer switches to its fallback mid-call.",
        level: 0.55,
      },
      {
        title: "Monitoring",
        value: "24/7",
        unit: "on call",
        body: "Incidents and alerts reach your team first.",
        level: 0.9,
      },
    ] satisfies ReliabilityGauge[],
  },

  pricing: {
    index: "05",
    label: "Pricing",
    // Two lines; the second is set in signal.
    title: ["Pay providers direct.", "Pay us $0.04 a minute."],
    lead: "No bundles and no markup on models. Your speech, model and phone bills stay with the providers you already chose.",
    // Prices and features from the current opsode.com pricing section.
    plans: [
      {
        id: "standard",
        name: "Standard BYOC",
        price: "$0.04",
        unit: "/ min",
        features: ["All BYOK providers", "Unlimited concurrent calls", "Standard support access"],
        cta: { label: "Request access", href: "/early-access/" },
      },
      {
        id: "enterprise",
        name: "Enterprise",
        price: "$0.02",
        unit: "/ min",
        features: [
          "Everything in Standard",
          "On-premises deployment",
          "Dedicated infrastructure",
          "Custom development services",
          "SOC 2 / HIPAA / GDPR Compliance",
        ],
        cta: { label: "Talk to sales", href: "/enterprise/" },
      },
    ] satisfies PricingPlan[],
    calculator: {
      title: "Platform fee calculator",
      sliderLabel: "Minutes per month",
      /** Spoken after the number by screen readers: "50,000 minutes per month". */
      valueSuffix: "minutes per month",
      min: 1_000,
      max: 200_000,
      step: 1_000,
      initial: 50_000,
      totalsLabel: "Platform fee per month",
      rates: [
        { id: "opsode", label: "Opsode", perMinute: 0.04, highlight: true },
        { id: "vapi", label: "Vapi hosting", perMinute: 0.05 },
        { id: "retell", label: "Retell voice infrastructure", perMinute: 0.055 },
      ] satisfies FeeRate[],
      footnote: "Platform fee only. Competitor rates from their public pricing pages.",
    },
  },

  compare: {
    index: "06",
    label: "Compare",
    title: "Every layer, your choice.",
    featureHeader: "Feature",
    scrollLabel: "Opsode compared with Retell AI, Vapi and ElevenLabs Agents",
    competitors: ["Retell AI", "Vapi", "ElevenLabs Agents"],
    // Rows and values from the current opsode.com comparison table.
    rows: [
      {
        feature: "Platform pricing model",
        opsode: "Per-minute billing",
        others: ["Per-minute markup", "Per-minute markup", "Per-character markup"],
      },
      { feature: "BYOK · STT", opsode: "Full BYOK", others: ["Limited", "Limited", "No"] },
      { feature: "BYOK · TTS", opsode: "Full BYOK", others: ["Partial", "Partial", "Platform only"] },
      { feature: "BYOK · LLM", opsode: "Any provider", others: ["Partial", "Partial", "No"] },
      { feature: "BYOK · SIP trunks", opsode: "Any SIP", others: ["Twilio only", "Twilio/Vonage", "No"] },
      {
        feature: "BYOK · Storage",
        opsode: "Your bucket",
        others: ["Platform storage", "Platform storage", "Platform storage"],
      },
      { feature: "Uptime", opsode: "99.9% uptime", others: ["Best effort", "99.5%", "Best effort"] },
      {
        feature: "Est. cost for 10k min/mo",
        opsode: "Per-minute + vendor bills",
        others: ["~$800–1,200", "~$700–1,000", "~$600–900"],
      },
    ] satisfies CompareRow[],
    footnote:
      "Estimates based on publicly available pricing as of early 2026. Your actual API costs depend on providers chosen.",
  },

  enterprise: {
    index: "07",
    label: "Enterprise",
    // Two lines on desktop.
    title: ["Run the whole stack", "on your own servers."],
    lead: "Dedicated infrastructure or fully on-premises, with SOC 2, HIPAA and GDPR controls and an engineer who knows your setup.",
    primaryCta: { label: "Talk to sales", href: "/enterprise/#contact" }, // TODO confirm URL: sales contact
    secondaryCta: { label: "Enterprise overview", href: "/enterprise/" },
  },

  faq: {
    index: "08",
    label: "FAQ",
    title: "Questions engineers ask first.",
    docsCta: { label: "Read the docs", href: "#" }, // TODO confirm URL: docs site
    // The first answer is the mockup copy. Answers 2–6 are drafted from facts
    // used elsewhere on this page (providers, pricing, compare table).
    // TODO confirm answers 2–6 with product.
    items: [
      {
        id: "byok",
        question: "What does bring your own keys mean?",
        answer:
          "You connect your own accounts for speech-to-text, the language model, text-to-speech, storage and SIP. Calls run on those accounts and each provider bills you directly. Opsode charges only the platform fee.",
      },
      {
        id: "providers",
        question: "Which providers can I connect?",
        answer:
          "Speech-to-text from Deepgram or AssemblyAI, language models from OpenAI or Anthropic, voices from ElevenLabs or Cartesia, storage in AWS S3, and any SIP trunk, including Twilio and Telnyx. Each layer can also have a fallback.",
      },
      {
        id: "markup",
        question: "Do you mark up provider usage?",
        answer:
          "No. Speech, model and phone minutes are billed by each provider at your own rates. Opsode charges a flat platform fee of $0.04 a minute, or $0.02 on Enterprise.",
      },
      {
        id: "on-prem",
        question: "Can I run Opsode on-premises?",
        answer:
          "Yes, on the Enterprise plan. Run the whole stack on your own servers or on dedicated infrastructure, with SOC 2, HIPAA and GDPR controls.",
      },
      {
        id: "switch",
        question: "How do I switch providers later?",
        answer:
          "Change the provider for a layer in the dashboard or through the API. The agent keeps running, and a fallback can take over mid-call if a provider slows down or fails.",
      },
      {
        id: "data",
        question: "Where is call data stored?",
        answer:
          "Recordings and transcripts go to your own storage bucket, such as AWS S3. Provider keys are encrypted at rest, and Enterprise keeps them in its own cloud KMS.",
      },
    ] satisfies FaqItem[],
  },

  finalCta: {
    // Two lines on desktop.
    title: ["Hear it before", "you believe it."],
    lead: "Talk to a live agent in your browser. No signup, about a minute.",
    primaryCta: { label: "Talk to a live agent", href: "/demo/" },
    secondaryCta: { label: "Request early access", href: "/early-access/" },
  },
};
