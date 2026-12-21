// Site-wide copy: navigation, footer and page titles.
// Copy comes from docs/design-refs/opsode-home-mockup.html.

export type NavLink = {
  label: string;
  href: string;
  external?: boolean;
};

export type FooterColumn = {
  title: string;
  links: NavLink[];
};

export const site = {
  name: "Opsode",
  wordmark: "opsode",
  description:
    "Run voice agents on your own speech-to-text, LLM, text-to-speech and SIP accounts. Sub-500 ms responses, cloud or on-premises, for a flat $0.04 a minute.",

  nav: {
    homeLabel: "Opsode home",
    links: [
      { label: "Platform", href: "/platform/" },
      { label: "BYOK", href: "/byok/" },
      { label: "Providers", href: "/providers/" },
      { label: "Pricing", href: "/pricing/" },
      { label: "Enterprise", href: "/enterprise/" },
      { label: "Docs", href: "#", external: true }, // TODO confirm URL: docs site
    ] satisfies NavLink[],
    signIn: { label: "Sign in", href: "#", external: true } satisfies NavLink, // TODO confirm URL: app sign-in
    cta: { label: "Request access", href: "/early-access/" } satisfies NavLink,
    menuOpenLabel: "Open menu",
    menuCloseLabel: "Close menu",
    menuTitle: "Menu",
  },

  footer: {
    blurb: "Voice AI infrastructure on your own providers. A LeapsDev product.",
    status: "All systems normal",
    columns: [
      {
        title: "Product",
        links: [
          { label: "Platform", href: "/platform/" },
          { label: "BYOK", href: "/byok/" },
          { label: "Providers", href: "/providers/" },
          { label: "Pricing", href: "/pricing/" },
        ],
      },
      {
        title: "Developers",
        links: [
          { label: "Docs", href: "#", external: true }, // TODO confirm URL: docs site
          { label: "API reference", href: "#", external: true }, // TODO confirm URL
          { label: "Changelog", href: "#", external: true }, // TODO confirm URL
          { label: "Status", href: "#", external: true }, // TODO confirm URL: status page
        ],
      },
      {
        title: "Company",
        links: [
          { label: "Enterprise", href: "/enterprise/" },
          { label: "Security", href: "/security/" },
          { label: "Contact", href: "#" }, // TODO confirm URL: contact page or mailto
          { label: "LeapsDev", href: "#", external: true }, // TODO confirm URL: LeapsDev site
        ],
      },
      {
        title: "Legal",
        links: [
          { label: "Privacy", href: "/privacy/" },
          { label: "Terms", href: "/terms/" },
        ],
      },
    ] satisfies FooterColumn[],
  },

  // <title> for each route. Page content is built in later prompts.
  pages: {
    home: "Opsode: voice AI on your own providers",
    pricing: "Pricing",
    platform: "Platform",
    byok: "Bring your own keys",
    providers: "Providers",
    enterprise: "Enterprise",
    security: "Security",
    demo: "Talk to a live agent",
    faq: "FAQ",
    earlyAccess: "Request early access",
    privacy: "Privacy",
    terms: "Terms",
  },
};
