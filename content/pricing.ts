// /pricing copy. Prices, plan features and the FAQ answers repeat facts already
// used on the homepage (content/home.ts), which come from the current
// opsode.com pricing section. Numbers marked "TODO confirm" are illustrative.

import type { FaqItem, HeroStat } from "./home";

export type PlanCell =
  /** Included: a check mark. */
  | true
  /** Not included: a dash. */
  | false
  /** Included, with a short qualifier. */
  | string;

export type PlanRow = {
  feature: string;
  standard: PlanCell;
  enterprise: PlanCell;
};

export type PlanGroup = {
  title: string;
  rows: PlanRow[];
};

export type CompareRow = {
  feature: string;
  opsode: string;
  /** In the order of compare.competitors. */
  others: [string, string, string];
};

export type ProviderCosts = {
  toggleLabel: string;
  label: string;
  /** Estimated provider usage in dollars per minute, all layers together. */
  perMinute: number;
  note: string;
};

export const pricing = {
  description:
    "Opsode charges a flat platform fee of $0.04 a minute, or $0.02 on Enterprise. Speech, model and phone usage is billed by your own providers.",

  hero: {
    badge: "Pricing · billed per minute",
    title: { lead: "One flat fee.", accent: "No markup." },
    subline:
      "A flat fee per minute for the platform. Speech, model and phone usage stays on your own provider accounts, billed at your rates.",
    primaryCta: { label: "Request access", href: "/early-access/" },
    secondaryCta: { label: "Talk to sales", href: "/enterprise/#contact" }, // TODO confirm URL: sales contact
    stats: [
      { value: "$0.04", unit: "/min", label: "Standard" },
      { value: "$0.02", unit: "/min", label: "Enterprise" },
      { value: "99.9", unit: "%", label: "uptime" },
    ] satisfies HeroStat[],
  },

  plans: {
    index: "01",
    label: "Plans",
    title: "Two plans, one platform.",
    lead: "Both plans run every layer on your own provider accounts. Enterprise adds your own infrastructure and a lower fee.",
  },

  // Extra calculator content for the larger calculator on /pricing.
  providerCosts: {
    toggleLabel: "With your provider costs",
    label: "Billed by your providers",
    perMinute: 0.06, // TODO confirm: typical STT + LLM + TTS + SIP cost per minute
    note: "Estimate at $0.06 a minute for speech-to-text, the model, the voice and the phone line. Paid to your providers, not to Opsode.",
  } satisfies ProviderCosts,

  features: {
    index: "02",
    label: "Plan features",
    title: "What each plan includes.",
    featureHeader: "Feature",
    scrollLabel: "Features of the Standard and Enterprise plans",
    plans: [
      { id: "standard", name: "Standard BYOC", price: "$0.04", unit: "/ min" },
      { id: "enterprise", name: "Enterprise", price: "$0.02", unit: "/ min" },
    ],
    included: "Included",
    notIncluded: "Not included",
    groups: [
      {
        title: "Pricing",
        rows: [
          { feature: "Platform fee", standard: "$0.04 / min", enterprise: "$0.02 / min" },
          { feature: "Markup on provider usage", standard: "None", enterprise: "None" },
          { feature: "Concurrent calls", standard: "Unlimited", enterprise: "Unlimited" },
        ],
      },
      {
        title: "Bring your own keys",
        rows: [
          { feature: "Speech-to-text, LLM and text-to-speech", standard: true, enterprise: true },
          { feature: "SIP trunks and storage bucket", standard: true, enterprise: true },
          { feature: "Fallback provider on every layer", standard: true, enterprise: true },
          { feature: "Key vault", standard: "Encrypted at rest", enterprise: "Your own cloud KMS" },
        ],
      },
      {
        title: "Platform",
        rows: [
          { feature: "No-code agent builder", standard: true, enterprise: true },
          { feature: "REST API", standard: true, enterprise: true },
          { feature: "Call logs, transcripts and analytics", standard: true, enterprise: true },
          { feature: "Uptime", standard: "99.9%", enterprise: "99.9%" },
        ],
      },
      {
        title: "Deployment and compliance",
        rows: [
          { feature: "Opsode cloud", standard: true, enterprise: true },
          { feature: "Dedicated infrastructure", standard: false, enterprise: true },
          { feature: "On-premises deployment", standard: false, enterprise: true },
          { feature: "SOC 2, HIPAA and GDPR compliance", standard: false, enterprise: true },
        ],
      },
      {
        title: "Support",
        rows: [
          { feature: "Standard support access", standard: true, enterprise: true },
          { feature: "An engineer who knows your setup", standard: false, enterprise: true },
          { feature: "Custom development services", standard: false, enterprise: true },
        ],
      },
    ] satisfies PlanGroup[],
  },

  compare: {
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

  faq: {
    index: "03",
    label: "Pricing FAQ",
    title: "Questions finance asks first.",
    cta: { label: "Talk to sales", href: "/enterprise/#contact" }, // TODO confirm URL: sales contact
    items: [
      {
        id: "covers",
        question: "What does the per-minute fee cover?",
        answer:
          "The platform: the agent builder, the REST API, call routing and failover, call logs, transcripts and analytics. Speech, model, voice and phone usage runs on your own accounts and is billed by those providers.",
      },
      {
        id: "markup",
        question: "Do you mark up provider usage?",
        answer:
          "No. Speech, model and phone minutes are billed by each provider at your own rates. Opsode charges a flat platform fee of $0.04 a minute, or $0.02 on Enterprise.",
      },
      {
        id: "enterprise",
        question: "What changes on Enterprise?",
        answer:
          "The fee drops to $0.02 a minute, and you can run on dedicated infrastructure or fully on-premises, with SOC 2, HIPAA and GDPR controls, custom development and an engineer who knows your setup.",
      },
      {
        id: "start",
        question: "How do I get started?",
        answer:
          "Request access. We onboard private-beta teams in stages, and once you are in, you connect your provider keys and build your first agent in the dashboard or by API.",
      },
    ] satisfies FaqItem[],
  },
};
