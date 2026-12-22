// /security copy. Stated facts come from the current opsode.com site and the
// rest of this site:
// - storage "encrypted at rest and in transit by default" (opsode.com, Storage Bucket)
// - "Your data, your keys, your control" (opsode.com, Secure by Design)
// - provider keys encrypted at rest; Enterprise keeps them in its own cloud KMS
// - recordings and transcripts go to your own storage bucket
// - SOC 2 / HIPAA / GDPR compliance on the Enterprise plan
// Everything marked "TODO confirm" is drafted and must be checked with
// engineering or legal before launch.

export type SecurityParagraph = string;

export type SecurityFact = {
  term: string;
  detail: string;
};

export type SecuritySection = {
  id: string;
  title: string;
  /** Short entry in the table of contents. */
  toc: string;
  body: SecurityParagraph[];
  facts?: SecurityFact[];
};

export type FlowNode = {
  id: string;
  name: string;
  detail: string;
  /** On the customer's own accounts: drawn inside the "your accounts" bracket. */
  yours?: boolean;
};

export type ComplianceItem = {
  name: string;
  scope: string;
  status: string;
};

export type Subprocessor = {
  name: string;
  purpose: string;
  location: string;
};

export const security = {
  description:
    "How Opsode handles call audio, provider keys and recordings: your providers, your storage bucket and your keys, encrypted at rest and in transit.",

  header: {
    badge: "Security · your data, your keys",
    title: { lead: "Your data, your keys,", accent: "your control." },
    subline:
      "Calls run on your own provider accounts and recordings land in your own storage. This page explains what Opsode touches, what it keeps and how it is protected.",
    updated: "Last updated", // TODO confirm: date of last review
    updatedDate: "December 2026", // TODO confirm
  },

  tocLabel: "On this page",

  flow: {
    id: "data-flow",
    toc: "Data flow",
    title: "Where a call goes.",
    body: [
      "Opsode sits in the middle of the call. It routes audio to the speech-to-text, language model and text-to-speech accounts you connected, then writes the recording and transcript to your own storage bucket.",
      "Your providers and your bucket are your accounts, under your contracts. Opsode reaches them with the keys you store in the vault.",
    ],
    diagramTitle: "Call data flow",
    diagramDescription:
      "A caller connects to Opsode. Opsode sends audio and text to your speech-to-text, language model and text-to-speech providers using your keys, and writes recordings and transcripts to your own storage bucket. Your providers and your storage are on your own accounts.",
    yoursLabel: "Your accounts",
    nodes: [
      { id: "caller", name: "Caller", detail: "phone or browser" },
      { id: "opsode", name: "Opsode", detail: "agent and routing" },
      { id: "providers", name: "Your providers", detail: "STT · LLM · TTS", yours: true },
      { id: "storage", name: "Your storage", detail: "your own bucket", yours: true },
    ] satisfies FlowNode[],
    edges: ["Call audio", "Your API keys", "Recordings"],
    inTransit: "Encrypted in transit on every hop", // TODO confirm: every hop, not only storage
  },

  sections: [
    {
      id: "encryption",
      toc: "Encryption",
      title: "Encryption",
      body: [
        "Data in your storage bucket is encrypted at rest and in transit by default. Provider keys in the Opsode vault are encrypted at rest.",
      ],
      facts: [
        { term: "In transit", detail: "TLS 1.2 or later on every connection" }, // TODO confirm
        { term: "At rest", detail: "AES-256 for keys and stored data" }, // TODO confirm
        { term: "Call audio", detail: "Streamed for the call, not kept by Opsode" }, // TODO confirm
      ],
    },
    {
      id: "key-vault",
      toc: "Key vault",
      title: "Key vault",
      body: [
        "Your speech-to-text, language model, text-to-speech, storage and SIP keys live in the vault, encrypted at rest. On Enterprise, the vault uses your own cloud KMS, so the keys never leave infrastructure you control.",
        "A key is used only to call the provider it belongs to.", // TODO confirm
      ],
      facts: [
        { term: "Standard", detail: "Encrypted at rest in the Opsode vault" },
        { term: "Enterprise", detail: "Held in your own cloud KMS" },
        { term: "After saving", detail: "Keys are never shown again in full" }, // TODO confirm
        { term: "Rotation", detail: "Replace a key at any time; calls pick it up" }, // TODO confirm
      ],
    },
    {
      id: "retention",
      toc: "Data retention",
      title: "Data retention",
      body: [
        "Recordings and transcripts go to your own storage bucket, such as AWS S3, so you set how long they are kept and who can read them.",
        "Opsode keeps call metadata, such as duration, cost and latency, to show call logs and analytics.", // TODO confirm
      ],
      facts: [
        { term: "Recordings", detail: "In your bucket, under your retention rules" },
        { term: "Transcripts", detail: "In your bucket, under your retention rules" },
        { term: "Call metadata", detail: "Kept by Opsode for logs and analytics" }, // TODO confirm: retention period
        { term: "Deletion", detail: "On request when you close your account" }, // TODO confirm
      ],
    },
    {
      id: "access",
      toc: "Access control",
      title: "Access control",
      body: [
        "Your team signs in to the dashboard and the API uses keys you create. Opsode staff reach customer systems only to support you.", // TODO confirm
      ],
      facts: [
        { term: "Dashboard", detail: "Team members with roles" }, // TODO confirm
        { term: "Single sign-on", detail: "SAML SSO on Enterprise" }, // TODO confirm
        { term: "API", detail: "Keys you create and revoke" }, // TODO confirm
        { term: "Staff access", detail: "Least privilege, logged" }, // TODO confirm
      ],
    },
  ] satisfies SecuritySection[],

  compliance: {
    id: "compliance",
    toc: "Compliance",
    title: "Compliance status",
    body: [
      "The Enterprise plan includes SOC 2, HIPAA and GDPR compliance. Ask sales for the documents your review needs.",
    ],
    headers: { name: "Framework", scope: "Plan", status: "Status" },
    items: [
      { name: "SOC 2", scope: "Enterprise", status: "Compliant" }, // TODO confirm: Type I or II, auditor, report date
      { name: "HIPAA", scope: "Enterprise", status: "Compliant" }, // TODO confirm: BAA terms
      { name: "GDPR", scope: "Enterprise", status: "Compliant" }, // TODO confirm: DPA, EU data residency
    ] satisfies ComplianceItem[],
    cta: { label: "Talk to sales", href: "/enterprise/#contact" },
  },

  subprocessors: {
    id: "subprocessors",
    toc: "Subprocessors",
    title: "Subprocessors",
    body: [
      "These companies process data on Opsode's behalf. The providers you connect with your own keys are not on this list: you contract with them directly.",
    ],
    caption: "Opsode subprocessors",
    headers: { name: "Company", purpose: "Purpose", location: "Location" },
    // TODO confirm: the full subprocessor list, purposes and locations.
    items: [
      { name: "Amazon Web Services", purpose: "Hosting for Opsode cloud", location: "United States" }, // TODO confirm
      { name: "Cloudflare", purpose: "Network edge and DDoS protection", location: "Global" }, // TODO confirm
    ] satisfies Subprocessor[],
    note: "On-premises and your-cloud deployments run on your own infrastructure.",
  },
};
