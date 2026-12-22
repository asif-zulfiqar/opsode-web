// /faq copy. Answers repeat facts already on the site: the homepage FAQ,
// patch bay and reliability section (content/home.ts), the BYOK and pricing
// FAQs (content/byok.ts, content/pricing.ts) and the security page
// (content/security.ts). Lines marked "TODO confirm" are drafted and need
// product sign-off.

import type { FaqItem } from "./home";

export type FaqGroup = {
  id: string;
  /** Short label in the group nav. */
  label: string;
  title: string;
  items: FaqItem[];
};

export const faq = {
  description:
    "Answers about bringing your own provider keys, Opsode pricing, call data, telephony and uptime.",

  header: {
    title: { lead: "Questions teams ask", accent: "before the first call." },
    subline: "Keys, pricing, data, phone lines and uptime, answered in plain terms.",
  },

  navLabel: "Question groups",

  groups: [
    {
      id: "byok",
      label: "BYOK",
      title: "Bring your own keys",
      items: [
        {
          id: "byok-meaning",
          question: "What does bring your own keys mean?",
          answer:
            "You connect your own accounts for speech-to-text, the language model, text-to-speech, storage and SIP. Calls run on those accounts and each provider bills you directly. Opsode charges only the platform fee.",
        },
        {
          id: "byok-providers",
          question: "Which providers can I connect?",
          answer:
            "Speech-to-text from Deepgram or AssemblyAI, language models from OpenAI or Anthropic, voices from ElevenLabs or Cartesia, storage in AWS S3, and any SIP trunk, including Twilio and Telnyx. Each layer can also have a fallback.",
        },
        {
          id: "byok-keys",
          question: "Where are my keys stored?",
          answer: "In the Opsode vault, encrypted at rest. On Enterprise, keys stay in your own cloud KMS.",
        },
        {
          id: "byok-switch",
          question: "How do I switch providers later?",
          answer:
            "Change the provider for a layer in the dashboard or through the API. The agent keeps running, and a fallback can take over mid-call if a provider slows down or fails.",
        },
      ],
    },
    {
      id: "pricing",
      label: "Pricing",
      title: "Pricing",
      items: [
        {
          id: "pricing-fee",
          question: "What does the per-minute fee cover?",
          answer:
            "The platform: the agent builder, the REST API, call routing and failover, call logs, transcripts and analytics. Speech, model, voice and phone usage runs on your own accounts and is billed by those providers.",
        },
        {
          id: "pricing-markup",
          question: "Do you mark up provider usage?",
          answer:
            "No. Speech, model and phone minutes are billed by each provider at your own rates. Opsode charges a flat platform fee of $0.04 a minute, or $0.02 on Enterprise.",
        },
        {
          id: "pricing-concurrency",
          question: "Is there a limit on concurrent calls?",
          answer: "No. Concurrent calls are unlimited on both Standard and Enterprise.",
        },
        {
          id: "pricing-enterprise",
          question: "What changes on Enterprise?",
          answer:
            "The fee drops to $0.02 a minute, and you can run on dedicated infrastructure or fully on-premises, with SOC 2, HIPAA and GDPR controls, custom development and an engineer who knows your setup.",
        },
      ],
    },
    {
      id: "data",
      label: "Data",
      title: "Data",
      items: [
        {
          id: "data-where",
          question: "Where is call data stored?",
          answer:
            "Recordings and transcripts go to your own storage bucket, such as AWS S3, so you set how long they are kept and who can read them.",
        },
        {
          id: "data-encryption",
          question: "Is call data encrypted?",
          answer:
            "Yes. Data in your storage bucket is encrypted at rest and in transit by default, and provider keys in the Opsode vault are encrypted at rest.",
        },
        {
          id: "data-metadata",
          question: "What does Opsode itself keep?",
          answer:
            "Call metadata, such as duration, cost and latency, to show call logs and analytics. Recordings and transcripts stay in your bucket.", // TODO confirm: metadata retention period
        },
        {
          id: "data-on-prem",
          question: "Can calls stay on our own servers?",
          answer:
            "Yes, on Enterprise. Run the whole stack on your own servers or in your own cloud account, with SOC 2, HIPAA and GDPR controls.",
        },
      ],
    },
    {
      id: "telephony",
      label: "Telephony",
      title: "Telephony",
      items: [
        {
          id: "telephony-carriers",
          question: "Which phone carriers work with Opsode?",
          answer:
            "Any SIP trunk, including Twilio and Telnyx. You connect your own trunk, and your carrier bills you for phone minutes at your rates.",
        },
        {
          id: "telephony-numbers",
          question: "Can I keep my existing phone numbers?",
          answer:
            "Yes. Numbers stay with your carrier. Point a number on your SIP trunk at an Opsode agent to route its calls.", // TODO confirm
        },
        {
          id: "telephony-outbound",
          question: "Can agents make outbound calls?",
          answer: "Yes. Point a number at an agent to answer inbound calls, or start outbound calls from the dashboard or the API.",
        },
        {
          id: "telephony-test",
          question: "Can I test an agent before connecting a number?",
          answer: "Yes. The agent builder has a test call, so you can talk to an agent before any caller does.",
        },
      ],
    },
    {
      id: "uptime",
      label: "Uptime",
      title: "Uptime",
      items: [
        {
          id: "uptime-target",
          question: "What uptime does Opsode run at?",
          answer: "99.9% uptime, on Standard and Enterprise.",
        },
        {
          id: "uptime-provider-down",
          question: "What happens if a provider goes down?",
          answer:
            "Each layer can have a fallback provider. If the primary slows down or fails, the call moves to the fallback mid-conversation and the agent keeps running.",
        },
        {
          id: "uptime-checks",
          question: "How do you know a provider is slow?",
          answer:
            "Every provider is health-checked every 4 seconds, and a layer that stalls for 1.2 seconds switches to its fallback mid-call.", // TODO confirm: 4s interval, 1.2s trigger
        },
        {
          id: "uptime-incidents",
          question: "Who hears about incidents?",
          answer: "Monitoring runs 24/7, and incidents and alerts reach your team first.",
        },
      ],
    },
  ] satisfies FaqGroup[],
};
