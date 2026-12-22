// /providers copy and the provider directory. Every provider listed here is
// already named elsewhere on the site (homepage rail, patch bay, FAQ and the
// compare table's "Any SIP").
// TODO confirm: the full list of supported providers and models with product.

import type { HeroStat } from "./home";

export type ProviderLayer = "stt" | "tts" | "llm" | "storage" | "sip";

export type ProviderModule = {
  id: string;
  name: string;
  layer: ProviderLayer;
  /** Model, product or note, shown in mono under the name. */
  detail: string;
};

export const providerLayers: { id: ProviderLayer; label: string; name: string }[] = [
  { id: "stt", label: "STT", name: "Speech-to-text" },
  { id: "tts", label: "TTS", name: "Text-to-speech" },
  { id: "llm", label: "LLM", name: "Language model" },
  { id: "storage", label: "Storage", name: "Storage" },
  { id: "sip", label: "SIP", name: "Telephony" },
];

export const providerModules: ProviderModule[] = [
  { id: "deepgram", name: "Deepgram", layer: "stt", detail: "Nova-3" },
  { id: "assemblyai", name: "AssemblyAI", layer: "stt", detail: "Universal" },
  { id: "elevenlabs", name: "ElevenLabs", layer: "tts", detail: "Flash v2.5" },
  { id: "cartesia", name: "Cartesia", layer: "tts", detail: "Sonic" },
  { id: "openai", name: "OpenAI", layer: "llm", detail: "GPT-4o mini" },
  { id: "anthropic", name: "Anthropic", layer: "llm", detail: "Claude" },
  { id: "s3", name: "AWS S3", layer: "storage", detail: "Recordings in your bucket" },
  { id: "twilio", name: "Twilio", layer: "sip", detail: "SIP trunk" },
  { id: "telnyx", name: "Telnyx", layer: "sip", detail: "SIP trunk" },
  { id: "any-sip", name: "Any SIP trunk", layer: "sip", detail: "Your own carrier" },
];

export const providers = {
  description:
    "The speech-to-text, LLM, text-to-speech, storage and SIP providers you can plug into Opsode with your own keys.",

  hero: {
    badge: "Providers · bring your own keys",
    title: { lead: "Your stack,", accent: "plugged in." },
    subline:
      "Connect your own speech-to-text, LLM, text-to-speech, storage and SIP accounts. Each provider bills you directly, and every layer can have a fallback.",
    primaryCta: { label: "Request access", href: "/early-access/" },
    secondaryCta: { label: "How BYOK works", href: "/byok/" },
    stats: [
      { value: "5", unit: "layers", label: "all bring-your-own" },
      { value: String(providerModules.length), label: "providers" },
      { value: "$0.04", label: "per minute, flat" },
    ] satisfies HeroStat[],
  },

  directory: {
    index: "01",
    label: "Provider modules",
    title: "Pick a layer.",
    lead: "Each module connects with your own API key. Filter by the layer of the call it plugs into.",
    filterLabel: "Filter providers by layer",
    allLabel: "All",
    connect: "Connected in minutes",
    /** Read out after a filter changes: "Showing 2 providers". */
    showing: (count: number) => `Showing ${count} ${count === 1 ? "provider" : "providers"}`,
  },

  missing: {
    title: "Don't see yours?",
    // TODO confirm: how provider requests are handled.
    body: "Tell us which provider you run on when you request access. New providers are added based on what teams ask for.",
    cta: { label: "Request access", href: "/early-access/" },
  },
};
