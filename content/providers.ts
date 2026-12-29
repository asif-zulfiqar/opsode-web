// /providers copy and the provider directory. Every provider listed here is
// already named elsewhere on the site (homepage rail, patch bay, FAQ and the
// compare table's "Any SIP").
// TODO confirm: the full list of supported providers and models with product.

export type ProviderLayer = "stt" | "tts" | "llm" | "storage" | "sip";

export type ProviderModule = {
  id: string;
  name: string;
  layer: ProviderLayer;
  /** Model, product or note, shown beside the name. */
  detail: string;
};

export type ProviderLayerInfo = {
  id: ProviderLayer;
  name: string;
  /** What the layer does on a call. */
  body: string;
  /** Cartridge render, 1400 x 1400. */
  render: { src: string; alt: string };
};

// In the order a call passes through them, as in the homepage story.
export const providerLayers: ProviderLayerInfo[] = [
  {
    id: "sip",
    name: "Phone line",
    body: "Carries the call. Bring your SIP trunk and keep your numbers. The orange ALT cartridge is a fallback: most layers can hold one.",
    render: { src: "/images/hardware/cart-sip.webp", alt: "White SIP cartridge with an orange fallback cartridge behind it." },
  },
  {
    id: "stt",
    name: "Speech-to-text",
    body: "Turns what the caller says into text while they are still talking.",
    render: { src: "/images/hardware/cart-stt.webp", alt: "Dark STT cartridge with an orange fallback cartridge behind it." },
  },
  {
    id: "llm",
    name: "Language model",
    body: "Reads the transcript, uses your tools and decides what to say.",
    render: { src: "/images/hardware/cart-llm.webp", alt: "Orange LLM cartridge with a dark fallback cartridge behind it." },
  },
  {
    id: "tts",
    name: "Text-to-speech",
    body: "Speaks the reply down the line in the voice you picked.",
    render: { src: "/images/hardware/cart-tts.webp", alt: "White TTS cartridge with an orange fallback cartridge behind it." },
  },
  {
    id: "storage",
    name: "Storage",
    body: "Keeps recordings and transcripts in a bucket you own.",
    render: { src: "/images/hardware/cart-store.webp", alt: "Dark S3 storage cartridge." },
  },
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
    title: { lead: "Your stack,", accent: "plugged in." },
    subline:
      "Connect your own speech-to-text, LLM, text-to-speech, storage and SIP accounts. Each provider bills you directly, and every layer can have a fallback.",
    primaryCta: { label: "Request access", href: "/early-access/" },
    secondaryCta: { label: "How BYOK works", href: "/byok/" },
  },

  /** Names the layer keys in the hero, which jump to each layer. */
  layerNavLabel: "Jump to a layer",

  missing: {
    title: "Don't see yours?",
    // TODO confirm: how provider requests are handled.
    body: "Tell us which provider you run on when you request access. New providers are added based on what teams ask for.",
    cta: { label: "Request access", href: "/early-access/" },
  },
};
