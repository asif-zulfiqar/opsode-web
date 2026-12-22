// /privacy and /terms copy.
// TODO confirm: both documents are drafts written from facts already on the
// site (BYOK billing, your own storage bucket, the key vault, subprocessors,
// plans and uptime). opsode.com has no privacy or terms page to carry over.
// Legal must review every section, the operating entity, the contact address
// and the effective dates before launch.

/** A paragraph, or a bulleted list. */
export type LegalBlock = string | { list: string[] };

export type LegalSection = {
  id: string;
  title: string;
  body: LegalBlock[];
};

export type LegalDocument = {
  description: string;
  title: string;
  updatedLabel: string;
  updated: string;
  intro: string;
  sections: LegalSection[];
};

const contactEmail = "legal@opsode.com"; // TODO confirm: contact address for privacy and legal requests
const entity = "LeapsDev"; // TODO confirm: legal name and registered address of the operating entity

export const privacy: LegalDocument = {
  description: "How Opsode collects, uses and protects personal data on its website and voice AI platform.",
  title: "Privacy policy",
  updatedLabel: "Last updated",
  updated: "December 2026", // TODO confirm: effective date
  intro: `This policy explains what personal data Opsode, a ${entity} product, collects when you visit this website or use the Opsode platform, why we collect it and the choices you have. Opsode runs voice agents on providers you connect with your own keys, so much of your call data never passes into our storage at all.`,
  sections: [
    {
      id: "what-we-collect",
      title: "What we collect",
      body: [
        "We collect only what we need to run the website and the platform:",
        {
          list: [
            "Account details: your name, work email, company and the team members you invite.",
            "Request details: what you send through the early-access or sales forms, such as your phone number, use case and call volume.",
            "Call metadata: duration, cost, latency and how each call ended, which power call logs and analytics.",
            "Provider keys: the credentials for the speech-to-text, language model, text-to-speech, storage and SIP accounts you connect.",
            "Usage data: pages visited and basic device information, used to keep the site working and secure.",
          ],
        },
      ],
    },
    {
      id: "call-content",
      title: "Call audio, recordings and transcripts",
      body: [
        "Call audio is processed by the providers you connect, under your own agreements with them. Recordings and transcripts are written to your own storage bucket, such as AWS S3, so you decide how long they are kept and who can read them.",
        "You are responsible for telling callers they are speaking with an automated agent, and for any recording consent the law requires where you and your callers are.",
      ],
    },
    {
      id: "how-we-use",
      title: "How we use data",
      body: [
        "We use personal data to provide and support the platform, bill for platform minutes, keep calls routed and failing over correctly, answer your requests, and keep the service secure. We do not sell personal data, and we do not use your call content to train models.", // TODO confirm: no-training statement
      ],
    },
    {
      id: "keys",
      title: "Provider keys",
      body: [
        "Keys you add are kept in the Opsode vault, encrypted at rest, and used only to place calls on your behalf. On Enterprise, keys stay in your own cloud KMS. You can replace or remove a key at any time.",
      ],
    },
    {
      id: "sharing",
      title: "Who we share data with",
      body: [
        "We share data only with subprocessors that help us run Opsode, such as hosting and network providers, under contracts that limit how they use it. The current list is on the security page. Providers you connect with your own keys are not our subprocessors: you contract with them directly.",
        "We may disclose data when the law requires it, and we will tell you first where we are allowed to.",
      ],
    },
    {
      id: "retention",
      title: "How long we keep it",
      body: [
        "We keep account data while your account is open. Call metadata is kept for logs and analytics, and deleted on request when you close your account. Recordings and transcripts follow the retention rules of your own bucket.", // TODO confirm: retention periods
      ],
    },
    {
      id: "security",
      title: "Security",
      body: [
        "Data in your storage bucket is encrypted at rest and in transit by default, and keys in the vault are encrypted at rest. Opsode staff reach customer systems only to support you. The security page describes these controls in full.",
      ],
    },
    {
      id: "your-rights",
      title: "Your rights",
      body: [
        "Depending on where you live, you can ask to see, correct, export or delete your personal data, or object to how we use it. Email us and we will reply within 30 days. You can also complain to your local data protection authority.", // TODO confirm: response window
      ],
    },
    {
      id: "transfers",
      title: "International transfers",
      body: [
        "Opsode cloud is hosted in the United States. Where we move personal data across borders, we use safeguards such as standard contractual clauses. On-premises and your-cloud deployments keep data on your own infrastructure.", // TODO confirm: hosting regions and transfer mechanism
      ],
    },
    {
      id: "changes",
      title: "Changes to this policy",
      body: [
        "If we change this policy in a way that matters, we will update the date above and tell account owners by email before the change takes effect.",
      ],
    },
    {
      id: "contact",
      title: "Contact",
      body: [`Questions or requests about your data: ${contactEmail}.`],
    },
  ],
};

