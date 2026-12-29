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
  description:
    "Run voice agents on your own speech-to-text, LLM, text-to-speech and SIP accounts. Replies in under 500 ms, cloud or on-premises, for a flat $0.04 a minute.",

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
    cta: { label: "Get API access", href: "/early-access/" } satisfies NavLink,
    menuOpenLabel: "Open menu",
    menuCloseLabel: "Close menu",
    menuTitle: "Menu",
  },

  footer: {
    blurb: "Voice AI infrastructure on your own providers. A LeapsDev product.",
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
          { label: "Status", href: "#", external: true }, // TODO confirm URL: status page
        ],
      },
      {
        title: "Company",
        links: [
          { label: "Enterprise", href: "/enterprise/" },
          { label: "Security", href: "/security/" },
          { label: "LeapsDev", href: "#", external: true }, // TODO confirm URL: LeapsDev site
        ],
      },
    ] satisfies FooterColumn[],
    // From opsode.com.
    contact: {
      title: "Get in touch",
      phone: { label: "+92 (320) 9645-119", href: "tel:+923209645119" },
      email: { label: "Contact@Opsode.com", href: "mailto:Contact@Opsode.com" },
      address: {
        lines: ["4CCX+FW, Railway Rd,", "Kasur 55050"],
        href: "https://www.google.com/maps/search/?api=1&query=4CCX%2BFW%2C%20Railway%20Rd%2C%20Kasur%2055050",
      },
    },
    copyright: "© 2026 Opsode. All rights reserved.",
    legal: [
      { label: "Privacy", href: "/privacy/" },
      { label: "Terms", href: "/terms/" },
    ] satisfies NavLink[],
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
