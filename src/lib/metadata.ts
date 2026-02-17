import type { Metadata } from "next";
import { SITE_NAME, SITE_URL, SITE_DESCRIPTION, CONTACT } from "./constants";

export function createMetadata(overrides: Partial<Metadata> = {}): Metadata {
  return {
    title: overrides.title,
    description:
      (overrides.description as string) ?? SITE_DESCRIPTION,
    openGraph: {
      type: "website",
      locale: "pt_BR",
      siteName: SITE_NAME,
      ...(overrides.openGraph as Record<string, unknown>),
    },
    twitter: {
      card: "summary_large_image",
      ...(overrides.twitter as Record<string, unknown>),
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-snippet": -1,
        "max-image-preview": "large",
        "max-video-preview": -1,
      },
    },
    ...overrides,
  };
}

export function createOrganizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: SITE_NAME,
    url: SITE_URL,
    logo: `${SITE_URL}/logo.png`,
    description: SITE_DESCRIPTION,
    contactPoint: {
      "@type": "ContactPoint",
      telephone: `+55${CONTACT.whatsapp}`,
      contactType: "sales",
      availableLanguage: "Portuguese",
    },
    address: {
      "@type": "PostalAddress",
      addressLocality: CONTACT.city,
      addressRegion: CONTACT.state,
      addressCountry: "BR",
    },
    sameAs: [
      "https://instagram.com/exemplo",
    ],
  };
}

export function createLocalBusinessJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": `${SITE_URL}/#organization`,
    name: SITE_NAME,
    url: SITE_URL,
    image: `${SITE_URL}/logo.png`,
    description: SITE_DESCRIPTION,
    telephone: `+55${CONTACT.whatsapp}`,
    email: CONTACT.email,
    address: {
      "@type": "PostalAddress",
      addressLocality: CONTACT.city,
      addressRegion: CONTACT.state,
      addressCountry: "BR",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 0,
      longitude: 0,
    },
    priceRange: "$$",
  };
}

export function createWebSiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE_NAME,
    url: SITE_URL,
  };
}

export function createBreadcrumbJsonLd(
  items: { name: string; href: string }[]
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: `${SITE_URL}${item.href}`,
    })),
  };
}

export function createServiceJsonLd(
  name: string,
  description: string
) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name,
    description,
    provider: {
      "@type": "Organization",
      name: SITE_NAME,
      url: SITE_URL,
    },
    areaServed: {
      "@type": "Country",
      name: "BR",
    },
  };
}

export function createFaqJsonLd(
  faqs: { question: string; answer: string }[]
) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

export function createContactPointJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    name: "Contato - " + SITE_NAME,
    url: `${SITE_URL}/contato`,
    mainEntity: {
      "@type": "Organization",
      name: SITE_NAME,
      contactPoint: {
        "@type": "ContactPoint",
        telephone: `+55${CONTACT.whatsapp}`,
        email: CONTACT.email,
        contactType: "sales",
        availableLanguage: "Portuguese",
      },
    },
  };
}

export function sanitizeJsonLd(json: Record<string, unknown>): string {
  return JSON.stringify(json).replace(/</g, "\\u003c");
}
