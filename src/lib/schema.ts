import { SITE_URL, SITE_NAME, BRAND_NAME } from "@/lib/constants";

// Stable identifiers so every page's structured data points at the same
// person and website instead of describing them again with different details.
export const PERSON_ID = `${SITE_URL}/#person`;
export const WEBSITE_ID = `${SITE_URL}/#website`;

// Public profiles that belong to Bipin Baral / Bipin Creates.
export const SAME_AS = [
  "https://github.com/bipinbaral",
  "https://www.linkedin.com/in/bipinbaral/",
  "https://www.behance.net/bipinbaral",
  "https://facebook.com/bipincreates",
  "https://www.instagram.com/bipinlogs",
];

export const personRef = { "@id": PERSON_ID };

export function personSchema() {
  return {
    "@type": "Person",
    "@id": PERSON_ID,
    name: SITE_NAME,
    alternateName: BRAND_NAME,
    url: `${SITE_URL}/`,
    image: `${SITE_URL}/images/Profile.png`,
    jobTitle: ["Graphic Designer", "UI/UX Designer", "Web Developer"],
    description:
      "Bipin Baral is a graphic designer, UI/UX designer and web developer based in Kathmandu, Nepal, working under the name Bipin Creates.",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Kathmandu",
      addressRegion: "Bagmati",
      addressCountry: "NP",
    },
    knowsAbout: [
      "Graphic design",
      "Logo design",
      "Brand identity",
      "UI/UX design",
      "Web development",
      "Next.js",
      "Motion graphics",
    ],
    sameAs: SAME_AS,
  };
}

export function websiteSchema() {
  return {
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    url: `${SITE_URL}/`,
    name: SITE_NAME,
    alternateName: [BRAND_NAME, "baralbipin.com.np"],
    inLanguage: "en",
    publisher: personRef,
  };
}

export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: `${SITE_URL}${item.path}`,
    })),
  };
}

export function absoluteUrl(path: string) {
  if (path.startsWith("http")) return path;
  return `${SITE_URL}${encodeURI(path)}`;
}

export function jsonLd(graph: object[]) {
  return JSON.stringify({ "@context": "https://schema.org", "@graph": graph });
}
