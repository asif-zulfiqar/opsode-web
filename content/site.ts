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

export type SitePage = {
  /** Route, with its trailing slash. */
  path: string;
  /** <title>, without the "| Opsode" that inner pages get. */
  title: string;
  /** Short name in the breadcrumb data. */
  crumb: string;
};

export const site = {
  name: "Opsode",
  /** Live domain: no www, no trailing slash. */
  url: "https://opsode.com",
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

  /** Shown when any page is shared. */
  shareImage: {
    url: "/og.jpg",
    width: 1200,
    height: 630,
    type: "image/jpeg",
    alt: "Opsode: Your stack. Your keys. Our call engine.",
  },

  /** Company facts for search engines (JSON-LD). */
  organization: {
    logo: "/images/brand/opsode-logo-dark.svg",
    email: "Contact@Opsode.com",
    telephone: "+92-320-9645119",
    address: {
      streetAddress: "Railway Rd",
      addressLocality: "Kasur",
      postalCode: "55050",
      addressCountry: "PK",
    },
    parent: { name: "LeapsDev", url: "https://leapsdev.com" },
  },

  // Every route. The sitemap, titles, canonical URLs and breadcrumbs read this list.
  pages: {
    home: { path: "/", title: "Opsode: voice AI on your own providers", crumb: "Home" },
    pricing: { path: "/pricing/", title: "Voice AI pricing: $0.04 a minute, no markup", crumb: "Pricing" },
    platform: { path: "/platform/", title: "Voice agent builder, REST API and analytics", crumb: "Platform" },
    byok: { path: "/byok/", title: "Bring your own keys (BYOK) for voice AI", crumb: "BYOK" },
    providers: { path: "/providers/", title: "Supported STT, LLM, TTS and SIP providers", crumb: "Providers" },
    enterprise: { path: "/enterprise/", title: "Enterprise and on-premises voice AI", crumb: "Enterprise" },
    security: { path: "/security/", title: "Security, encryption and data handling", crumb: "Security" },
    demo: { path: "/demo/", title: "Talk to a live voice agent", crumb: "Demo" },
    faq: { path: "/faq/", title: "FAQ: keys, pricing, call data and uptime", crumb: "FAQ" },
    earlyAccess: { path: "/early-access/", title: "Request early access", crumb: "Early access" },
    privacy: { path: "/privacy/", title: "Privacy policy", crumb: "Privacy" },
    terms: { path: "/terms/", title: "Terms of service", crumb: "Terms" },
  } satisfies Record<string, SitePage>,
};