export const terms: LegalDocument = {
  description: "The terms that apply when you use the Opsode website and voice AI platform.",
  title: "Terms of service",
  updatedLabel: "Last updated",
  updated: "December 2026", // TODO confirm: effective date
  intro: `These terms are an agreement between you and ${entity}, which runs Opsode. By creating an account or using the platform you accept them on behalf of yourself or the organisation you represent. Enterprise customers may have a separate written agreement, which takes priority where the two differ.`,
  sections: [
    {
      id: "the-service",
      title: "The service",
      body: [
        "Opsode lets you build voice agents and run them on speech-to-text, language model, text-to-speech, storage and SIP providers you connect with your own accounts. Opsode is in private beta: features may change as we build, and we will tell you before removing anything you rely on.",
      ],
    },
    {
      id: "accounts",
      title: "Your account",
      body: [
        "Keep your sign-in details and API keys safe, and tell us straight away if you think someone else has used them. You are responsible for what happens under your account, including calls your agents place and receive.",
      ],
    },
    {
      id: "providers",
      title: "Your providers",
      body: [
        "Calls run on the provider accounts you connect. Your agreements with those providers, including their prices, limits and terms, are between you and them. Opsode does not mark up provider usage and is not responsible for a provider’s outage, though the fallbacks you set can take over mid-call.",
      ],
    },
    {
      id: "fees",
      title: "Fees and billing",
      body: [
        "Opsode charges a platform fee per call minute: $0.04 on Standard and $0.02 on Enterprise, unless your order form says otherwise. Speech, model, voice and phone usage is billed by your own providers.",
        "Fees are invoiced monthly in arrears and due within 30 days. We will give you at least 30 days’ notice before changing the platform fee.", // TODO confirm: billing cycle, payment terms, notice period
      ],
    },
    {
      id: "acceptable-use",
      title: "Acceptable use",
      body: [
        "You agree not to use Opsode to:",
        {
          list: [
            "Place calls that break telemarketing, robocall, consent or recording laws where you or your callers are.",
            "Mislead callers about who they are speaking with, or impersonate a real person or organisation.",
            "Send spam, harass anyone, or carry out fraud.",
            "Interfere with the platform, probe it for weaknesses without permission, or get around its limits.",
          ],
        },
        "We may suspend an account that puts callers, other customers or the platform at risk. Where we can, we will tell you first and give you a chance to fix the problem.",
      ],
    },
    {
      id: "your-data",
      title: "Your data",
      body: [
        "You own your agents, prompts, recordings, transcripts and call data. You give us permission to process them only to run the service for you. The privacy policy explains how we handle personal data.",
      ],
    },
    {
      id: "availability",
      title: "Availability",
      body: [
        "We aim for 99.9% uptime and monitor the platform around the clock. Service credits, if any, are set out in your Enterprise agreement.", // TODO confirm: SLA and credit terms
      ],
    },
    {
      id: "liability",
      title: "Warranties and liability",
      body: [
        "The platform is provided as is during the private beta. To the extent the law allows, neither party is liable for indirect or consequential losses, and our total liability is limited to the fees you paid us in the 12 months before the claim.", // TODO confirm: liability cap
      ],
    },
    {
      id: "ending",
      title: "Ending the agreement",
      body: [
        "You can close your account at any time. We can end these terms with 30 days’ notice, or straight away if you seriously break them. When the agreement ends, we delete the data we hold for you on request, and your recordings stay in your own bucket.", // TODO confirm: notice period
      ],
    },
    {
      id: "law",
      title: "Governing law",
      body: [
        "These terms are governed by the laws of the place where the operating entity is registered, and disputes go to its courts.", // TODO confirm: governing law and venue
      ],
    },
    {
      id: "contact",
      title: "Contact",
      body: [`Questions about these terms: ${contactEmail}.`],
    },
  ],
};
