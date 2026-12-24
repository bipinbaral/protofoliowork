import { SITE_URL, SITE_NAME, BRAND_NAME } from "@/lib/constants";

// Stable identifiers so every page's structured data points at the same
// person and website instead of describing them again with different details.
export const PERSON_ID = `${SITE_URL}/#person`;
export const WEBSITE_ID = `${SITE_URL}/#website`;
// Bipin Creates: the professional brand that Bipin Baral works under.
export const BRAND_ID = `${SITE_URL}/#bipincreates`;

// Public profiles of Bipin Baral, published under the Bipin Creates brand.
export const SAME_AS = [
  "https://github.com/bipinbaral",
  "https://www.linkedin.com/in/bipinbaral/",
  "https://www.behance.net/bipinbaral",
  "https://facebook.com/bipincreates",
  "https://www.instagram.com/bipinlogs",
];

export const personRef = { "@id": PERSON_ID };
export const brandRef = { "@id": BRAND_ID };

export function personSchema() {
  return {
    "@type": "Person",
    "@id": PERSON_ID,
    name: SITE_NAME,
    alternateName: BRAND_NAME,
    url: `${SITE_URL}/`,
    image: `${SITE_URL}/images/Profile.png`,
    givenName: "Bipin",
    familyName: "Baral",
    jobTitle: ["Graphic Designer", "UI/UX Designer", "Web Developer", "Frontend Developer"],
    description:
      "Bipin Baral is a freelance graphic designer, UI/UX designer and web developer in Kathmandu, Nepal, and the founder of the design brand Bipin Creates.",
    // Bipin Creates is his brand: he founded it and works under it.
    brand: brandRef,
    worksFor: brandRef,
    nationality: { "@type": "Country", name: "Nepal" },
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
      "Frontend development",
      "Next.js",
      "React",
      "Motion graphics",
    ],
    sameAs: SAME_AS,
  };
}

export function brandSchema() {
  return {
    "@type": "Organization",
    "@id": BRAND_ID,
    name: BRAND_NAME,
    alternateName: `${BRAND_NAME} by ${SITE_NAME}`,
    description:
      "Bipin Creates is the professional design and web development brand of Bipin Baral, based in Kathmandu, Nepal.",
    url: `${SITE_URL}/`,
    logo: {
      "@type": "ImageObject",
      url: `${SITE_URL}/images/logo-bipin-creates.png`,
    },
    founder: personRef,
    // A one-person studio: Bipin Baral is its only member.
    member: personRef,
    areaServed: { "@type": "Country", name: "Nepal" },
    sameAs: SAME_AS,
  };
}

export function websiteSchema() {
  return {
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    url: `${SITE_URL}/`,
    name: SITE_NAME,
    alternateName: [BRAND_NAME, `${SITE_NAME} | ${BRAND_NAME}`, "baralbipin.com.np"],
    description: "Official portfolio of Bipin Baral (Bipin Creates), graphic designer, UI/UX designer and web developer in Nepal.",
    inLanguage: "en",
    author: personRef,
    publisher: brandRef,
    copyrightHolder: personRef,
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
