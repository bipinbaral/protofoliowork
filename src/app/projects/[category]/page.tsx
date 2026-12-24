import React from "react";
import { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import DockNavbar from "@/components/DockNavbar";
import PageBackground from "@/components/PageBackground";
import Footer from "@/components/Footer";
import { Container } from "@/components/ui/Container";
import { categoryCollections, projects, LISTED_COLLECTIONS } from "@/data/projects";
import { CollectionGallery } from "@/components/CollectionGallery";
import { SITE_URL, SITE_NAME } from "@/lib/constants";
import { breadcrumbSchema, jsonLd, personRef, WEBSITE_ID } from "@/lib/schema";

interface CollectionPageProps {
  params: Promise<{
    category: string;
  }>;
}

const categoryTitleMap: Record<string, string> = {
  "uiux-design": "UI/UX Design",
  "web-design": "Website Design & Development",
  "logo-design": "Logo & Brand Identity Design",
  "print-media": "Graphic & Print Design",
  "videos": "Video Editing",
  "motion-design": "Motion Design",
  "poster-designs": "Poster Design",
  "path-study-in-usa": "Path Study in USA Designs",
  "programs-in-aus": "Study in Australia Designs",
};

// One plain-language line per collection, used as the page intro and the
// meta description.
const categoryIntroMap: Record<string, string> = {
  "uiux-design":
    "Website and app interfaces designed by Bipin Baral in Kathmandu, Nepal, from wireframes and user flows to finished Figma prototypes.",
  "web-design":
    "Websites designed and built by Bipin Baral for businesses in Nepal and abroad, from restaurants and resorts to schools and tech startups.",
  "logo-design":
    "Logos and brand identities created by Bipin Baral for businesses in Nepal, with the story and process behind each mark.",
  "print-media":
    "Posters, social media graphics, brochures and print design by Bipin Baral, a graphic designer in Kathmandu, Nepal.",
  "videos":
    "Video editing work by Bipin Baral: promotional videos, ads and Reels edited for brands in Nepal.",
  "motion-design":
    "Logo animations and motion graphics by Bipin Baral that bring brand identities to life.",
  "poster-designs": "Poster designs by Bipin Baral, a graphic designer in Kathmandu, Nepal.",
  "path-study-in-usa": "Social media and marketing designs by Bipin Baral for Path Study in USA.",
  "programs-in-aus": "Social media and marketing designs by Bipin Baral for study-in-Australia programs.",
};


export async function generateStaticParams() {
  return Object.keys(categoryCollections).map((cat) => ({ category: cat }));
}

export async function generateMetadata({ params }: CollectionPageProps): Promise<Metadata> {
  const { category } = await params;
  const collectionInfo = projects.find((p) => p.id === category);
  const titleName = categoryTitleMap[category] || collectionInfo?.title || category.replace(/-/g, " ");

  const url = `${SITE_URL}/projects/${category}`;
  const description = categoryIntroMap[category] || `${titleName} projects by ${SITE_NAME} in Kathmandu, Nepal.`;

  return {
    title: `${titleName} Projects | ${SITE_NAME}`,
    ...(LISTED_COLLECTIONS.has(category) ? {} : { robots: { index: false, follow: true } }),
    description,
    openGraph: {
      title: `${titleName} Projects | ${SITE_NAME}`,
      description,
      url,
      siteName: SITE_NAME,
      type: "website",
      images: ["/images/work-with-bipin.png"],
    },
    twitter: {
      card: "summary_large_image",
      title: `${titleName} Projects | ${SITE_NAME}`,
      description,
      images: ["/images/work-with-bipin.png"],
    },
    alternates: {
      canonical: url,
    },
  };
}

export default async function CollectionPage({ params }: CollectionPageProps) {
  const { category } = await params;

  const activeCollection = categoryCollections[category];

  if (!activeCollection) {
    notFound();
  }

  const collectionInfo = projects.find((p) => p.id === category);
  const titleName = categoryTitleMap[category] || collectionInfo?.title || category.replace(/-/g, " ");
  const intro = categoryIntroMap[category] || `${titleName} projects by Bipin Baral.`;
  const collectionUrl = `${SITE_URL}/projects/${category}`;
  const collectionJsonLd = jsonLd([
    {
      "@type": "CollectionPage",
      "@id": `${collectionUrl}#page`,
      url: collectionUrl,
      name: `${titleName} Projects`,
      description: intro,
      isPartOf: { "@id": WEBSITE_ID },
      author: personRef,
      mainEntity: {
        "@type": "ItemList",
        itemListElement: activeCollection.map((item, i) => ({
          "@type": "ListItem",
          position: i + 1,
          name: item.title,
        })),
      },
    },
    breadcrumbSchema([
      { name: "Home", path: "/" },
      { name: `${titleName} Projects`, path: `/projects/${category}` },
    ]),
  ]);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: collectionJsonLd }} />
      {/* Bottom Dock Navbar */}
      <DockNavbar />

      {/* Deep Space Background */}
      <PageBackground />

      <main className="relative z-10 flex-1 flex flex-col w-full bg-transparent overflow-x-hidden pt-32 pb-24">
        <Container>
          <div className="flex flex-col gap-12">
            {/* Header */}
            <div className="flex flex-col gap-4">
              <Link 
                href="/#projects" 
                className="inline-flex items-center gap-2 text-white/50 hover:text-white transition-colors w-fit text-sm font-medium"
              >
                <ArrowLeft className="w-4 h-4" /> All Projects
              </Link>
              
              <div className="mt-4">
                <span className="text-xs font-mono uppercase tracking-widest text-white/70 mb-3 block">
                  COLLECTION
                </span>
                <h1 className="font-sans text-4xl sm:text-5xl font-bold text-white mb-4">
                  {titleName}
                </h1>
                <p className="text-white/60 text-lg max-w-2xl mb-8">
                  {intro}
                </p>
                
                <div className="flex flex-wrap gap-2">
                  {collectionInfo?.tags?.map((tag) => (
                    <span 
                      key={tag} 
                      className="px-4 py-1.5 rounded-full border border-white/10 bg-white/5 text-white/70 text-sm font-sans backdrop-blur-md"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Grid with Client-Side Modal */}
            <CollectionGallery projects={activeCollection} category={category} />
          </div>
        </Container>
      </main>
      <Footer />
    </>
  );
}
