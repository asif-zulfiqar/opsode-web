// /byok copy. Facts repeat what the homepage and /pricing already say
// (content/home.ts, content/pricing.ts). The patch bay itself reads
// home.patchBay. Numbers marked "TODO confirm" are illustrative.

import type { FaqItem, PatchLayer, SetupStep } from "./home";

export type BillingLine = {
  layer: PatchLayer["tag"];
  name: string;
  /** Example provider for this layer: the same stack as the patch bay. */
  provider: string;
  /** How that provider bills: unit after "per". */
  unit: string;
};

export const byok = {
  description:
    "Plug your own speech-to-text, LLM, text-to-speech, storage and SIP accounts into every layer of the call. Providers bill you directly; Opsode charges a flat $0.04 a minute.",

  hero: {
    badge: "Bring your own keys · 5 layers",
    title: { lead: "Your keys.", accent: "Your rates." },
    subline:
      "Plug your own speech-to-text, LLM, text-to-speech, storage and SIP accounts into each layer of the call. Every provider bills you directly, and Opsode charges a flat $0.04 a minute.",
    primaryCta: { label: "Request early access", href: "/early-access/" },
    secondaryCta: { label: "See providers", href: "/providers/" },
  },

  steps: {
    index: "01",
    label: "The four steps",
    title: "From keys to calls.",
    lead: "Bring the accounts you already have. Connecting every layer takes one sitting in the dashboard.",
    steps: [
      {
        number: "01",
        title: "Open your accounts",
        body: "Use the provider accounts you already pay for.",
      },
      {
        number: "02",
        title: "Add keys to the vault",
        body: "Encrypted at rest, or in your own cloud KMS on Enterprise.",
      },
      {
        number: "03",
        title: "Plug in each layer",
        body: "Choose a provider and model for every layer.",
      },
      {
        number: "04",
        title: "Set a fallback",
        body: "If one provider fails, a second takes over mid-call.",
      },
    ] satisfies SetupStep[],
  },

  billing: {
    index: "02",
    label: "What you pay, to whom",
    title: "Two bills, kept apart.",
    lead: "Usage goes to the providers you chose, at your rates. Opsode adds one flat fee per minute, with no markup on top.",
    dividerLabel: "No markup",
    providers: {
      eyebrow: "Billed by your providers",
      title: "Your providers",
      body: "Usage on your own accounts, at your own rates.",
      lines: [
        { layer: "STT", name: "Speech-to-text", provider: "Deepgram", unit: "audio minute" },
        { layer: "LLM", name: "Language model", provider: "OpenAI", unit: "token" },
        { layer: "TTS", name: "Text-to-speech", provider: "ElevenLabs", unit: "character" },
        { layer: "STORE", name: "Storage", provider: "AWS S3", unit: "GB stored" },
        { layer: "SIP", name: "Telephony", provider: "Twilio", unit: "phone minute" },
      ] satisfies BillingLine[],
      per: "per",
      note: "Example stack. Each provider bills on its own terms.",
    },
    opsode: {
      eyebrow: "Billed by Opsode",
      title: "Opsode",
      price: "$0.04",
      unit: "/ min",
      body: "Flat platform fee. $0.02 a minute on Enterprise.",
      covers: [
        "Agent builder and REST API",
        "Call routing and failover",
        "Call logs, transcripts and analytics",
        "Unlimited concurrent calls",
      ],
    },
  },

  switching: {
    index: "03",
    label: "Switching providers",
    // Two lines on desktop.
    title: ["Swap a provider.", "Keep the call."],
    lead: "Change the provider on any layer from the dashboard or the API, and the agent keeps running.",
    points: [
      {
        title: "Swap in one click",
        body: "Pick a new provider or model for a layer. No agent rebuild, no redeploy.",
      },
      {
        title: "Health checks",
        body: "Every provider is checked every few seconds.",
      },
      {
        title: "Fallback mid-call",
        body: "If a provider slows down or fails, the call moves to your fallback mid-conversation.",
      },
    ],
    diagramLabel: "The language model layer, plugged into OpenAI with Anthropic as its fallback",
    layer: { tag: "LLM", name: "Language model" },
    primary: { name: "OpenAI", detail: "GPT-4o mini", tag: "PRIMARY" },
    fallback: { name: "Anthropic", detail: "Claude", tag: "FALLBACK" },
    caption: "DASHED = FALLBACK · SWITCHES MID-CALL",
  },

  faq: {
    index: "04",
    label: "BYOK FAQ",
    title: "Questions about your keys.",
    cta: { label: "See all providers", href: "/providers/" },
    // Answers repeat facts from the homepage FAQ and patch bay.
    items: [
      {
        id: "byok",
        question: "What does bring your own keys mean?",
        answer:
          "You connect your own accounts for speech-to-text, the language model, text-to-speech, storage and SIP. Calls run on those accounts and each provider bills you directly. Opsode charges only the platform fee.",
      },
      {
        id: "markup",
        question: "Do you mark up provider usage?",
        answer:
          "No. Speech, model and phone minutes are billed by each provider at your own rates. Opsode charges a flat platform fee of $0.04 a minute, or $0.02 on Enterprise.",
      },
      {
        id: "keys",
        question: "Where are my keys stored?",
        answer:
          "In the Opsode vault, encrypted at rest. On Enterprise, keys stay in your own cloud KMS.",
      },
      {
        id: "outage",
        question: "What happens if a provider goes down?",
        answer:
          "Each layer can have a fallback provider. If the primary slows down or fails, the call moves to the fallback mid-conversation and the agent keeps running.",
      },
    ] satisfies FaqItem[],
  },
};
