// /enterprise copy. Plan facts ($0.02 a minute, dedicated infrastructure,
// on-premises deployment, custom development, SOC 2 / HIPAA / GDPR, 99.9%
// uptime, an engineer who knows your setup) come from the current opsode.com
// pricing section, via content/home.ts and content/pricing.ts.
// Lines marked "TODO confirm" are drafted and need product or sales sign-off.

import { home } from "./home";
import type { HeroStat } from "./home";

/** A node in a deployment boundary diagram. */
export type DeploymentNode = "opsode" | "storage" | "providers";

export type DeploymentOption = {
  id: string;
  /** Mono tag above the title. */
  tag: string;
  title: string;
  body: string;
  /** Label on the dashed boundary in the diagram: whose infrastructure it is. */
  boundary: string;
  /** Nodes drawn inside the boundary. The rest sit outside it, on your accounts. */
  inside: DeploymentNode[];
  points: string[];
};

export type ContractTerm = {
  term: string;
  /** Numerals set in Doto, e.g. a price. Leave out for a plain-text value. */
  figure?: string;
  /** Unit after the figure, or the whole value when there is no figure. */
  value: string;
  note?: string;
};

export type SupportTrack = {
  id: string;
  title: string;
  body: string;
  points: string[];
};

export type VolumeOption = { value: string; label: string };

