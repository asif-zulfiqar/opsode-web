// /early-access copy. The form fields, select options, required fields, phone
// pattern and submit target match the request form in the current opsode.com
// hero (EarlyAccessForm), so the existing backend keeps receiving the same payload.

export type EarlyAccessField =
  | "firstName"
  | "lastName"
  | "workEmail"
  | "phoneNumber"
  | "companyProjectName"
  | "primaryUseCase"
  | "monthlyCallVolume"
  | "anythingElse";

export type EarlyAccessStep = {
  /** Two-digit step number, set in Doto. */
  number: string;
  title: string;
  body: string;
};

export const earlyAccess = {
  description:
    "Request early access to Opsode, the voice AI platform that runs on your own speech-to-text, LLM, text-to-speech and SIP accounts.",

  header: {
    badge: "Private beta · BYOK voice infrastructure",
    title: { lead: "Request", accent: "early access." },
    subline:
      "Opsode is in private beta. Tell us about your calls and we’ll bring your team on as capacity opens.",
  },

  next: {
    title: "What happens next",
    steps: [
      {
        number: "01",
        title: "We review your request",
        body: "Requests are processed in the order received, as infrastructure becomes available.",
      },
      {
        number: "02",
        title: "You get an invite",
        body: "We email your work address with access to the dashboard.", // TODO confirm: invite flow
      },
      {
        number: "03",
        title: "Plug in your keys and go live",
        body: "Connect your speech-to-text, model, voice and phone accounts, build an agent and take your first call.",
      },
    ] satisfies EarlyAccessStep[],
  },

  form: {
    title: "Request form",
    status: "Accepting requests",
    // Same target as the current opsode.com form: a same-origin POST with a
    // JSON body. This site is a static export with no API routes, so the
    // route must keep being served by the existing backend on this domain.
    // TODO confirm: hosting for /api/early-access after the new site ships.
    endpoint: "/api/early-access",
    /** Sent with every request, as on the current site's hero form. */
    isEnterprise: false,
    /** Hidden honeypot field, kept from the current form. */
    honeypot: "website",
    fields: {
      firstName: { label: "First name", autoComplete: "given-name" },
      lastName: { label: "Last name", autoComplete: "family-name" },
      workEmail: { label: "Work email", autoComplete: "email", placeholder: "name@company.com" },
      phoneNumber: { label: "Phone number", autoComplete: "tel" },
      companyProjectName: { label: "Company or project", autoComplete: "organization" },
      primaryUseCase: { label: "Primary use case", placeholder: "Select an option" },
      monthlyCallVolume: { label: "Monthly call volume", placeholder: "Select volume range" },
      anythingElse: { label: "Anything else?", placeholder: "What should your agents handle?" },
    } satisfies Record<EarlyAccessField, { label: string; autoComplete?: string; placeholder?: string }>,
    required: [
      "firstName",
      "lastName",
      "workEmail",
      "companyProjectName",
      "primaryUseCase",
      "monthlyCallVolume",
    ] satisfies EarlyAccessField[],
    optional: "optional",
    // Option values are sent as-is, exactly as on the current form.
    useCases: ["Customer Support", "Sales Outreach", "Scheduling", "Other"],
    volumes: ["< 1,000", "1,000 – 10,000", "10,000 – 100,000", "100,000+"],
    submit: "Request early access",
    sending: "Sending request",
    sent: {
      title: "Request received.",
      body: (email: string) => `Thanks. We’ll write to ${email} when your access is ready.`,
    },
    failed: "Your request wasn’t sent. Check your connection and try again.",
    errors: {
      firstName: "Enter your first name.",
      lastName: "Enter your last name.",
      workEmail: "Enter your work email, like name@company.com.",
      phoneNumber: "Use digits only, with an optional + at the start.",
      companyProjectName: "Enter your company or project name.",
      primaryUseCase: "Choose a use case.",
      monthlyCallVolume: "Choose your monthly call volume.",
    } satisfies Partial<Record<EarlyAccessField, string>>,
  },
};
