// Homepage copy. Draft copy comes from docs/design-refs/opsode-home-mockup.html.
// Numbers marked "TODO confirm" are illustrative until product confirms them.

import type { ProviderLayer } from "./providers";

export type CallLine = { from: "agent" | "caller"; text: string };

/** A sample agent on the hero call bar, with its scripted call. */
export type CallAgent = {
  id: string;
  name: string;
  persona: string;
  /** Line under "Talk to …" before the call. */
  idle: string;
  lines: CallLine[];
};

export type LatencyPart = {
  id: "stt" | "llm" | "tts";
  /** On the call bar. */
  short: string;
  /** On the story's total bar. */
  label: string;
  ms: number;
};

export type CallFaqItem = FaqItem & {
  /** Phrase of the answer set in signal. */
  accent?: string;
  link: { label: string; href: string };
};

export type ConsoleAgent = {
  id: string;
  name: string;
  task: string;
  /** What to try saying, shown on the large console (/demo). */
  prompt?: string;
  /** Label under the mic while this agent is selected. */
  talkLabel?: string;
};

export type ConsoleMeter = {
  layer: string;
  provider: string;
  /** Latency in milliseconds. */
  ms: number;
};

export type PatchLayer = {
  id: ProviderLayer;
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

export type ReliabilityGauge = {
  title: string;
  /** Short value: numerals plus at most a unit letter. */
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
  /** Numerals only. */
  price: string;
  unit: string;
  /** The same price as a number, for the monthly total. */
  perMinute: number;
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

export type FaqItem = {
  id: string;
  question: string;
  answer: string;
};

export type StoryLayer = {
  id: string;
  /** Two-digit step number. */
  number: string;
  name: string;
  /** Panel background. */
  tone: "espresso" | "cream" | "signal";
  title: string;
  body?: string;
  /** Provider chips. */
  providers: string[];
  /** Words the mini waveform turns into (Hearing panel only). */
  transcript?: string;
  src: string;
  alt: string;
};

export type NumberStat = {
  /** Text before the number that counts, e.g. "<" or "$". */
  prefix?: string;
  value: number;
  decimals?: number;
  /** Same size, straight after the number, e.g. "/5". */
  tail?: string;
  /** Set smaller, after the number. */
  suffix?: string;
  label: string;
};

export type PlatformScreen = {
  id: string;
  /** One sentence of the section heading. */
  title: string;
  body: string;
  src: string;
  alt: string;
  /** Phone crop: image width as a share of the frame, and how far it starts to the left. */
  crop: { width: string; left: string };
};

export type UseCase = {
  id: string;
  name: string;
  /** Original icon file in public/images/brand. */
  icon: string;
  /** The file is drawn in white: darken it for the cream tile. */
  iconIsWhite?: boolean;
  src: string;
  width: number;
  height: number;
  alt: string;
  /** object-position of the photo inside the tall card. */
  focus: string;
  caller: string;
  agent: string;
};

/** One sample turn. Every latency figure on the site comes from here. */
const latencyParts = [
  { id: "stt", short: "Hear", label: "Hearing · your STT", ms: 134 }, // TODO confirm
  { id: "llm", short: "Think", label: "Thinking · your model", ms: 212 }, // TODO confirm
  { id: "tts", short: "Speak", label: "Speaking · your voice", ms: 116 }, // TODO confirm
] satisfies LatencyPart[];
const [hear, think, speak] = latencyParts;

export const home = {
  latency: {
    unit: "ms",
    parts: latencyParts,
    total: hear.ms + think.ms + speak.ms, // 462, TODO confirm
  },

  hero: {
    badge: "Private beta · bring your own keys",
    title: {
      // One claim per line on phones.
      lead: ["Your stack.", "Your keys."],
      accent: "Our call engine.",
    },
    subline: "Plug your own speech, model, voice and phone accounts into Opsode and run production voice agents for $0.04 a minute.",
    note: "No signup. Your mic is used only during the call.",
    image: {
      src: "/images/hardware/base-unit.webp",
      alt: "Opsode base unit holding SIP, STT, TTS and S3 cartridges, with the orange LLM cartridge lifted out of its slot.",
    },
  },

  // "Start call" plays a scripted sample until the browser call is wired.
  callBar: {
    label: "Talk to a sample agent",
    talkTo: "Talk to",
    pickerLabel: "Choose an agent",
    start: "Start call",
    end: "End call",
    onCall: "On call with",
    connecting: "Connecting",
    /** After the agent's name. */
    speaking: "is speaking",
    callerSpeaking: "You are speaking",
    pause: "Listening",
    finished: "Call finished",
    sampleTitle: "Sample call",
    sampleNote: "Scripted, not live",
    transcriptLabel: "Transcript",
    you: "You",
    lastReply: "Last reply took",
    agents: [
      {
        id: "clinic",
        name: "Clinic",
        persona: "Maya",
        idle: "Booking agent · 30-second sample",
        lines: [
          { from: "agent", text: "Northside Clinic, this is Maya. How can I help?" },
          { from: "caller", text: "I need to move my appointment on Friday." },
          { from: "agent", text: "Sure. Can I have your full name and date of birth?" },
          { from: "caller", text: "Sam Rivera, the fourth of March." },
          { from: "agent", text: "Thanks, Sam. I have Monday morning or Tuesday afternoon." },
          { from: "caller", text: "Tuesday afternoon, please." },
          { from: "agent", text: "Done. You're booked, and a text is on its way." },
        ],
      },
      {
        id: "collections",
        name: "Collections",
        persona: "Theo",
        idle: "Payments agent · 30-second sample",
        lines: [
          { from: "agent", text: "Hi, this is Theo, calling about your open balance of $240." },
          { from: "caller", text: "I can't pay it all today." },
          { from: "agent", text: "That's fine. Would three payments of $80 work for you?" },
          { from: "caller", text: "Yes, if the first one is next Friday." },
          { from: "agent", text: "It is. Friday, then the same day in the next two months." },
          { from: "caller", text: "Great, set it up." },
          { from: "agent", text: "All set. You'll get the schedule by text." },
        ],
      },
      {
        id: "support",
        name: "Support",
        persona: "Priya",
        idle: "Orders agent · 30-second sample",
        lines: [
          { from: "agent", text: "Hi, you've reached support. I'm Priya. What's going on?" },
          { from: "caller", text: "My order arrived damaged." },
          { from: "agent", text: "Sorry about that. What's the order number?" },
          { from: "caller", text: "It's four, one, seven, two." },
          { from: "agent", text: "Found it. Do you want a replacement or a refund?" },
          { from: "caller", text: "A replacement, please." },
          { from: "agent", text: "It ships today, with a return label in your inbox." },
        ],
      },
    ] satisfies CallAgent[],
  },

  // Shared by the /demo console and its call chain.
  console: {
    status: "Ready",
    pickerLabel: "Choose an agent",
    metersLabel: "Response time by layer",
    unit: "ms",
    meters: [
      { layer: "STT", provider: "Deepgram", ms: hear.ms },
      { layer: "LLM", provider: "GPT-4o mini", ms: think.ms },
      { layer: "TTS", provider: "ElevenLabs", ms: speak.ms },
    ] satisfies ConsoleMeter[],
  },

  providerRail: {
    label: "Works with the accounts you already pay for",
    // role: what the provider does on a call.
    providers: [
      { name: "Deepgram", role: "Hearing" },
      { name: "ElevenLabs", role: "Speaking" },
      { name: "OpenAI", role: "Thinking" },
      { name: "Twilio", role: "Phone line" },
      { name: "Anthropic", role: "Thinking" },
      { name: "Cartesia", role: "Speaking" },
      { name: "Telnyx", role: "Phone line" },
      { name: "AWS S3", role: "Remembering" },
    ],
  },

  story: {
    intro: {
      chip: "Start",
      // One claim per line.
      title: ["One call.", "Five cartridges."],
      lead: "Every Opsode call runs through five layers. Each one is a cartridge you choose, and you can swap it without stopping the line.",
    },
    layers: [
      {
        id: "phone-line",
        number: "01",
        name: "Phone line",
        tone: "espresso",
        title: "Bring your SIP trunk.",
        body: "Twilio, Telnyx or your own carrier; your numbers stay yours.",
        providers: ["Twilio", "Telnyx", "Your own carrier"],
        src: "/images/hardware/cart-sip.webp",
        alt: "White SIP cartridge with an orange fallback cartridge behind it.",
      },
      {
        id: "hearing",
        number: "02",
        name: "Hearing",
        tone: "cream",
        title: "Speech-to-text from Deepgram, AssemblyAI or any provider you trust.",
        providers: ["Deepgram", "AssemblyAI"],
        transcript: "I need to move Friday's appointment.",
        src: "/images/hardware/cart-stt.webp",
        alt: "Dark STT cartridge with an orange fallback cartridge behind it.",
      },
      {
        id: "thinking",
        number: "03",
        name: "Thinking",
        tone: "signal",
        title: "Any model, from OpenAI to Anthropic to your own.",
        body: "Set a fallback and it switches mid-call.",
        providers: ["OpenAI", "Anthropic", "Your own model"],
        src: "/images/hardware/cart-llm.webp",
        alt: "Orange LLM cartridge with a dark fallback cartridge behind it.",
      },
      {
        id: "speaking",
        number: "04",
        name: "Speaking",
        tone: "espresso",
        title: "Your voices from ElevenLabs, Cartesia and others.",
        providers: ["ElevenLabs", "Cartesia"],
        src: "/images/hardware/cart-tts.webp",
        alt: "White TTS cartridge with an orange fallback cartridge behind it.",
      },
      {
        id: "remembering",
        number: "05",
        name: "Remembering",
        tone: "cream",
        title: "Recordings and transcripts go to your own bucket.",
        body: "Nothing stays with us unless you want it to.",
        providers: ["AWS S3"],
        src: "/images/hardware/cart-store.webp",
        alt: "Dark S3 storage cartridge.",
      },
    ] satisfies StoryLayer[],
    outro: {
      chip: "Total",
      line: "From “hello” to an answer",
      // The figures come from home.latency.
      scale: { from: "0 ms", note: "sample turn, measured on our test line", to: "500 ms" }, // TODO confirm
      cta: { label: "See how BYOK works", href: "/byok/" },
    },
    progressLabel: "Jump to a layer",
  },

  numbers: {
    title: "Opsode in numbers",
    stats: [
      { prefix: "<", value: 500, suffix: "ms", label: "reply time" },
      { value: 99.9, decimals: 1, suffix: "%", label: "uptime" },
      { prefix: "$", value: 0.04, decimals: 2, label: "per minute" },
      { value: 5, tail: "/5", label: "layers on your keys" },
    ] satisfies NumberStat[],
  },

  patchBay: {
    // Two lines on desktop.
    title: ["Every layer is", "your provider."],
    lead: "Plug your own accounts into each layer of the call. You pay them directly, at your rates. Swap one without touching the agent.",
    diagramLabel: "Each call layer and the provider it is plugged into",
    connectedTo: "connected to",
    fallbackTo: "falls back to",
    layers: [
      { id: "stt", name: "Speech-to-text" },
      { id: "llm", name: "Language model" },
      { id: "tts", name: "Text-to-speech" },
      { id: "storage", name: "Storage" },
      { id: "sip", name: "Telephony" },
    ] satisfies PatchLayer[],
    // Order is the order of modules in the bay, top to bottom.
    providers: [
      { id: "deepgram", name: "Deepgram", detail: "Nova-3" },
      { id: "assemblyai", name: "AssemblyAI", detail: "Universal" },
      { id: "openai", name: "OpenAI", detail: "GPT-4o mini" },
      { id: "anthropic", name: "Anthropic", detail: "Claude, fallback" },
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
    caption: "The dashed cable is the fallback. Calls move to it mid-conversation.",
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
    title: "Build it. Call it. Measure it.",
    screens: [
      {
        id: "build",
        title: "Build it.",
        body: "Write the prompt, connect your tools and pick a provider for each layer, in the builder or through the API.",
        src: "/images/product/screen-agent-builder.webp",
        alt: "Opsode agent builder: system prompt, tools, the provider stack for each layer and a test call.",
        crop: { width: "212%", left: "-31%" },
      },
      {
        id: "calls",
        title: "Call it.",
        body: "Point a number at your agent or dial out. Every call keeps its recording, transcript and fee.",
        src: "/images/product/screen-calls.webp",
        alt: "Opsode call log: a list of calls, and one call open with its waveform, transcript, tool calls and fee.",
        crop: { width: "208%", left: "-108%" },
      },
      {
        id: "analytics",
        title: "Measure it.",
        body: "See how many calls get resolved, why they end and how long each layer takes to answer.",
        src: "/images/product/screen-analytics.webp",
        alt: "Opsode analytics: call KPIs, a call volume chart, why calls ended and latency by layer.",
        crop: { width: "178%", left: "-26%" },
      },
    ] satisfies PlatformScreen[],
  },

  useCases: {
    title: "Built for calls that matter",
    lead: "Appointments, payments, deliveries, returns. Each call ends with something done.",
    rowLabel: "Example calls by industry",
    previous: "Previous calls",
    next: "More calls",
    callerLabel: "Caller:",
    agentLabel: "Agent:",
    // The original icon set has no logistics or insurance icon: logistics uses
    // the building, insurance the badge. No icon appears twice.
    items: [
      {
        id: "healthcare",
        name: "Healthcare",
        icon: "/images/brand/icon-healthcare-bag.svg",
        src: "/images/usecases/usecase-healthcare.webp",
        width: 1600,
        height: 1058,
        alt: "Two clinicians reading a patient file at a clinic front desk.",
        focus: "74% 50%",
        caller: "I need to move Friday's appointment.",
        agent: "Tuesday afternoon works. Booked.",
      },
      {
        id: "collections",
        name: "Collections",
        icon: "/images/brand/icon-financial-service.svg",
        src: "/images/usecases/usecase-collections.webp",
        width: 1600,
        height: 1067,
        alt: "A person using a cash machine on a quiet street.",
        focus: "62% 50%",
        caller: "I can't pay it all today.",
        agent: "Three payments of $80. All set.",
      },
      {
        id: "support",
        name: "Support",
        icon: "/images/brand/icon-phone.svg",
        src: "/images/usecases/usecase-support.webp",
        width: 1600,
        height: 1067,
        alt: "A support agent with a headset working across several monitors.",
        focus: "14% 50%",
        caller: "Where is my order?",
        agent: "Out for delivery. It arrives by 6 pm.",
      },
      {
        id: "logistics",
        name: "Logistics",
        icon: "/images/brand/icon-realstate-building.svg",
        src: "/images/usecases/usecase-logistics.webp",
        width: 1600,
        height: 1067,
        alt: "Warehouse staff walking between tall storage racks.",
        focus: "42% 50%",
        caller: "Can the driver come after four?",
        agent: "Yes. You're booked for 4 to 6 pm.",
      },
      {
        id: "retail",
        name: "Retail",
        icon: "/images/brand/icon-ecomerce-basket.svg",
        src: "/images/usecases/usecase-retail.webp",
        width: 1600,
        height: 1067,
        alt: "A shopkeeper behind the counter of a small jewellery shop.",
        focus: "52% 50%",
        caller: "I'd like to return this bracelet.",
        agent: "No problem. I've sent you a label.",
      },
      {
        id: "insurance",
        name: "Insurance",
        icon: "/images/brand/icon-badge.svg",
        iconIsWhite: true,
        src: "/images/usecases/usecase-insurance.webp",
        width: 1600,
        height: 900,
        alt: "A customer going through paperwork at a desk with an adviser.",
        focus: "34% 50%",
        caller: "Someone hit my parked car.",
        agent: "Claim opened. We'll call by noon.",
      },
    ] satisfies UseCase[],
  },

  reliability: {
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
    // One sentence per line.
    title: ["Pay providers direct.", "Pay us $0.04 a minute."],
    lead: "No bundles and no markup on models. Your speech, model and phone bills stay with the providers you already chose.",
    // Prices and features from the current opsode.com pricing section.
    plans: [
      {
        id: "standard",
        name: "Standard BYOC",
        price: "$0.04",
        unit: "/ min",
        perMinute: 0.04,
        features: ["All BYOK providers", "Unlimited concurrent calls", "Standard support access"],
        cta: { label: "Request access", href: "/early-access/" },
      },
      {
        id: "enterprise",
        name: "Enterprise",
        price: "$0.02",
        unit: "/ min",
        perMinute: 0.02,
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
    /** Follows the slider value on each plan card: "50,000 minutes a month". */
    monthly: "minutes a month",
    calculator: {
      title: "Platform fee calculator",
      sliderLabel: "Minutes per month",
      /** Spoken after the number by screen readers: "50,000 minutes per month". */
      valueSuffix: "minutes per month",
      min: 1_000,
      max: 200_000,
      step: 1_000,
      initial: 50_000,
      /** Labels under the slider. */
      ticks: [1_000, 50_000, 100_000, 150_000, 200_000],
      totalsLabel: "Platform fee per month",
      rates: [
        { id: "opsode", label: "Opsode", perMinute: 0.04, highlight: true },
        { id: "vapi", label: "Vapi hosting", perMinute: 0.05 },
        { id: "retell", label: "Retell voice infrastructure", perMinute: 0.055 },
      ] satisfies FeeRate[],
      footnote: "Platform fee only. Competitor rates from their public pricing pages.",
    },
  },

  onPrem: {
    title: "Run the whole stack on your own servers.",
    facts: [
      { title: "Your network", body: "Calls, recordings and transcripts stay on infrastructure you control." }, // TODO confirm
      { title: "Your keys in your KMS", body: "Provider keys are held in your own cloud KMS, not ours." },
      { title: "Same dashboard", body: "Build agents, read call logs and check analytics exactly as you would in our cloud." }, // TODO confirm
    ],
    image: { src: "/images/hardware/rack.webp", alt: "Three stacked Opsode server nodes with lit status LEDs." },
    primaryCta: { label: "Talk to sales", href: "/enterprise/#contact" }, // TODO confirm URL: sales contact
    secondaryCta: { label: "Enterprise overview", href: "/enterprise/" },
  },

  faq: {
    title: ["Ask it like", "you'd ask us."],
    lead: "Pick a question. Our answer plays like a call, with the transcript.",
    pickLabel: "Questions",
    answering: "Answering",
    answered: "Answered",
    asked: "You asked",
    all: { label: "All questions", href: "/faq/" },
    items: [
      {
        id: "first-call",
        question: "How fast can I get my first call running?",
        // TODO confirm: "under ten minutes", and one minute for the phone number
        answer:
          "Usually under ten minutes once your keys are in. Paste your speech, model and voice keys, write a short prompt, and press Test call. Pointing a phone number at the agent takes one more minute.",
        accent: "Test call",
        link: { label: "Read the setup guide →", href: "/byok/#steps" },
      },
      {
        id: "providers",
        question: "Which providers can I plug in today?",
        // TODO confirm: the full list of supported providers
        answer:
          "Deepgram and AssemblyAI to hear, OpenAI and Anthropic to think, ElevenLabs and Cartesia to speak, and AWS S3 to store. For the phone line, any SIP trunk works, Twilio and Telnyx included.",
        accent: "any SIP trunk",
        link: { label: "See every provider →", href: "/providers/" },
      },
      {
        id: "cost",
        question: "What do I pay Opsode, and what do I pay providers?",
        answer:
          "Opsode is $0.04 a minute, or $0.02 on Enterprise. Speech, model, voice, storage and phone usage is billed by each provider, on your account and at your rates. We add no markup.",
        accent: "$0.04 a minute",
        link: { label: "Work out your fee →", href: "/pricing/" },
      },
      {
        id: "switch",
        question: "Can I switch providers without rebuilding?",
        answer:
          "Yes. Change any layer in the dashboard or through the API, and the agent keeps running. Set a fallback too, and a call moves to it mid-conversation if the first provider slows down or fails.",
        accent: "the agent keeps running",
        link: { label: "See how switching works →", href: "/byok/#switching" },
      },
      {
        id: "data",
        question: "Where do recordings and transcripts live?",
        // TODO confirm: what call metadata Opsode keeps, and for how long
        answer:
          "In your own storage bucket, such as AWS S3. You decide how long they are kept and who can read them. We keep only call metadata, such as duration, cost and reply time, for your logs.",
        accent: "your own storage bucket",
        link: { label: "Follow the data →", href: "/security/" },
      },
      {
        id: "on-prem",
        question: "Can it run fully on-premises?",
        // TODO confirm: self-hosted speech and model endpoints for calls that never leave the site
        answer:
          "Yes, on Enterprise. The whole stack runs on your own servers, with your keys in your own KMS and the same dashboard. Host the speech and model endpoints yourself and every layer stays on site.",
        accent: "on your own servers",
        link: { label: "See Enterprise →", href: "/enterprise/" },
      },
    ] satisfies CallFaqItem[],
  },

  finalCta: {
    // Two lines, set inside the ring.
    title: ["Hear it", "for yourself."],
    primaryCta: { label: "Talk to a live agent", href: "/demo/" },
  },
};