export const enterprise = {
  description:
    "Opsode Enterprise: dedicated cloud, your own cloud or fully on-premises, with SOC 2, HIPAA and GDPR controls, custom development and a $0.02 per-minute fee.",

  hero: {
    badge: "Enterprise · dedicated or on-premises",
    title: { lead: "Your servers.", accent: "Your rules." },
    subline:
      "Run Opsode on dedicated infrastructure or fully on-premises, with SOC 2, HIPAA and GDPR controls, custom development and an engineer who knows your setup.",
    primaryCta: { label: "Talk to sales", href: "#contact" },
    secondaryCta: { label: "Read about security", href: "/security/" },
    stats: [
      { value: "$0.02", label: "per minute" },
      { value: "99.9", unit: "%", label: "uptime" },
      { value: "3", label: "ways to run" },
    ] satisfies HeroStat[],
  },

  deployment: {
    index: "01",
    label: "Deployment",
    title: "Pick where it runs.",
    lead: "The same platform in three places. The dashed line is the boundary of the infrastructure Opsode runs on. Everything outside it stays on your own accounts.",
    nodes: {
      opsode: { name: "Opsode", detail: "agents, routing, API" },
      storage: { name: "Your storage", detail: "recordings, transcripts" },
      providers: { name: "Your providers", detail: "STT · LLM · TTS · SIP" },
    } satisfies Record<DeploymentNode, { name: string; detail: string }>,
    diagramLabel: (title: string, boundary: string, inside: string, outside: string) =>
      `${title}: ${inside} inside ${boundary}.${outside ? ` ${outside} on your own accounts.` : ""}`,
    options: [
      {
        id: "dedicated",
        tag: "Managed by Opsode",
        title: "Dedicated cloud",
        body: "Infrastructure reserved for your organisation, run and monitored by our team.",
        boundary: "Single-tenant Opsode cloud", // TODO confirm: single-tenant wording
        inside: ["opsode"],
        points: [
          "No shared compute with other customers", // TODO confirm
          "Upgrades and on-call handled by Opsode",
          "Region chosen with you", // TODO confirm
        ],
      },
      {
        id: "your-cloud",
        tag: "Your cloud account",
        title: "Your cloud",
        body: "Opsode deployed into your own cloud account, next to the storage bucket it writes to.",
        boundary: "Your cloud account", // TODO confirm: supported clouds (AWS, GCP, Azure)
        inside: ["opsode", "storage"],
        points: [
          "Runs inside your own network", // TODO confirm
          "Keys stay in your own cloud KMS",
          "Your cloud bill, your security tooling", // TODO confirm
        ],
      },
      {
        id: "on-prem",
        tag: "Your hardware",
        title: "On-premises",
        body: "The whole stack on your own servers, for teams that cannot send calls off site.",
        boundary: "Your data centre",
        inside: ["opsode", "storage", "providers"],
        points: [
          "Everything on your own servers",
          "Self-hosted or private model endpoints", // TODO confirm
          "Upgrades planned with our engineers", // TODO confirm
        ],
      },
    ] satisfies DeploymentOption[],
  },

  // Reuses the homepage reliability section and gauges with this page's index.
  reliability: { ...home.reliability, index: "02" },

  support: {
    index: "03",
    label: "Development and support",
    title: "Built with your team.",
    lead: "Enterprise comes with engineers, not a ticket queue. We build what your call flows need and stay on the setup after launch.",
    tracks: [
      {
        id: "development",
        title: "Custom development",
        body: "Work we scope and build for you on top of the platform.",
        points: [
          "Integrations with your CRM, scheduling or billing systems", // TODO confirm
          "Custom tools your agents call mid-conversation", // TODO confirm
          "Providers or models not yet in the directory", // TODO confirm
        ],
      },
      {
        id: "support",
        title: "Support",
        body: "An engineer who knows your setup, from the first call to the millionth.",
        points: [
          "A named engineer for your deployment", // TODO confirm: named vs pooled
          "Shared channel with your team", // TODO confirm
          "Incidents and alerts reach your team first",
        ],
      },
    ] satisfies SupportTrack[],
  },

  terms: {
    index: "04",
    label: "Contract terms",
    title: "The terms, in plain sight.",
    lead: "What an Enterprise agreement includes. Anything else is agreed with you, in writing.",
    termHeader: "Term",
    valueHeader: "What you get",
    items: [
      { term: "Platform fee", figure: "$0.02", value: "per minute" },
      { term: "Provider usage", value: "Billed by your providers, no markup" },
      { term: "Concurrent calls", value: "Unlimited" },
      { term: "Uptime", figure: "99.9", value: "%" },
      { term: "Deployment", value: "Dedicated cloud, your cloud or on-premises" },
      { term: "Compliance", value: "SOC 2, HIPAA and GDPR controls" },
      { term: "Contract length", value: "Annual", note: "Multi-year on request" }, // TODO confirm
      { term: "Billing", value: "Monthly invoice" }, // TODO confirm
      { term: "Agreements", value: "DPA and BAA available" }, // TODO confirm
    ] satisfies ContractTerm[],
  },

  contact: {
    index: "05",
    label: "Talk to sales",
    title: "Tell us about your calls.",
    lead: "Send a few details and a solutions engineer will reply to set up a call.", // TODO confirm: who replies and how fast
    expect: [
      "A call about your stack and volume",
      "A deployment plan and a quote",
      "A pilot on your own providers",
    ], // TODO confirm: sales process
    form: {
      // TODO confirm: form endpoint (CRM or form service). Until it is set the
      // form reports that the message was not sent.
      endpoint: "",
      fields: {
        name: { label: "Name", autoComplete: "name" },
        email: { label: "Work email", autoComplete: "email" },
        company: { label: "Company", autoComplete: "organization" },
        volume: { label: "Call volume", placeholder: "Minutes per month" },
        message: { label: "Message", placeholder: "What should your agents handle?" },
      },
      optional: "optional",
      volumes: [
        { value: "under-10k", label: "Under 10,000 minutes a month" },
        { value: "10k-50k", label: "10,000 to 50,000 minutes a month" },
        { value: "50k-200k", label: "50,000 to 200,000 minutes a month" },
        { value: "over-200k", label: "Over 200,000 minutes a month" },
      ] satisfies VolumeOption[],
      submit: "Send to sales",
      sending: "Sending",
      sent: {
        title: "Sent to sales.",
        body: (email: string) => `We'll reply to ${email} to set up a call.`,
      },
      failed: "Your message wasn't sent. Check your connection and try again.",
      errors: {
        name: "Enter your name.",
        email: "Enter your work email, like name@company.com.",
        company: "Enter your company name.",
        volume: "Choose your call volume.",
      },
    },
  },
};
