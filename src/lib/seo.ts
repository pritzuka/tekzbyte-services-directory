/**
 * Head tags and JSON-LD. VITE_SITE_URL is the public address of the deployed site (set by the
 * GitHub Pages workflow). Without it, canonical links stay relative and absolute-only fields
 * (structured-data URLs, share image) are left out rather than guessed.
 */
import { categories } from "../data/categories";
import { company, founder } from "../data/company";
import type { Faq } from "../data/services";

export const SITE_URL = String(import.meta.env["VITE_SITE_URL"] ?? "").replace(/\/+$/, "");

/** Pages are served as folders (/about/), so addresses end with a slash. */
export const pageUrl = (path: string) => `${SITE_URL}${path.endsWith("/") ? path : `${path}/`}`;

const id = (fragment: string) => `${SITE_URL}/#${fragment}`;

export type Crumb = { name: string; path: string };

export const organizationSchema = () => ({
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": id("organization"),
  name: company.name,
  slogan: company.slogan,
  description: company.description,
  foundingDate: company.foundingDate,
  founder: {
    "@type": "Person",
    name: founder.name,
    jobTitle: "Founder & CEO",
    url: founder.website,
    sameAs: [founder.instagramUrl],
  },
  telephone: company.phoneE164,
  contactPoint: {
    "@type": "ContactPoint",
    contactType: "customer enquiries",
    telephone: company.phoneE164,
  },
  knowsAbout: categories.map((category) => category.name),
  ...(company.email ? { email: company.email } : {}),
  ...(SITE_URL ? { url: pageUrl("/"), logo: `${SITE_URL}/favicon.svg` } : {}),
});

export const websiteSchema = () => ({
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": id("website"),
  name: company.name,
  description: company.tagline,
  publisher: { "@id": id("organization") },
  ...(SITE_URL ? { url: pageUrl("/") } : {}),
});

const breadcrumbSchema = (crumbs: Crumb[]) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: crumbs.map((crumb, index) => ({
    "@type": "ListItem",
    position: index + 1,
    name: crumb.name,
    item: pageUrl(crumb.path),
  })),
});

export const serviceSchema = (service: {
  name: string;
  description: string;
  category: string;
  path: string;
}) => ({
  "@context": "https://schema.org",
  "@type": "Service",
  name: service.name,
  description: service.description,
  serviceType: service.name,
  category: service.category,
  provider: { "@id": id("organization") },
  ...(SITE_URL ? { url: pageUrl(service.path) } : {}),
});

export const faqSchema = (faqs: Faq[]) => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((faq) => ({
    "@type": "Question",
    name: faq.question,
    acceptedAnswer: { "@type": "Answer", text: faq.answer },
  })),
});

type PageHeadInput = {
  title: string;
  description: string;
  path: string;
  /** Breadcrumb trail; omit on the home page. */
  crumbs?: Crumb[];
  schemas?: object[];
};

export function pageHead({ title, description, path, crumbs, schemas = [] }: PageHeadInput) {
  const url = pageUrl(path);
  const image = SITE_URL ? `${SITE_URL}/og.png` : "";
  const webPage = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: title,
    description,
    isPartOf: { "@id": id("website") },
    about: { "@id": id("organization") },
    ...(SITE_URL ? { url } : {}),
  };
  const jsonLd = [webPage, ...(crumbs ? [breadcrumbSchema(crumbs)] : []), ...schemas];

  return {
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: url },
      { property: "og:site_name", content: company.name },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
      ...(image
        ? [
            { property: "og:image", content: image },
            { property: "og:image:alt", content: `${company.name}: ${company.slogan}` },
            { name: "twitter:image", content: image },
          ]
        : []),
    ],
    links: [{ rel: "canonical", href: url }],
    scripts: jsonLd.map((schema) => ({
      type: "application/ld+json",
      children: JSON.stringify(schema).replace(/</g, "\\u003c"),
    })),
  };
}
