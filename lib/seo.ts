// Search and sharing: page metadata and JSON-LD built from the site's own copy.

import type { Metadata } from "next";
import type { FaqItem, PricingPlan } from "@/content/home";
import { site, type SitePage } from "@/content/site";

/** Absolute URL on the live domain. Page paths already end in a slash. */
export const absoluteUrl = (path: string) => `${site.url}${path}`;

const organizationId = absoluteUrl("/#organization");

/**
 * Everything a page needs in <head>. openGraph and twitter are not merged with
 * the root layout by Next.js, so each page gets the full set.
 */
export function pageMetadata(page: SitePage, description: string): Metadata {
  const url = absoluteUrl(page.path);
  const title = page.path === "/" ? page.title : `${page.title} | ${site.name}`;

  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      siteName: site.name,
      type: "website",
      locale: "en_US",
      images: [site.shareImage],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [{ url: site.shareImage.url, alt: site.shareImage.alt }],
    },
  };
}

export type JsonLdNode = { "@type": string; [key: string]: unknown };

export function organizationLd(): JsonLdNode {
  const { organization } = site;
  return {
    "@type": "Organization",
    "@id": organizationId,
    name: site.name,
    url: site.url,
    logo: absoluteUrl(organization.logo),
    email: organization.email,
    telephone: organization.telephone,
    address: { "@type": "PostalAddress", ...organization.address },
    parentOrganization: { "@type": "Organization", ...organization.parent },
  };
}

export function softwareLd(plans: PricingPlan[]): JsonLdNode {
  return {
    "@type": "SoftwareApplication",
    name: site.name,
    url: site.url,
    description: site.description,
    image: absoluteUrl(site.shareImage.url),
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web",
    publisher: { "@id": organizationId },
    offers: plans.map((plan) => ({
      "@type": "Offer",
      name: plan.name,
      url: absoluteUrl(site.pages.pricing.path),
      price: plan.perMinute,
      priceCurrency: "USD",
      priceSpecification: {
        "@type": "UnitPriceSpecification",
        price: plan.perMinute,
        priceCurrency: "USD",
        unitCode: "MIN",
        unitText: "minute",
      },
    })),
  };
}

export function faqLd(items: FaqItem[]): JsonLdNode {
  return {
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };
}

/** Home, then the page itself: inner pages are all one level deep. */
export function breadcrumbLd(page: SitePage): JsonLdNode {
  return {
    "@type": "BreadcrumbList",
    itemListElement: [site.pages.home, page].map((entry, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: entry.crumb,
      item: absoluteUrl(entry.path),
    })),
  };
}
